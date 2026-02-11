import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { Eye, Clock, TrendingUp, Users, RefreshCw } from "lucide-react";
import { circulars as circularsApi } from "@/lib/api";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";

const PIE_COLORS = [
  "hsl(209,100%,73%)",
  "hsl(330,100%,86%)",
  "hsl(270,60%,85%)",
  "hsl(209,80%,55%)",
  "hsl(330,70%,65%)",
  "hsl(200,80%,70%)",
  "hsl(280,50%,75%)",
];

export default function AnalyticsPage() {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [circulars, setCirculars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const fetchData = async (isRefresh = false) => {
    try {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);

      const response = await circularsApi.getAll();
      setCirculars(response.data);
    } catch (error) {
      console.error("Failed to fetch circulars", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchData();

    const handleFocus = () => {
      fetchData(true);
    };

    window.addEventListener('focus', handleFocus);
    return () => window.removeEventListener('focus', handleFocus);
  }, []);

  const totalCirculars = circulars.length;
  const publishedCirculars = circulars.filter(c => c.is_published);
  const totalReads = circulars.reduce((sum: number, c: any) => sum + (c.read_count || 0), 0);

  const circularsWithReads = circulars.filter((c: any) => (c.read_count || 0) > 0).length;
  const overallReadRate = totalCirculars > 0 ? Math.round((circularsWithReads / totalCirculars) * 100) : 0;

  const visibleCirculars = user?.role === 'admin' ? circulars : publishedCirculars;

  const departmentStats: any = {};
  visibleCirculars.forEach((circular: any) => {
    const dept = circular.target_department || 'All';
    if (!departmentStats[dept]) {
      departmentStats[dept] = { total: 0, withReads: 0, totalReads: 0 };
    }
    departmentStats[dept].total += 1;
    if ((circular.read_count || 0) > 0) {
      departmentStats[dept].withReads += 1;
      departmentStats[dept].totalReads += circular.read_count;
    }
  });

  const departmentAnalytics = Object.entries(departmentStats).map(([dept, stats]: [string, any]) => ({
    department: dept,
    readRate: stats.total > 0 ? Math.round((stats.withReads / stats.total) * 100) : 0,
    reach: stats.total > 0 ? Math.round((stats.totalReads / stats.total) * 10) : 0,
  }));

  const readTracking = visibleCirculars
    .slice(0, 5)
    .map((c: any) => ({
      title: c.title.slice(0, 40),
      read: c.read_count || 0,
      unread: 0,
      total: c.read_count || 0,
    }));

  if (loading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t('analytics')}</h1>
          <p className="text-muted-foreground text-sm">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{t('analytics')}</h1>
          <p className="text-muted-foreground text-sm">Circular engagement metrics</p>
        </div>
        <Button
          onClick={() => fetchData(true)}
          disabled={refreshing}
          variant="outline"
          size="sm"
          className="gap-2"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          {refreshing ? t('refreshing') : t('refresh')}
        </Button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { labelKey: "total_circulars", value: totalCirculars, icon: Users },
          { labelKey: "published", value: publishedCirculars.length, icon: TrendingUp },
          { labelKey: "read_rate", value: `${overallReadRate}%`, icon: Eye },
          { labelKey: "total_reads", value: totalReads, icon: Clock },
        ].map((s) => (
          <div key={s.labelKey} className="glass-card p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/15 flex items-center justify-center">
              <s.icon className="w-5 h-5 text-foreground" />
            </div>
            <div>
              <p className="text-xl font-bold text-foreground">{s.value}</p>
              <p className="text-xs text-muted-foreground">{t(s.labelKey)}</p>
            </div>
          </div>
        ))}
      </div>

      {departmentAnalytics.length > 0 && (
        <div className="grid lg:grid-cols-2 gap-6">
          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-base">{t('department_analytics')}</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={departmentAnalytics}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(210,30%,90%)" />
                  <XAxis dataKey="department" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="readRate" fill="hsl(209,100%,73%)" radius={[6, 6, 0, 0]} name="Read Rate %" />
                  <Bar dataKey="reach" fill="hsl(330,100%,86%)" radius={[6, 6, 0, 0]} name="Avg Reads" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="glass-card border-0">
            <CardHeader>
              <CardTitle className="text-base">{t('overall_reach')}</CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={departmentAnalytics}
                    dataKey="readRate"
                    nameKey="department"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    label={({ department, readRate }) => `${department}: ${readRate}%`}
                  >
                    {departmentAnalytics.map((_, i) => (
                      <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      )}

      <Card className="glass-card border-0">
        <CardHeader>
          <CardTitle className="text-base">{t('read_tracking')}</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          {readTracking.length > 0 ? (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 text-muted-foreground font-medium">{t('new_circular')}</th>
                  <th className="text-right py-2 text-muted-foreground font-medium">{t('total_reads')}</th>
                  <th className="text-right py-2 text-muted-foreground font-medium">{t('read_rate')}</th>
                </tr>
              </thead>
              <tbody>
                {readTracking.map((r, i) => (
                  <tr key={i} className="border-b border-border/50">
                    <td className="py-2 text-foreground">{r.title}...</td>
                    <td className="text-right py-2 text-foreground">{r.read}</td>
                    <td className="text-right py-2 font-medium text-foreground">
                      {r.total > 0 ? Math.round((r.read / r.total) * 100) : 0}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-muted-foreground text-center py-4">{t('no_circulars')}</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
