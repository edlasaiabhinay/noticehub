import { useEffect, useState } from "react";
import { circulars as circularsApi } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import {
  FileText,
  Eye,
  Clock,
  Users,
  PlusCircle,
  BarChart3,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { useLanguage } from "@/contexts/LanguageContext";

const priorityClass: Record<string, string> = {
  urgent: "priority-urgent",
  informational: "priority-informational",
  "action_required": "priority-action",
  "action-required": "priority-action",
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [circulars, setCirculars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCirculars = async () => {
      try {
        const response = await circularsApi.getAll();
        setCirculars(response.data);
      } catch (error) {
        console.error("Failed to fetch circulars", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCirculars();
  }, []);

  const recent = circulars.slice(0, 6);

  const stats = [
    {
      labelKey: "total_circulars",
      value: circulars.length,
      icon: FileText,
      color: "bg-primary/15 text-primary-foreground",
    },
    {
      labelKey: "target_audience",
      value: "ALL",
      icon: Users,
      color: "bg-primary/15 text-primary-foreground",
    },
  ];

  if (loading) return <div className="p-8 text-center">{t('loading')}</div>;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t('admin_dashboard')}</h1>
          <p className="text-muted-foreground text-sm">{t('dashboard_overview')}</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => navigate("/create")} className="gradient-bg-strong text-primary-foreground">
            <PlusCircle className="w-4 h-4 mr-1" /> {t('new_circular')}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {stats.map((s) => (
          <div key={s.labelKey} className="glass-card p-4 flex items-center gap-3">
            <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", s.color)}>
              <s.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{s.value}</p>
              <p className="text-xs text-muted-foreground">{t(s.labelKey)}</p>
            </div>
          </div>
        ))}
      </div>

      <Card className="glass-card border-0">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <TrendingUp className="w-5 h-5" /> {t('recent_circulars')}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {recent.map((c: any) => (
            <div
              key={c.id}
              className={cn("rounded-xl p-3 cursor-pointer hover:shadow-md transition-all", priorityClass[c.priority])}
              onClick={() => navigate(`/circular/${c.id}`)}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-sm text-foreground truncate">{c.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {c.target_role || 'All'} · {format(new Date(c.created_at), 'MMM dd')} · {c.read_count} {t('read')}
                  </p>
                </div>
                <span className="text-[10px] font-semibold px-2 py-1 rounded-full bg-card/80 text-foreground shrink-0 ml-2">
                  {t(c.priority)}
                </span>
              </div>
            </div>
          ))}
          {recent.length === 0 && <p className="text-muted-foreground text-center text-sm py-4">{t('no_circulars')}</p>}
        </CardContent>
      </Card>
    </div>
  );
}
