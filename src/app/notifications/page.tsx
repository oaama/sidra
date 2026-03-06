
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
  CheckCheck
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function NotificationsPage() {
  const { user, loading } = useMockAuth();
  const { dir, t } = useLanguage();
  const router = useRouter();

  const [notifications, setNotifications] = useState([
    { id: 1, type: "task", title: "Task Completed", desc: "Your task 'Design Revamp' has been approved.", time: "2 hours ago", read: false },
    { id: 2, type: "message", title: "New Message", desc: "You have a new inquiry from a potential client.", time: "5 hours ago", read: false },
    { id: 3, type: "system", title: "System Update", desc: "SIDRA Hub will undergo maintenance at midnight.", time: "1 day ago", read: true },
    { id: 4, type: "payment", title: "Payment Received", desc: "A payment of $500.00 was credited to your wallet.", time: "2 days ago", read: true },
  ]);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  const getIcon = (type: string) => {
    switch (type) {
      case "task": return <CheckSquare className="text-blue-500" />;
      case "message": return <MessageSquare className="text-green-500" />;
      case "system": return <AlertTriangle className="text-orange-500" />;
      case "payment": return <CreditCard className="text-purple-500" />;
      default: return <Bell />;
    }
  };

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter(n => n.id !== id));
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
                <p className="text-muted-foreground text-sm">Stay updated with your latest activities and system alerts.</p>
              </div>
              <Button variant="outline" size="sm" onClick={markAllRead} className="gap-2">
                <CheckCheck size={16} />
                {t("notifications.mark_all_read")}
              </Button>
            </header>

            <div className="space-y-4">
              {notifications.length === 0 ? (
                <Card className="border-dashed py-20">
                  <CardContent className="flex flex-col items-center text-center space-y-3">
                    <Bell className="h-12 w-12 text-muted-foreground/30" />
                    <p className="text-muted-foreground">{t("notifications.empty")}</p>
                  </CardContent>
                </Card>
              ) : (
                notifications.map((n) => (
                  <Card key={n.id} className={`transition-all hover:border-primary/20 ${!n.read ? 'bg-primary/5 border-primary/20' : 'bg-background'}`}>
                    <CardContent className="p-4 flex gap-4 items-start">
                      <div className={`p-3 rounded-xl bg-background border flex items-center justify-center shrink-0 shadow-sm`}>
                        {getIcon(n.type)}
                      </div>
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex justify-between items-start gap-2">
                          <h3 className={`font-bold text-sm ${!n.read ? 'text-primary' : 'text-foreground'}`}>
                            {n.title}
                            {!n.read && <Badge className="ml-2 bg-primary text-[8px] h-4 px-1.5 uppercase tracking-tighter">New</Badge>}
                          </h3>
                          <span className="text-[10px] text-muted-foreground font-medium uppercase">{n.time}</span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">{n.desc}</p>
                        <div className="flex justify-end gap-2 pt-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => deleteNotification(n.id)}>
                            <Trash2 size={14} />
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
