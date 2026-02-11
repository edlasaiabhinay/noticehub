import { useParams, useNavigate } from "react-router-dom";
import { circulars as circularsApi } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Download,
  Paperclip,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { format } from "date-fns";

export default function CircularDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [circular, setCircular] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [markingRead, setMarkingRead] = useState(false);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        if (id) {
          const response = await circularsApi.get(id);
          setCircular(response.data);

          // Mark as read automatically or manually?
          // Let's do it automatically on view if not already read
          if (!response.data.is_read) {
            setMarkingRead(true);
            await circularsApi.markRead(id);
            setMarkingRead(false);
          }
        }
      } catch (error) {
        console.error("Failed to fetch details", error);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  if (loading) return <div className="p-10 text-center">Loading...</div>;

  if (!circular) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground">Circular not found.</p>
        <Button variant="outline" onClick={() => navigate(-1)} className="mt-4">Go Back</Button>
      </div>
    );
  }

  const priorityBadge: Record<string, string> = {
    urgent: "bg-urgent text-secondary-foreground",
    informational: "bg-informational text-primary-foreground",
    "action_required": "bg-action-required text-accent-foreground",
    "action-required": "bg-action-required text-accent-foreground",
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-3xl">
      <Button variant="ghost" onClick={() => navigate(-1)} className="gap-2">
        <ArrowLeft className="w-4 h-4" /> Back
      </Button>

      {/* Header */}
      <div className="glass-card p-6">
        <div className="flex items-center gap-2 mb-3">
          <Badge className={cn(priorityBadge[circular.priority])}>{circular.priority.replace("-", " ")}</Badge>
        </div>
        <h1 className="text-xl font-bold text-foreground mb-2">{circular.title}</h1>
        <p className="text-sm text-muted-foreground">
          By {circular.created_by_name || 'Admin'} · {circular.target_department || 'General'} · {format(new Date(circular.created_at), 'MMM dd, yyyy h:mm a')}
        </p>

        <div className="mt-4 text-foreground text-sm whitespace-pre-line leading-relaxed">
          {circular.content}
        </div>
      </div>

      {/* Attachments */}
      {circular.attachment && (
        <Card className="glass-card border-0">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Paperclip className="w-4 h-4" /> Attachments
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
              <span className="text-sm text-foreground">Attachment</span>
              <a href={circular.attachment} target="_blank" rel="noopener noreferrer">
                <Button variant="ghost" size="sm" className="gap-1">
                  <Download className="w-4 h-4" /> Download
                </Button>
              </a>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
