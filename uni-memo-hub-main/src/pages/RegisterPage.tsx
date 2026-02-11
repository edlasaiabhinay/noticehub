import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GraduationCap } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "@/lib/api";
import { toast } from "sonner";
import { departments } from "@/data/mockData"; // Reusing mock data for dropdowns

export default function RegisterPage() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [department, setDepartment] = useState(departments[0]); // Default to first
    const [year, setYear] = useState("1st");
    const [loading, setLoading] = useState(false);

    const handleRegister = async () => {
        if (!email || !password || !firstName || !lastName) {
            toast.error("Please fill in all required fields (Email, Password, Name)");
            return;
        }

        setLoading(true);
        try {
            const payload = {
                email,
                password,
                first_name: firstName,
                last_name: lastName,
                role: "student",
                department,
                year,
                groups: [] // Add empty groups list to satisfy serializer if needed
            };
            console.log("Registering with:", payload);

            await auth.register(payload);
            toast.success("Registration successful! Please login.");
            navigate("/login");
        } catch (error: any) {
            console.error("Registration failed:", error);
            const errorData = error.response?.data;
            console.error("Server Error Data:", errorData);

            if (errorData) {
                // Extract and show the first error found
                const firstErrorKey = Object.keys(errorData)[0];
                const firstError = errorData[firstErrorKey];
                const message = Array.isArray(firstError) ? firstError[0] : firstError;
                toast.error(`${firstErrorKey.replace('_', ' ')}: ${message}`);
            } else {
                toast.error("Registration failed. Check console for details.");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
            <div className="w-full max-w-md animate-fade-in">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center gap-2 mb-2">
                        <div className="w-10 h-10 rounded-xl gradient-bg-strong flex items-center justify-center">
                            <GraduationCap className="w-6 h-6 text-primary-foreground" />
                        </div>
                        <h1 className="text-2xl font-bold text-foreground">CampusConnect</h1>
                    </div>
                    <p className="text-muted-foreground text-sm">Student Registration</p>
                </div>

                <div className="glass-card p-8">
                    <h2 className="text-xl font-semibold text-center mb-6 text-foreground">Create Account</h2>

                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label htmlFor="firstName">First Name</Label>
                                <Input id="firstName" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="John" />
                            </div>
                            <div>
                                <Label htmlFor="lastName">Last Name</Label>
                                <Input id="lastName" value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Doe" />
                            </div>
                        </div>

                        <div>
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="student@college.edu" />
                        </div>

                        <div>
                            <Label htmlFor="password">Password</Label>
                            <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <Label>Department</Label>
                                <select
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    value={department}
                                    onChange={(e) => setDepartment(e.target.value)}
                                >
                                    {departments.filter(d => d !== "All").map(d => (
                                        <option key={d} value={d}>{d}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <Label>Year</Label>
                                <select
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                    value={year}
                                    onChange={(e) => setYear(e.target.value)}
                                >
                                    {['1st', '2nd', '3rd', '4th'].map(y => (
                                        <option key={y} value={y}>{y}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <Button
                            onClick={handleRegister}
                            disabled={loading}
                            className="w-full gradient-bg-strong text-primary-foreground hover:opacity-90 transition-opacity"
                            size="lg"
                        >
                            {loading ? "Registering..." : "Sign Up"}
                        </Button>

                        <div className="text-center text-sm text-muted-foreground mt-4">
                            Already have an account? <Link to="/login" className="text-primary hover:underline">Login</Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
