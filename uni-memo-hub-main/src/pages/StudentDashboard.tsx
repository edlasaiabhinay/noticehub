import { useEffect, useState } from "react";
import { circulars as circularsApi } from "@/lib/api";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, FileText, Paperclip } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { departments } from "@/data/mockData";
import { useLanguage } from "@/contexts/LanguageContext";

const priorityClass: Record<string, string> = {
  urgent: "priority-urgent",
  informational: "priority-informational",
  "action_required": "priority-action",
  "action-required": "priority-action",
};

const priorityBadge: Record<string, string> = {
  urgent: "bg-urgent text-secondary-foreground",
  informational: "bg-informational text-primary-foreground",
  "action_required": "bg-action-required text-accent-foreground",
  "action-required": "bg-action-required text-accent-foreground",
};

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [circulars, setCirculars] = useState([]);
  const [search, setSearch] = useState("");
  const [filterDept, setFilterDept] = useState("");
  const [filterPriority, setFilterPriority] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCirculars = async () => {
      try {
        const response = await circularsApi.getAll(search);
        setCirculars(response.data);
      } catch (error) {
        console.error("Failed to fetch circulars", error);
      } finally {
        setLoading(false);
      }
    };
    const timeoutId = setTimeout(() => fetchCirculars(), 300);
    return () => clearTimeout(timeoutId);
  }, [search]);

  const filtered = circulars.filter((c: any) => {
    const matchDept = !filterDept || filterDept === "All" || c.department === filterDept;
    const matchPriority = !filterPriority || c.priority === filterPriority;
    return matchDept && matchPriority;
  });

  if (loading && circulars.length === 0) return <div className="p-8 text-center">{t('loading')}</div>;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">{t('student_dashboard')}</h1>
        <p className="text-muted-foreground text-sm">{t('browse_read')}</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder={t('search_placeholder')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={filterDept}
            onChange={(e) => setFilterDept(e.target.value)}
            className="rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground"
          >
            <option value="">{t('all_depts')}</option>
            {departments.filter(d => d !== "All").map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground"
          >
            <option value="">{t('all_priority')}</option>
            {["urgent", "informational", "action-required"].map((p) => (
              <option key={p} value={p}>{t(p === "action-required" ? "action_required" : p)}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map((c: any) => (
          <div
            key={c.id}
            className={cn(
              "glass-card p-4 cursor-pointer hover:shadow-lg transition-all hover:-translate-y-0.5",
              priorityClass[c.priority]
            )}
            onClick={() => navigate(`/circular/${c.id}`)}
          >
            <div className="flex items-start justify-between mb-2">
              <Badge className={cn("text-[10px]", priorityBadge[c.priority])}>
                {t(c.priority === "action-required" ? "action_required" : c.priority)}
              </Badge>
              {!c.is_read ? (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                  {t('new_circular').split(' ')[0].toUpperCase()}
                </span>
              ) : (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{t('read')}</span>
              )}
            </div>
            <h3 className="font-semibold text-sm text-foreground line-clamp-2 mb-1">{c.title}</h3>
            <p className="text-xs text-muted-foreground line-clamp-2 mb-3">{c.content.slice(0, 120)}...</p>
            <div className="flex items-center justify-between text-[11px] text-muted-foreground">
              <span>{c.department || 'General'} · {format(new Date(c.created_at), 'MMM dd, yyyy')}</span>
              <div className="flex items-center gap-2">
                {c.attachment && (
                  <span className="flex items-center gap-0.5">
                    <Paperclip className="w-3 h-3" /> 1
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && !loading && (
        <div className="text-center py-12 text-muted-foreground">
          <FileText className="w-12 h-12 mx-auto mb-2 opacity-30" />
          <p>{t('no_circulars')}</p>
        </div>
      )}
    </div>
  );
}
