
"use client";

import React, { useEffect, useState } from "react";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { useMockAuth } from "@/components/providers/AuthProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Bell, 
  CheckSquare, 
  MessageSquare, 
  AlertTriangle, 
  CreditCard,
  Trash2,
  CheckCheck,
  Zap
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function NotificationsPage() {
  const { user, loading } = useMockAuth();
  const { dir, t } = useLanguage();
  const router = useRouter();

  const [notifications, setNotifications] = useState<any[]>([]);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  useEffect(() => {
    const saved = localStorage.getItem("sidra-notifications");
    if (saved) {
      setNotifications(JSON.parse(saved));
    } else {
      const defaults = [
        { id: 1, type: "task", title: "Pulse Completed", desc: "Your neural pulse 'Design Evolution' has been validated by the core.", time: "2 hours ago", read: false },
        { id: 2, type: "message", title: "Neural Inquiry", desc: "A new cognitive link has been requested by an external entity.", time: "5 hours ago", read: false },
        { id: 3, type: "system", title: "Core Synthesis", desc: "SIDRA Hub will undergo global synchronization at midnight.", time: "1 day ago", read: true },
        { id: 4, type: "payment", title: "Credit Influx", desc: "500 Compute Credits have been added to your buffer.", time: "2 days ago", read: true },
      ];
      setNotifications(defaults);
      localStorage.setItem("sidra-notifications", JSON.stringify(defaults));
    }
  }, []);

  const saveNotifications = (updated: any[]) => {
    setNotifications(updated);
    localStorage.setItem("sidra-notifications", JSON.stringify(updated));
  };

  const markAllRead = () => {
    saveNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: number) => {
    saveNotifications(notifications.filter(n => n.id !== id));
  };

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-primary font-headline text-xl">Scanning Frequencies...</div>
      </div>
    );
  }

  const getIcon = (type: string) => {
    switch (type) {
      case "task": return <Zap className="text-primary" />;
      case "message": return <MessageSquare className="text-green-500" />;
      case "system": return <AlertTriangle className="text-orange-500" />;
      case "payment": return <CreditCard className="text-purple-500" />;
      default: return <Bell />;
    }
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-muted/20 text-foreground" dir={dir}>
        <DashboardSidebar />
        <SidebarInset className="flex flex-col min-w-0">
          <DashboardHeader title={t("notifications.title")} user={user} />
          
          <main className="p-4 md:p-8 max-w-4xl mx-auto w-full space-y-6">
            <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
              <div className="space-y-1">
                <h1 className="text-3xl font-headline font-bold text-primary flex items-center gap-3">
                  <Bell className="h-8 w-8" />
                  {t("notifications.title")}
                </h1>
                <p className="text-muted-foreground text-sm font-medium">Real-time pulses from the SIDRA ecosystem.</p>
              </div>
              <Button variant="outline" size="sm" onClick={markAllRead} className="gap-2 border-primary/20 text-primary hover:bg-primary/5">
                <CheckCheck size={16} />
                {t("notifications.mark_all_read")}
              </Button>
            </header>

            <div className="space-y-4">
              {notifications.length === 0 ? (
                <Card className="border-dashed py-24 bg-background/50">
                  <CardContent className="flex flex-col items-center text-center space-y-4">
                    <div className="h-20 w-20 rounded-full bg-muted/20 flex items-center justify-center">
                      <Bell className="h-10 w-10 text-muted-foreground/30" />
                    </div>
                    <p className="text-muted-foreground italic">{t("notifications.empty")}</p>
                  </CardContent>
                </Card>
              ) : (
                notifications.map((n) => (
                  <Card key={n.id} className={`transition-all hover:border-primary/20 hover:shadow-md ${!n.read ? 'bg-primary/5 border-primary/20 shadow-sm' : 'bg-background'}`}>
                    <CardContent className="p-5 flex gap-5 items-start">
                      <div className={`p-4 rounded-2xl bg-background border border-border/50 flex items-center justify-center shrink-0 shadow-inner`}>
                        {getIcon(n.type)}
                      </div>
                      <div className="flex-1 min-w-0 space-y-2">
                        <div className="flex justify-between items-start gap-2">
                          <h3 className={`font-bold text-base leading-tight ${!n.read ? 'text-primary' : 'text-foreground'}`}>
                            {n.title}
                            {!n.read && <Badge className="ml-3 bg-primary text-[8px] h-4 px-2 uppercase tracking-tighter shadow-sm">New Pulse</Badge>}
                          </h3>
                          <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest shrink-0">{n.time}</span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{n.desc}</p>
                        <div className="flex justify-end gap-2 pt-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/5" onClick={() => deleteNotification(n.id)}>
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
