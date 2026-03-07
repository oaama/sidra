
"use client";

import React, { useEffect, useState } from "react";
import { GlobalRole } from "@/lib/types";
import { AIContentTool } from "@/components/dashboard/AIContentTool";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { 
  Users,
  Bell,
  Zap,
  Activity,
  TrendingUp,
  CreditCard,
  Network,
  Award,
  Brain,
  GraduationCap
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
  const [mounted, setMounted] = useState(false);
  const [stats, setStats] = useState({ 
    completedTasks: 0, 
    totalTasks: 0,
    activeProjects: 0,
    computeCredits: 1250,
    neuralXp: 450,
    nodeLevel: 4
  });

  useEffect(() => {
    setMounted(true);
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

  if (!mounted || loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-primary font-headline text-xl">Initializing Neural Link...</div>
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

          <main className="p-4 md:p-10 space-y-6 md:space-y-12 max-w-7xl mx-auto w-full">
            {/* Role Header */}
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 animate-reveal">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                   <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 py-0.5 px-3 text-[9px] font-bold tracking-widest uppercase">{currentRole}</Badge>
                   <span className="text-[9px] text-muted-foreground font-bold tracking-tighter">NODE ID: #{user.id.slice(-6)}</span>
                </div>
                <h1 className="text-2xl md:text-5xl font-headline font-bold text-primary">{t("dashboard.welcome")}, {user.name}</h1>
              </div>
              <div className="flex gap-4 items-center bg-background/50 p-4 rounded-3xl border border-primary/5 shadow-sm neural-glass">
                <div className="flex flex-col items-end gap-1">
                  <div className="flex items-center gap-2 text-primary font-bold text-xs md:text-sm">
                    <Award size={16} />
                    <span>{t("dashboard.level")} {stats.nodeLevel}</span>
                  </div>
                  <Progress value={xpProgress} className="w-24 md:w-40 h-1.5" />
                  <span className="text-[8px] font-black text-muted-foreground uppercase tracking-widest">{stats.neuralXp} {t("dashboard.xp")}</span>
                </div>
              </div>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 animate-reveal delay-100">
              <Card className="bg-primary text-white border-none shadow-xl relative overflow-hidden group hover:scale-[1.02] transition-transform">
                <CardContent className="pt-8 px-8 pb-8">
                  <div className="flex flex-col gap-4">
                    <div className="flex justify-between items-start">
                      <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70">{t("dashboard.stats.tasks")}</p>
                      <div className="h-10 w-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                        <Zap size={20} className="animate-pulse" />
                      </div>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <p className="text-3xl md:text-4xl font-black tracking-tighter">{stats.completedTasks}/{stats.totalTasks}</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-[9px] font-black tracking-widest uppercase">
                        <span>Neural Sync</span>
                        <span>{Math.round(taskProgress)}%</span>
                      </div>
                      <Progress value={taskProgress} className="h-1.5 bg-white/20" />
                    </div>
                  </div>
                </CardContent>
                <div className="absolute -right-6 -bottom-6 opacity-10 scale-150 rotate-12">
                   <Network size={150} />
                </div>
              </Card>

              <Card className="shadow-lg border-primary/5 neural-glass hover:scale-[1.02] transition-transform">
                <CardContent className="pt-8 px-8 pb-8">
                   <div className="flex justify-between items-start mb-6">
                     <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">{t("dashboard.stats.wallet")}</p>
                     <div className="h-10 w-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary shrink-0">
                        <CreditCard size={18} />
                     </div>
                   </div>
                   <p className="text-3xl md:text-4xl font-black text-foreground tracking-tighter">${stats.computeCredits.toLocaleString()}</p>
                   <p className="text-[9px] text-green-500 font-black mt-3 flex items-center gap-1.5 uppercase">
                     <TrendingUp size={12} />
                     +12.5% GAIN
                   </p>
                </CardContent>
              </Card>

              <Card className="shadow-lg border-primary/5 neural-glass hover:scale-[1.02] transition-transform">
                <CardContent className="pt-8 px-8 pb-8">
                   <div className="flex justify-between items-start mb-6">
                     <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">{t("dashboard.stats.projects")}</p>
                     <div className="h-10 w-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary shrink-0">
                        <Users size={18} />
                     </div>
                   </div>
                   <p className="text-3xl md:text-4xl font-black text-foreground tracking-tighter">{stats.activeProjects}</p>
                   <p className="text-[9px] text-muted-foreground font-black mt-3 uppercase tracking-widest">Strategic Links</p>
                </CardContent>
              </Card>

              <Card className="shadow-lg border-primary/5 neural-glass hover:scale-[1.02] transition-transform">
                <CardContent className="pt-8 px-8 pb-8">
                   <div className="flex justify-between items-start mb-6">
                     <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Stability</p>
                     <div className="h-10 w-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary shrink-0">
                        <Activity size={18} />
                     </div>
                   </div>
                   <p className="text-3xl md:text-4xl font-black text-green-500 tracking-tighter">99.8%</p>
                   <p className="text-[9px] text-muted-foreground font-black mt-3 uppercase tracking-widest">Optimal Freq</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start animate-reveal delay-200">
              <div className="lg:col-span-8 space-y-8 md:space-y-12">
                <AIContentTool userRole={currentRole} />
                
                <Card className="border-none shadow-xl neural-glass rounded-[2.5rem]">
                  <CardHeader className="pt-8 px-8">
                    <CardTitle className="text-xl font-bold flex items-center gap-3">
                      <div className="p-2 bg-primary/10 rounded-lg shrink-0">
                        <Bell size={18} className="text-primary" />
                      </div>
                      {t("dashboard.activity")}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="px-8 pb-10">
                    <div className="space-y-6">
                      {stats.totalTasks === 0 ? (
                        <div className="text-center py-16 text-muted-foreground text-xs italic font-medium opacity-50 uppercase tracking-[0.3em]">
                          No recent neural activity detected.
                        </div>
                      ) : (
                        [1, 2, 3].map(i => (
                          <div key={i} className="flex gap-6 items-center p-6 rounded-[2rem] bg-background/50 border border-primary/5 hover:border-primary/20 transition-all group shadow-sm">
                            <div className="h-12 w-12 rounded-2xl bg-primary/5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                              {i === 2 ? <GraduationCap className="h-6 w-6 text-primary" /> : <Zap className="h-6 w-6 text-primary" />}
                            </div>
                            <div className="min-w-0 flex-1 space-y-1">
                              <p className="text-sm font-bold truncate text-foreground">
                                {i === 1 ? 'System: Neural Link established for "Project Sidra v2"' : i === 2 ? 'Neural Lab: AI Module "Ethics" unlocked for your node.' : 'Asset Store: New high-res visual synthesis available.'}
                              </p>
                              <p className="text-[10px] text-muted-foreground uppercase font-black tracking-widest">{i * 15} MINS AGO • FREQ: STABLE</p>
                            </div>
                            <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl text-primary hover:bg-primary/10 shrink-0">
                              <TrendingUp size={16} />
                            </Button>
                          </div>
                        ))
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="lg:col-span-4 space-y-8 md:space-y-12">
                <Card className="bg-gradient-to-br from-primary/10 via-background to-secondary/10 border-primary/10 shadow-xl overflow-hidden relative rounded-[2.5rem] group">
                  <CardContent className="pt-10 text-center space-y-6 relative z-10 px-8 pb-10">
                    <div className="mx-auto h-20 w-20 rounded-[2rem] bg-primary flex items-center justify-center text-white shadow-xl rotate-3 group-hover:rotate-0 transition-transform duration-500 shrink-0">
                      <Brain className="h-10 w-10" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-headline font-black text-2xl text-primary uppercase tracking-tight">Sidra Hub</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed font-medium italic">
                        {dir === "rtl" ? "اتصل بنخبة المواهب والشركات العالمية عبر نظام التقييم الذكي." : "Connect with elite talents and corporations via our smart hub."}
                      </p>
                    </div>
                    <Button variant="outline" className="w-full h-14 rounded-2xl border-primary/20 hover:bg-primary hover:text-white font-black uppercase tracking-[0.2em] text-[10px] shadow-sm">
                      {dir === "rtl" ? "دخول المختبر" : "Enter Neural Lab"}
                    </Button>
                  </CardContent>
                  <div className="absolute top-0 right-0 h-40 w-40 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
                </Card>

                <Card className="border-none shadow-lg neural-glass rounded-[2.5rem]">
                  <CardHeader className="pt-8 px-8 pb-4">
                    <CardTitle className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/60">Neural Resources</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 px-6 pb-10">
                     {[
                       { color: 'bg-primary', label: 'Cultural Audit AI Guide' },
                       { color: 'bg-secondary', label: 'Sponsor Kit Methodology' },
                       { color: 'bg-destructive', label: 'Security Audit Protocols' }
                     ].map((res, i) => (
                       <Button key={i} variant="ghost" className="w-full justify-start text-xs font-bold gap-3 h-12 px-5 rounded-2xl hover:bg-primary/5 group border border-transparent hover:border-primary/5">
                          <div className={cn("h-2.5 w-2.5 rounded-full group-hover:scale-125 transition-transform shadow-inner", res.color)} />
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
