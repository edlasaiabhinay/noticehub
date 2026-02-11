import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useTheme } from "@/contexts/ThemeContext";
import { useLanguage, Language } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { User, Bell, Globe, Palette, Save } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();

  // Local state for notifications (persisted via Save button)
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem("notification_prefs");
    return saved ? JSON.parse(saved) : {
      inApp: true,
      push: false,
      email: true,
      sms: false
    };
  });

  const handleNotificationChange = (key: string, value: boolean) => {
    if (key === 'push' && value) {
      if ('Notification' in window) {
        Notification.requestPermission().then(permission => {
          if (permission === 'granted') {
            toast.success(t('push_notif') + " enabled!");
            setNotifications(prev => ({ ...prev, [key]: true }));
          } else {
            toast.error("Permission denied for push notifications");
            setNotifications(prev => ({ ...prev, [key]: false }));
          }
        });
        return;
      }
    }
    setNotifications(prev => ({ ...prev, [key]: value }));
  };

  const saveSettings = () => {
    localStorage.setItem("notification_prefs", JSON.stringify(notifications));
    toast.success(t('save_changes') + "!");
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">{t('settings')}</h1>
          <p className="text-muted-foreground text-sm">Manage your application preferences and profile</p>
        </div>
        <Button
          className="gradient-bg-strong text-primary-foreground gap-2 w-full sm:w-auto shadow-lg hover:scale-105 transition-transform"
          onClick={saveSettings}
        >
          <Save className="w-4 h-4" /> {t('save_changes')}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Profile Section */}
        <Card className="glass-card border-0 shadow-sm md:col-span-2">
          <CardHeader className="pb-3 text-secondary">
            <CardTitle className="text-lg flex items-center gap-2">
              <User className="w-5 h-5" /> {t('profile')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label className="text-xs font-semibold uppercase tracking-wider opacity-70">{t('name')}</Label>
                <Input
                  defaultValue={user ? `${user.first_name} ${user.last_name}`.trim() : ''}
                  className="bg-muted/50 border-0 focus-visible:ring-1"
                  readOnly
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-semibold uppercase tracking-wider opacity-70">{t('email')}</Label>
                <Input
                  defaultValue={user?.email}
                  className="bg-muted/50 border-0 focus-visible:ring-1"
                  readOnly
                />
              </div>
              <div className="space-y-1">
                <Label className="text-xs font-semibold uppercase tracking-wider opacity-70">{t('department')}</Label>
                <Input
                  defaultValue={user?.department}
                  className="bg-muted/50 border-0 focus-visible:ring-1"
                  readOnly
                />
              </div>
              {user?.year && (
                <div className="space-y-1">
                  <Label className="text-xs font-semibold uppercase tracking-wider opacity-70">{t('academic_year')}</Label>
                  <Input
                    defaultValue={user.year}
                    className="bg-muted/50 border-0 focus-visible:ring-1"
                    readOnly
                  />
                </div>
              )}
            </div>
            <p className="text-[10px] text-muted-foreground mt-4 italic">
              Profile details are managed by the administration department. Contact them for changes.
            </p>
          </CardContent>
        </Card>

        {/* Notifications Section */}
        <Card className="glass-card border-0 shadow-sm flex flex-col">
          <CardHeader className="pb-3 text-secondary">
            <CardTitle className="text-lg flex items-center gap-2">
              <Bell className="w-5 h-5" /> {t('notifications')}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 flex-1">
            {[
              { id: 'inApp', labelKey: 'in_app_notif', sub: "Receive updates inside the portal" },
              { id: 'push', labelKey: 'push_notif', sub: "Desktop/Mobile device alerts" },
              { id: 'email', labelKey: 'email_alerts', sub: "Daily digest of important memos" },
              { id: 'sms', labelKey: 'sms_urgent', sub: "For critical campus security alerts" }
            ].map((item) => (
              <div key={item.id} className="flex items-center justify-between group">
                <div className="space-y-0.5">
                  <Label className="text-sm font-medium cursor-pointer">{t(item.labelKey)}</Label>
                  <p className="text-xs text-muted-foreground">{item.sub}</p>
                </div>
                <Switch
                  checked={notifications[item.id as keyof typeof notifications]}
                  onCheckedChange={(checked) => handleNotificationChange(item.id, checked)}
                />
              </div>
            ))}
          </CardContent>
        </Card>

        <div className="space-y-6 flex flex-col">
          {/* Language Section */}
          <Card className="glass-card border-0 shadow-sm">
            <CardHeader className="pb-3 text-secondary">
              <CardTitle className="text-lg flex items-center gap-2">
                <Globe className="w-5 h-5" /> {t('language')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label className="text-sm font-medium">{t('language')}</Label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  className="w-full rounded-xl border border-input bg-background/50 px-3 py-2 text-sm text-foreground focus:ring-1 focus:ring-secondary outline-none transition-all"
                >
                  <option value="English">English</option>
                  <option value="हिन्दी (Hindi)">हिन्दी (Hindi)</option>
                  <option value="తెలుగు (Telugu)">తెలుగు (Telugu)</option>
                  <option value="ಕನ್ನಡ (Kannada)">ಕನ್ನಡ (Kannada)</option>
                  <option value="தமிழ் (Tamil)">தமிழ் (Tamil)</option>
                </select>
              </div>
            </CardContent>
          </Card>

          {/* Theme Section */}
          <Card className="glass-card border-0 shadow-sm flex-1">
            <CardHeader className="pb-3 text-secondary">
              <CardTitle className="text-lg flex items-center gap-2">
                <Palette className="w-5 h-5" /> {t('theme')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Label className="text-sm font-medium">{t('theme')}</Label>
              <div className="grid grid-cols-3 gap-2">
                {(["light", "dark", "system"] as const).map((tValue) => (
                  <Button
                    key={tValue}
                    variant={theme === tValue ? "secondary" : "outline"}
                    size="sm"
                    className={cn(
                      "rounded-xl capitalize h-10 border-muted hover:bg-secondary/10 transition-all text-xs",
                      theme === tValue && "ring-1 ring-secondary/50 border-secondary"
                    )}
                    onClick={() => setTheme(tValue)}
                  >
                    {t(tValue)}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
