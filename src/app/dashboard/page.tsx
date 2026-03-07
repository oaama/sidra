
"use client";

import React, { useEffect, useState } from "react";
import { GlobalRole } from "@/lib/types";
import { AIContentTool } from "@/components/dashboard/AIContentTool";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { 
  CheckSquare, 
  GraduationCap, 
  Users,
  Bell,
  Zap,
  Activity,
  ArrowUpRight,
  TrendingUp,
  CreditCard
} from "lucide-react";
import { useMockAuth } from "@/components/providers/AuthProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

export default function DashboardPage() {
  const { user, loading } = useMockAuth();
  const { dir, t } = useLanguage();
  const router = useRouter();
  const [stats, setStats] = useState({ 
    completedTasks: 0, 
    totalTasks: 0,
    activeProjects: 0,
    computeCredits: 1250 
  });

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      const savedTasks = JSON.parse(localStorage.getItem("sidra-tasks") || "[]");
      const savedJobs = JSON.parse(localStorage.getItem("sidra-jobs") || "[]");
      const completedCount = savedTasks.filter((t: any) => t.status === "COMPLETED").length;
      
      setStats({
        completedTasks: completedCount,
        totalTasks: savedTasks.length,
        activeProjects: savedJobs.length,
        computeCredits: 1250 
      });
    }
  }, [user]);

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-primary font-headline text-xl">Initializing Neural Link...</div>
      </div>
    );
  }

  const currentRole = user.role || GlobalRole.FREELANCER;
  const taskProgress = stats.totalTasks > 0 ? (stats.completedTasks / stats.totalTasks) * 100 : 0;

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-muted/10 text-foreground" dir={dir}>
        <DashboardSidebar />
        <SidebarInset className="flex flex-col min-w-0">
          <DashboardHeader title={t("dashboard.summary")} user={user} />

          <main className="p-4 md:p-8 space-y-6 md:space-y-8 max-w-7xl mx-auto w-full">
            {/* Role Header */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                   <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">{currentRole}</Badge>
                   <span className="text-xs text-muted-foreground">Linked Operator ID: #{user.id.slice(-4)}</span>
                </div>
                <h1 className="text-3xl font-headline font-bold text-primary">{t("dashboard.welcome")}, {user.name}</h1>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="gap-2">
                  <Activity size={14} />
                  System Pulse
                </Button>
                <Button size="sm" className="bg-primary">Sync Node</Button>
              </div>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              <Card className="bg-primary text-white border-none shadow-xl relative overflow-hidden group">
                <CardContent className="pt-6">
                  <div className="flex flex-col gap-4">
                    <div className="flex justify-between items-start">
                      <p className="text-xs font-bold uppercase tracking-widest opacity-80">{t("dashboard.stats.tasks")}</p>
                      <Zap size={20} className="animate-pulse" />
                    </div>
                    <div className="flex items-baseline gap-2">
                      <p className="text-3xl font-bold">{stats.completedTasks}/{stats.totalTasks}</p>
                      <TrendingUp size={16} />
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[10px] font-bold">
                        <span>SYNC PROGRESS</span>
                        <span>{Math.round(taskProgress)}%</span>
                      </div>
                      <Progress value={taskProgress} className="h-1 bg-white/20" />
                    </div>
                  </div>
                </CardContent>
                <div className="absolute -right-4 -bottom-4 opacity-5 scale-150 rotate-12">
                   <CheckSquare size={120} />
                </div>
              </Card>

              <Card className="shadow-md border-primary/5 bg-background/80 backdrop-blur-sm">
                <CardContent className="pt-6">
                   <div className="flex justify-between items-start mb-4">
                     <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{t("dashboard.stats.wallet")}</p>
                     <CreditCard size={18} className="text-primary" />
                   </div>
                   <p className="text-3xl font-bold">${stats.computeCredits.toLocaleString()}</p>
                   <p className="text-[10px] text-green-500 font-bold mt-2 flex items-center gap-1">
                     <ArrowUpRight size={12} />
                     +12.5% Allocation
                   </p>
                </CardContent>
              </Card>

              <Card className="shadow-md border-primary/5 bg-background/80 backdrop-blur-sm">
                <CardContent className="pt-6">
                   <div className="flex justify-between items-start mb-4">
                     <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{t("dashboard.stats.projects")}</p>
                     <Users size={18} className="text-primary" />
                   </div>
                   <p className="text-3xl font-bold">{stats.activeProjects}</p>
                   <p className="text-[10px] text-muted-foreground font-bold mt-2">Active Strategic Links</p>
                </CardContent>
              </Card>

              <Card className="shadow-md border-primary/5 bg-background/80 backdrop-blur-sm">
                <CardContent className="pt-6">
                   <div className="flex justify-between items-start mb-4">
                     <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Sync Health</p>
                     <Activity size={18} className="text-primary" />
                   </div>
                   <p className="text-3xl font-bold text-green-500">99.8%</p>
                   <p className="text-[10px] text-muted-foreground font-bold mt-2">Optimal Neural Frequency</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start">
              <div className="lg:col-span-8 space-y-6 md:space-y-8">
                <AIContentTool userRole={currentRole} />
                
                <Card className="border-none shadow-sm bg-muted/20">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      <Bell size={18} className="text-primary" />
                      {t("dashboard.activity")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {stats.totalTasks === 0 ? (
                        <div className="text-center py-10 text-muted-foreground text-sm italic">
                          No recent neural activity detected. Add campaigns to start pulse monitoring.
                        </div>
                      ) : (
                        [1, 2, 3].map(i => (
                          <div key={i} className="flex gap-4 items-center p-4 rounded-2xl bg-background border border-border/50 shadow-sm transition-all hover:shadow-md hover:translate-x-1 rtl:hover:-translate-x-1">
                            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                              {i === 2 ? <GraduationCap className="h-5 w-5 text-primary" /> : <Zap className="h-5 w-5 text-primary" />}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-bold truncate text-foreground">
                                {i === 1 ? 'System: Neural Link established for "Project Sidra v2"' : i === 2 ? 'Neural Lab: AI Module "Ethics" unlocked for your node.' : 'Asset Store: New high-res visual synthesis available.'}
                              </p>
                              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter mt-1">{i * 15} minutes ago • Sync Stable</p>
                            </div>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-primary">
                              <ArrowUpRight size={16} />
                            </Button>
                          </div>
                        ))
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="lg:col-span-4 space-y-6">
                <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/10 shadow-sm overflow-hidden relative">
                  <CardContent className="pt-8 text-center space-y-4 relative z-10 px-6 pb-10">
                    <div className="mx-auto h-16 w-16 rounded-2xl bg-primary flex items-center justify-center text-white shadow-xl rotate-3 hover:rotate-0 transition-transform">
                      <Users className="h-8 w-8" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-headline font-bold text-xl text-primary">Global Neural Net</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed px-4">
                        Collaborate with specialized intelligence nodes across the global SIDRA architectures.
                      </p>
                    </div>
                    <Button variant="outline" className="w-full bg-background border-primary/20 hover:bg-primary hover:text-white rounded-xl py-6 font-bold uppercase tracking-widest text-[10px]">
                      Scan Frequencies
                    </Button>
                  </CardContent>
                  <div className="absolute top-0 right-0 h-32 w-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
                </Card>

                <Card className="border-none shadow-sm bg-muted/20">
                  <CardHeader>
                    <CardTitle className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Neural Resources</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                     <Button variant="ghost" className="w-full justify-start text-xs font-medium gap-3 h-10 px-4">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                        AI Marketing Documentation
                     </Button>
                     <Button variant="ghost" className="w-full justify-start text-xs font-medium gap-3 h-10 px-4">
                        <div className="h-2 w-2 rounded-full bg-secondary" />
                        Prompt Engineering Guide
                     </Button>
                     <Button variant="ghost" className="w-full justify-start text-xs font-medium gap-3 h-10 px-4">
                        <div className="h-2 w-2 rounded-full bg-destructive" />
                        Security Audit Protocols
                     </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
