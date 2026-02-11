import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { GraduationCap, Shield } from "lucide-react";

export default function LoginPage() {
  const { login } = useAuth();
  const [role, setRole] = useState<"admin" | "student">("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Set default demo credentials for easy testing
  const setDemoCredentials = (selectedRole: "admin" | "student") => {
    setRole(selectedRole);
    if (selectedRole === "admin") {
      setEmail("admin@college.edu");
      setPassword("admin123");
    } else {
      // Since we generated random student emails in seeding, we might not know one exactly.
      // But let's leave the field open or clear it, OR user has to look at the seeding output.
      // For now, I'll put a placeholder or blank.
      setEmail("");
      setPassword("password123");
    }
  };

  const handleLogin = async () => {
    setLoading(true);
    try {
      await login(email, password);
    } catch (e) {
      // Error handled in AuthContext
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
          <p className="text-muted-foreground text-sm">Smart Circular Management System</p>
        </div>

        <div className="glass-card p-8">
          <h2 className="text-xl font-semibold text-center mb-6 text-foreground">Welcome Back</h2>

          <div className="flex rounded-xl overflow-hidden border border-border mb-6">
            <button
              onClick={() => setDemoCredentials("student")}
              className={`flex-1 py-3 text-sm font-medium transition-all flex items-center justify-center gap-2 ${role === "student"
                ? "bg-primary text-primary-foreground"
                : "bg-card text-muted-foreground hover:bg-muted"
                }`}
            >
              <GraduationCap className="w-4 h-4" />
              Student
            </button>
            <button
              onClick={() => setDemoCredentials("admin")}
              className={`flex-1 py-3 text-sm font-medium transition-all flex items-center justify-center gap-2 ${role === "admin"
                ? "bg-secondary text-secondary-foreground"
                : "bg-card text-muted-foreground hover:bg-muted"
                }`}
            >
              <Shield className="w-4 h-4" />
              Admin
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1"
                placeholder="name@college.edu"
              />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1"
                placeholder="••••••••"
              />
            </div>

            <Button
              onClick={handleLogin}
              disabled={loading}
              className="w-full gradient-bg-strong text-primary-foreground hover:opacity-90 transition-opacity"
              size="lg"
            >
              {loading ? "Signing in..." : `Sign In as ${role === "admin" ? "Admin" : "Student"}`}
            </Button>

            <div className="text-center text-sm text-muted-foreground mt-4">
              Don't have an account? <Link to="/register" className="text-primary hover:underline">Register as Student</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
