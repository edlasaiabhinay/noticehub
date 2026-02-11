import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { departments, years } from "@/data/mockData";
import { circulars as circularsApi } from "@/lib/api";
import { useNavigate } from "react-router-dom";
import {
  Bold,
  Italic,
  Heading,
  List,
  Upload,
  Calendar,
  Stamp,
  FileText,
  Send,
} from "lucide-react";
import { toast } from "sonner";
import { useLanguage } from "@/contexts/LanguageContext";

const templates = [
  { label: "Exam Notice", icon: "📝" },
  { label: "Event Notice", icon: "🎉" },
  { label: "Fee Notice", icon: "💰" },
];

export default function CreateCircular() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [priority, setPriority] = useState<string>("informational");
  const [department, setDepartment] = useState("All");
  const [year, setYear] = useState("All");
  const [schedule, setSchedule] = useState(false);
  const [scheduleTime, setScheduleTime] = useState("");
  const [signature, setSignature] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const loadTemplate = (tpl: string) => {
    if (tpl === "Exam Notice") {
      setTitle("End Semester Examination – [Subject]");
      setContent("The end semester examination for [subject] will be conducted on [date] at [time] in [venue].\n\nStudents must carry their hall tickets and college ID cards.");
      setPriority("urgent");
    } else if (tpl === "Event Notice") {
      setTitle("[Event Name] – Date & Details");
      setContent("We are pleased to announce [event name] on [date].");
      setPriority("informational");
    } else if (tpl === "Fee Notice") {
      setTitle("Fee Payment Deadline – [Semester]");
      setContent("The last date for fee payment for [semester] is [date].");
      setPriority("action_required");
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handlePublish = async () => {
    if (!title || !content) {
      toast.error("Please fill in title and content");
      return;
    }

    setLoading(true);
    try {
      const payload: any = {
        title,
        content,
        priority,
        target_role: "all",
        target_department: department === "All" ? "" : department,
        target_year: year === "All" ? "" : year,
      };

      if (file) payload.attachment = file;
      if (schedule && scheduleTime) payload.scheduled_time = scheduleTime;

      await circularsApi.create(payload);
      toast.success(t('publish_circular') + " successfully!", { description: title });
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      toast.error("Failed to publish circular");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">{t('create_circular')}</h1>
        <p className="text-muted-foreground text-sm">{t('compose_publish')}</p>
      </div>

      <div>
        <Label className="mb-2 block">{t('quick_templates')}</Label>
        <div className="flex gap-2 flex-wrap">
          {templates.map((tpl) => (
            <Button key={tpl.label} variant="outline" size="sm" onClick={() => loadTemplate(tpl.label)} className="rounded-xl">
              <span className="mr-1">{tpl.icon}</span> {tpl.label}
            </Button>
          ))}
        </div>
      </div>

      <Card className="glass-card border-0">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <FileText className="w-5 h-5" /> {t('circular_details')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div>
            <Label htmlFor="title">{t('title')}</Label>
            <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder={t('circular_title_placeholder')} className="mt-1" />
          </div>

          <div>
            <Label>{t('content')}</Label>
            <div className="flex gap-1 mt-1 mb-1 border border-border rounded-t-xl p-1.5 bg-muted/50">
              <Button variant="ghost" size="icon" className="h-8 w-8"><Bold className="w-4 h-4" /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8"><Italic className="w-4 h-4" /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8"><Heading className="w-4 h-4" /></Button>
              <Button variant="ghost" size="icon" className="h-8 w-8"><List className="w-4 h-4" /></Button>
            </div>
            <Textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder={t('content_placeholder')}
              className="min-h-[200px] rounded-t-none"
            />
          </div>

          <div>
            <Label>{t('priority')}</Label>
            <div className="flex gap-2 mt-1">
              {["urgent", "informational", "action_required"].map((p) => (
                <button
                  key={p}
                  onClick={() => setPriority(p)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all border ${priority === p
                    ? p === "urgent"
                      ? "bg-urgent border-urgent text-secondary-foreground"
                      : p === "informational"
                        ? "bg-informational border-informational text-primary-foreground"
                        : "bg-action-required border-action-required text-accent-foreground"
                    : "border-border text-muted-foreground hover:bg-muted"
                    }`}
                >
                  {t(p)}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>{t('department')}</Label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full mt-1 rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground"
              >
                {departments.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
            <div>
              <Label>{t('year')}</Label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full mt-1 rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground"
              >
                {years.map((y) => (
                  <option key={y} value={y}>{y}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <Label>{t('attachments')}</Label>
            <div className="mt-1 border-2 border-dashed border-border rounded-xl p-6 text-center cursor-pointer hover:border-primary/50 transition-colors relative">
              <Input
                type="file"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={handleFileChange}
              />
              {file ? (
                <div className="flex flex-col items-center">
                  <FileText className="w-8 h-8 text-primary mb-2" />
                  <p className="text-sm font-medium">{file.name}</p>
                </div>
              ) : (
                <>
                  <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
                  <p className="text-sm text-muted-foreground">{t('upload_hint')}</p>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <Label>{t('schedule_publishing')}</Label>
              </div>
              <Switch checked={schedule} onCheckedChange={setSchedule} />
            </div>
            {schedule && (
              <Input
                type="datetime-local"
                className="max-w-xs"
                value={scheduleTime}
                onChange={(e) => setScheduleTime(e.target.value)}
              />
            )}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Stamp className="w-4 h-4 text-muted-foreground" />
                <Label>{t('digital_signature')}</Label>
              </div>
              <Switch checked={signature} onCheckedChange={setSignature} />
            </div>
          </div>

          <Button onClick={handlePublish} disabled={loading} className="w-full gradient-bg-strong text-primary-foreground" size="lg">
            <Send className="w-4 h-4 mr-2" /> {loading ? t('publishing') : t('publish_circular')}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
