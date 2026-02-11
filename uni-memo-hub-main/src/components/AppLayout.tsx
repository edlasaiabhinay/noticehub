import { ReactNode, useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  PlusCircle,
  BarChart3,
  Archive,
  Bell,
  Settings,
  LogOut,
  GraduationCap,
  Menu,
  X,
  FileText,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import NotificationsPanel from "./NotificationsPanel";
import { circulars as circularsApi } from "@/lib/api";

const adminLinks = [
  { to: "/dashboard", icon: LayoutDashboard, labelKey: "dashboard" },
  { to: "/create", icon: PlusCircle, labelKey: "create_circular" },
  { to: "/analytics", icon: BarChart3, labelKey: "analytics" },
  { to: "/archive", icon: Archive, labelKey: "archive" },
  { to: "/settings", icon: Settings, labelKey: "settings" },
];

const studentLinks = [
  { to: "/dashboard", icon: LayoutDashboard, labelKey: "dashboard" },
  { to: "/archive", icon: Archive, labelKey: "archive" },
  { to: "/settings", icon: Settings, labelKey: "settings" },
];

export default function AppLayout({ children }: { children: ReactNode }) {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifOpen, setNotifOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  // Fetch unread count
  useEffect(() => {
    const fetchUnreadCount = async () => {
      try {
        const response = await circularsApi.getAll();
        const unread = response.data.filter((c: any) => !c.is_read).length;
        setUnreadCount(unread);
      } catch (error) {
        console.error("Failed to fetch unread count", error);
      }
    };
    fetchUnreadCount();

    // Refresh count every 30 seconds
    const interval = setInterval(fetchUnreadCount, 30000);
    return () => clearInterval(interval);
  }, []);

  const links = user?.role === "admin" ? adminLinks : studentLinks;

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen gradient-bg flex flex-col">
      {/* Top bar */}
      <header className="h-14 border-b border-border bg-card/80 backdrop-blur-md flex items-center justify-between px-4 sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg gradient-bg-strong flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-foreground hidden sm:inline">CampusConnect</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative" onClick={() => setNotifOpen(true)}>
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-secondary text-[10px] font-bold flex items-center justify-center text-secondary-foreground">
                {unreadCount}
              </span>
            )}
          </Button>
          <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
            <span>{user ? `${user.first_name} ${user.last_name}`.trim() : ''}</span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary-foreground font-medium">
              {user?.role}
            </span>
          </div>
          <Button variant="ghost" size="icon" onClick={logout}>
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Desktop Sidebar */}
        <aside
          className={cn(
            "hidden md:flex flex-col border-r border-border bg-card/60 backdrop-blur-md transition-all duration-300 shrink-0",
            sidebarOpen ? "w-56" : "w-16"
          )}
        >
          <div className="flex items-center justify-end p-2">
            <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(!sidebarOpen)}>
              <Menu className="w-4 h-4" />
            </Button>
          </div>
          <nav className="flex-1 px-2 space-y-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all",
                  isActive(link.to)
                    ? "bg-primary/20 text-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <link.icon className="w-5 h-5 shrink-0" />
                {sidebarOpen && <span>{t(link.labelKey)}</span>}
              </NavLink>
            ))}
          </nav>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-auto pb-20 md:pb-4">
          <div className="max-w-6xl mx-auto p-4 md:p-6">{children}</div>
        </main>
      </div>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 border-t border-border bg-card/90 backdrop-blur-md z-30 flex justify-around py-2">
        {links.slice(0, 4).map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={cn(
              "flex flex-col items-center gap-0.5 text-[10px] font-medium px-3 py-1 rounded-lg transition-colors",
              isActive(link.to) ? "text-foreground" : "text-muted-foreground"
            )}
          >
            <link.icon className={cn("w-5 h-5", isActive(link.to) && "text-campus-blue-deep")} />
            {t(link.labelKey).split(' ')[0]}
          </NavLink>
        ))}
        <button
          onClick={() => setNotifOpen(true)}
          className="flex flex-col items-center gap-0.5 text-[10px] font-medium px-3 py-1 rounded-lg text-muted-foreground relative"
        >
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute -top-0.5 right-1 w-3.5 h-3.5 rounded-full bg-secondary text-[8px] font-bold flex items-center justify-center text-secondary-foreground">
              {unreadCount}
            </span>
          )}
          {t('notifications')}
        </button>
      </nav>

      {/* Notifications Panel */}
      <NotificationsPanel open={notifOpen} onClose={() => setNotifOpen(false)} />
    </div>
  );
}
