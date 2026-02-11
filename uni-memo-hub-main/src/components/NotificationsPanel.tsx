import { useState, useEffect } from "react";
import { X, Bell, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { circulars as circularsApi } from "@/lib/api";
import { useNavigate } from "react-router-dom";

const priorityColors: Record<string, string> = {
  urgent: "border-l-red-500",
  "action-required": "border-l-yellow-500",
  "action_required": "border-l-yellow-500",
  informational: "border-l-blue-500",
};

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function NotificationsPanel({ open, onClose }: Props) {
  const navigate = useNavigate();
  const [circulars, setCirculars] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (open) {
      const fetchCirculars = async () => {
        try {
          const response = await circularsApi.getAll();
          // Show only recent circulars (last 10)
          const recentCirculars = response.data
            .sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
            .slice(0, 10);
          setCirculars(recentCirculars);
        } catch (error) {
          console.error("Failed to fetch circulars", error);
        } finally {
          setLoading(false);
        }
      };
      fetchCirculars();
    }
  }, [open]);

  if (!open) return null;

  const handleCircularClick = (id: string) => {
    navigate(`/circular/${id}`);
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 bg-foreground/20 z-40" onClick={onClose} />
      <div className="fixed right-0 top-0 h-full w-full max-w-sm bg-card border-l border-border shadow-2xl z-50 flex flex-col animate-fade-in">
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h2 className="font-semibold text-foreground text-lg">Notifications</h2>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>
        <div className="flex-1 overflow-auto p-4 space-y-3">
          {loading ? (
            <div className="text-center py-8 text-muted-foreground">
              <p className="text-sm">Loading notifications...</p>
            </div>
          ) : circulars.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Bell className="w-12 h-12 mx-auto mb-2 opacity-30" />
              <p className="text-sm">No notifications</p>
            </div>
          ) : (
            circulars.map((circular) => {
              const isUnread = !circular.is_read;
              const priorityColor = priorityColors[circular.priority] || "border-l-gray-500";

              return (
                <div
                  key={circular.id}
                  className={cn(
                    "glass-card p-3 flex gap-3 items-start transition-all cursor-pointer hover:shadow-md",
                    isUnread && `border-l-4 ${priorityColor}`
                  )}
                  onClick={() => handleCircularClick(circular.id)}
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4 text-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm text-foreground truncate">{circular.title}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-muted text-muted-foreground shrink-0">
                        {circular.priority.replace("-", " ").replace("_", " ")}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{circular.content}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <p className="text-[10px] text-muted-foreground">
                        {new Date(circular.created_at).toLocaleDateString()} · {circular.created_by_name || 'Admin'}
                      </p>
                      {isUnread && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                          New
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </>
  );
}
