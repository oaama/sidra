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
  CreditCard,
  Network,
  Award,
  Brain
} from "lucide-react";
import { useMockAuth } from "@/components/providers/AuthProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const { user, loading } = useMockAuth();
  const { dir, t } = useLanguage();
  const router = useRouter();
  const [stats, setStats] = useState({ 
    completedTasks: 0, 
    totalTasks: 0,
    activeProjects: 0,
    computeCredits: 1250,
    neuralXp: 450,
    nodeLevel: 4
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
        computeCredits: 1250,
        neuralXp: 450 + (completedCount * 50),
        nodeLevel: 4 + Math.floor(completedCount / 2)
      });
    }
  }, [user]);

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-primary font-headline text-2xl">Initializing Neural Link...</div>
      </div>
    );
  }

  const currentRole = user.role || GlobalRole.FREELANCER;
  const taskProgress = stats.totalTasks > 0 ? (stats.completedTasks / stats.totalTasks) * 100 : 0;
  const xpProgress = (stats.neuralXp % 1000) / 10;

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-muted/5 text-foreground" dir={dir}>
        <DashboardSidebar />
        <SidebarInset className="flex flex-col min-w-0">
          <DashboardHeader title={t("dashboard.summary")} user={user} />

          <main className="p-4 md:p-10 space-y-8 md:space-y-12 max-w-7xl mx-auto w-full">
            {/* Role Header */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                   <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 py-1 px-4 text-[10px] font-bold tracking-widest uppercase">{currentRole}</Badge>
                   <span className="text-[10px] text-muted-foreground font-bold tracking-tighter">NODE ID: #{user.id.slice(-6)}</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">{t("dashboard.welcome")}, {user.name}</h1>
              </div>
              <div className="flex gap-3">
                <div className="flex flex-col items-end gap-1">
                  <div className="flex items-center gap-2 text-primary font-bold text-sm">
                    <Award size={18} />
                    <span>{t("dashboard.level")} {stats.nodeLevel}</span>
                  </div>
                  <Progress value={xpProgress} className="w-32 h-1.5" />
                  <span className="text-[9px] font-bold text-muted-foreground">{stats.neuralXp} {t("dashboard.xp")}</span>
                </div>
              </div>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              <Card className="bg-primary text-white border-none shadow-2xl relative overflow-hidden group hover:scale-[1.02] transition-transform">
                <CardContent className="pt-8 px-8 pb-8">
                  <div className="flex flex-col gap-6">
                    <div className="flex justify-between items-start">
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70">{t("dashboard.stats.tasks")}</p>
                      <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center">
                        <Zap size={22} className="animate-pulse" />
                      </div>
                    </div>
                    <div className="flex items-baseline gap-3">
                      <p className="text-4xl font-black">{stats.completedTasks}/{stats.totalTasks}</p>
                      <TrendingUp size={18} className="opacity-70" />
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between text-[9px] font-black tracking-widest">
                        <span>NEURAL SYNC</span>
                        <span>{Math.round(taskProgress)}%</span>
                      </div>
                      <Progress value={taskProgress} className="h-2 bg-white/20" />
                    </div>
                  </div>
                </CardContent>
                <div className="absolute -right-8 -bottom-8 opacity-10 scale-150 rotate-12 transition-transform group-hover:rotate-0">
                   <Network size={180} />
                </div>
              </Card>

              <Card className="shadow-xl border-primary/5 neural-glass hover-lift">
                <CardContent className="pt-8 px-8">
                   <div className="flex justify-between items-start mb-6">
                     <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">{t("dashboard.stats.wallet")}</p>
                     <div className="h-10 w-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
                        <CreditCard size={20} />
                     </div>
                   </div>
                   <p className="text-4xl font-black text-foreground">${stats.computeCredits.toLocaleString()}</p>
                   <p className="text-[10px] text-green-500 font-black mt-4 flex items-center gap-2">
                     <TrendingUp size={14} />
                     +12.5% ALLOCATION GAIN
                   </p>
                </CardContent>
              </Card>

              <Card className="shadow-xl border-primary/5 neural-glass hover-lift">
                <CardContent className="pt-8 px-8">
                   <div className="flex justify-between items-start mb-6">
                     <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">{t("dashboard.stats.projects")}</p>
                     <div className="h-10 w-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
                        <Users size={20} />
                     </div>
                   </div>
                   <p className="text-4xl font-black text-foreground">{stats.activeProjects}</p>
                   <p className="text-[10px] text-muted-foreground font-black mt-4">ACTIVE STRATEGIC LINKS</p>
                </CardContent>
              </Card>

              <Card className="shadow-xl border-primary/5 neural-glass hover-lift">
                <CardContent className="pt-8 px-8">
                   <div className="flex justify-between items-start mb-6">
                     <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">CORE STABILITY</p>
                     <div className="h-10 w-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
                        <Activity size={20} />
                     </div>
                   </div>
                   <p className="text-4xl font-black text-green-500">99.8%</p>
                   <p className="text-[10px] text-muted-foreground font-black mt-4">OPTIMAL FREQUENCY</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start">
              <div className="lg:col-span-8 space-y-8 md:space-y-12">
                <AIContentTool userRole={currentRole} />
                
                <Card className="border-none shadow-2xl neural-glass rounded-[2.5rem]">
                  <CardHeader className="pt-8 px-8">
                    <CardTitle className="text-xl font-bold flex items-center gap-4">
                      <div className="p-2 bg-primary/10 rounded-lg">
                        <Bell size={20} className="text-primary" />
                      </div>
                      {t("dashboard.activity")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="px-8 pb-10">
                    <div className="space-y-6">
                      {stats.totalTasks === 0 ? (
                        <div className="text-center py-20 text-muted-foreground text-sm italic font-medium opacity-50">
                          No recent neural activity detected. Add campaigns to start pulse monitoring.
                        </div>
                      ) : (
                        [1, 2, 3].map(i => (
                          <div key={i} className="flex gap-6 items-center p-6 rounded-[2rem] bg-background/50 border border-primary/5 hover:border-primary/20 transition-all hover:bg-background group">
                            <div className="h-14 w-14 rounded-2xl bg-primary/5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                              {i === 2 ? <GraduationCap className="h-6 w-6 text-primary" /> : <Zap className="h-6 w-6 text-primary" />}
                            </div>
                            <div className="min-w-0 flex-1 space-y-1">
                              <p className="text-base font-bold truncate text-foreground">
                                {i === 1 ? 'System: Neural Link established for "Project Sidra v2"' : i === 2 ? 'Neural Lab: AI Module "Ethics" unlocked for your node.' : 'Asset Store: New high-res visual synthesis available.'}
                              </p>
                              <p className="text-[11px] text-muted-foreground uppercase font-black tracking-tighter">{i * 15} MINUTES AGO • FREQUENCY: STABLE</p>
                            </div>
                            <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl text-primary hover:bg-primary/10">
                              <TrendingUp size={20} />
                            </Button>
                          </div>
                        ))
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="lg:col-span-4 space-y-8 md:space-y-12">
                <Card className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 border-primary/10 shadow-2xl overflow-hidden relative rounded-[3rem]">
                  <CardContent className="pt-10 text-center space-y-6 relative z-10 px-8 pb-12">
                    <div className="mx-auto h-20 w-20 rounded-[2rem] bg-primary flex items-center justify-center text-white shadow-2xl rotate-3 hover:rotate-0 transition-transform">
                      <Brain className="h-10 w-10" />
                    </div>
                    <div className="space-y-3">
                      <h3 className="font-headline font-black text-2xl text-primary">Sidra Hub</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed px-4 font-medium italic">
                        {dir === "rtl" ? "اتصل بنخبة المواهب والشركات العالمية عبر نظام التقييم الذكي." : "Connect with elite talents and corporations via our smart evaluation hub."}
                      </p>
                    </div>
                    <Button variant="outline" className="w-full neural-glass border-primary/20 hover:bg-primary hover:text-white rounded-[1.5rem] py-8 font-black uppercase tracking-[0.2em] text-[10px]">
                      {dir === "rtl" ? "دخول المختبر" : "Enter Neural Lab"}
                    </Button>
                  </CardContent>
                  <div className="absolute top-0 right-0 h-48 w-48 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                </Card>

                <Card className="border-none shadow-xl neural-glass rounded-[2.5rem]">
                  <CardHeader className="pt-8 px-8 pb-4">
                    <CardTitle className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/60">Neural Resources</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 px-6 pb-10">
                     {[
                       { color: 'bg-primary', label: 'Cultural Audit AI Guide' },
                       { color: 'bg-secondary', label: 'Sponsor Kit Methodology' },
                       { color: 'bg-destructive', label: 'Security Audit Protocols' }
                     ].map((res, i) => (
                       <Button key={i} variant="ghost" className="w-full justify-start text-xs font-bold gap-4 h-14 px-6 rounded-2xl hover:bg-primary/5 group">
                          <div className={cn("h-3 w-3 rounded-full group-hover:scale-150 transition-transform shadow-inner", res.color)} />
                          {res.label}
                       </Button>
                     ))}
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