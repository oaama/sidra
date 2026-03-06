
"use client";

import React, { useState, useEffect } from "react";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useMockAuth } from "@/components/providers/AuthProvider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, AlertCircle, Plus } from "lucide-react";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { useRouter } from "next/navigation";

export default function TasksPage() {
  const { user, loading } = useMockAuth();
  const { t, dir } = useLanguage();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  const [tasks] = useState([
    { id: 1, title: "Design Landing Page", status: "IN_PROGRESS", priority: "HIGH", deadline: "2024-05-20" },
    { id: 2, title: "Translate Manifesto", status: "TODO", priority: "MEDIUM", deadline: "2024-05-25" },
    { id: 3, title: "Code AI Integration", status: "COMPLETED", priority: "HIGH", deadline: "2024-05-15" },
    { id: 4, title: "Review Marketplace UI", status: "TODO", priority: "LOW", deadline: "2024-06-01" },
  ]);

  if (loading || !user) {
    return <div className="min-h-screen flex items-center justify-center">Loading Tasks...</div>;
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "COMPLETED": return <CheckCircle2 className="h-4 w-4 text-green-500" />;
      case "IN_PROGRESS": return <Clock className="h-4 w-4 text-blue-500" />;
      default: return <AlertCircle className="h-4 w-4 text-orange-500" />;
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "HIGH": return <Badge variant="destructive">{t("tasks.high")}</Badge>;
      case "MEDIUM": return <Badge variant="secondary">{t("tasks.medium")}</Badge>;
      default: return <Badge variant="outline">{t("tasks.low")}</Badge>;
    }
  };

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-muted/20 text-foreground" dir={dir}>
        <DashboardSidebar />
        <SidebarInset className="flex flex-col min-w-0">
          <DashboardHeader title={t("tasks.title")} user={user} />
          
          <main className="p-4 md:p-8 max-w-7xl mx-auto w-full space-y-6">
            <div className="flex justify-between items-center">
              <h1 className="text-3xl font-headline font-bold text-primary">{t("tasks.title")}</h1>
              <Button className="bg-primary flex gap-2">
                <Plus size={18} />
                {t("tasks.add")}
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {['TODO', 'IN_PROGRESS', 'COMPLETED'].map((status) => (
                <div key={status} className="space-y-4">
                  <div className="flex items-center justify-between px-2">
                    <h2 className="font-bold text-muted-foreground uppercase text-xs tracking-widest">
                      {t(`tasks.${status.toLowerCase()}`)}
                    </h2>
                    <Badge variant="outline" className="rounded-full">
                      {tasks.filter(t => t.status === status).length}
                    </Badge>
                  </div>
                  
                  <div className="space-y-3">
                    {tasks.filter(t => t.status === status).map(task => (
                      <Card key={task.id} className="shadow-sm border-primary/5 hover:border-primary/20 transition-all cursor-pointer">
                        <CardContent className="p-4 space-y-3">
                          <div className="flex justify-between items-start gap-2">
                            <h3 className="font-medium text-sm leading-tight">{task.title}</h3>
                            {getStatusIcon(task.status)}
                          </div>
                          <div className="flex justify-between items-center text-[10px] text-muted-foreground">
                            {getPriorityBadge(task.priority)}
                            <span className="flex items-center gap-1">
                              <Clock size={12} />
                              {task.deadline}
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
