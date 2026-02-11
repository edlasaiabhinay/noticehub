import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Archive as ArchiveIcon, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { circulars as circularsApi } from "@/lib/api";
import { useLanguage } from "@/contexts/LanguageContext";

const priorityClass: Record<string, string> = {
  urgent: "priority-urgent",
  informational: "priority-informational",
  "action-required": "priority-action",
  "action_required": "priority-action",
};

const departments = ["CSE", "ECE", "MECH", "MBA", "CIVIL", "EEE", "IT"];
const priorities = ["urgent", "informational", "action_required"];

export default function ArchivePage() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [search, setSearch] = useState("");
  const [filterDept, setFilterDept] = useState("");
  const [filterPriority, setFilterPriority] = useState("");
  const [circulars, setCirculars] = useState<any[]>([]);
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

  const filtered = circulars.filter((c) => {
    const matchSearch =
      !search ||
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.content.toLowerCase().includes(search.toLowerCase());
    const matchDept = !filterDept || c.target_department === filterDept || !c.target_department;
    const matchPriority = !filterPriority || c.priority === filterPriority;
    return matchSearch && matchDept && matchPriority;
  });

  if (loading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <ArchiveIcon className="w-6 h-6" /> {t('archive')}
          </h1>
          <p className="text-muted-foreground text-sm">{t('loading')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <ArchiveIcon className="w-6 h-6" /> {t('archive')}
        </h1>
        <p className="text-muted-foreground text-sm">{t('archive_search_hint')}</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder={t('full_text_search')} value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
        <div className="flex gap-2">
          <select value={filterDept} onChange={(e) => setFilterDept(e.target.value)} className="rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground">
            <option value="">{t('all_depts')}</option>
            {departments.map((d) => (<option key={d} value={d}>{d}</option>))}
          </select>
          <select value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)} className="rounded-xl border border-border bg-card px-3 py-2 text-sm text-foreground">
            <option value="">{t('all_priority')}</option>
            {priorities.map((p) => (<option key={p} value={p}>{t(p)}</option>))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        {filtered.map((c) => (
          <div
            key={c.id}
            className={cn("glass-card p-4 cursor-pointer hover:shadow-md transition-all", priorityClass[c.priority])}
            onClick={() => navigate(`/circular/${c.id}`)}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="outline" className="text-[10px]">{t(c.priority)}</Badge>
                  {c.read_count > 0 && <Badge variant="outline" className="text-[10px]">{c.read_count} {t('reads')}</Badge>}
                </div>
                <p className="font-medium text-sm text-foreground truncate">{c.title}</p>
                <p className="text-xs text-muted-foreground">
                  {c.target_department || 'All'} · {new Date(c.created_at).toLocaleDateString()} · {c.created_by_name || 'Admin'}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <FileText className="w-12 h-12 mx-auto mb-2 opacity-30" />
          <p>{t('no_circulars')}</p>
        </div>
      )}
    </div>
  );
}
