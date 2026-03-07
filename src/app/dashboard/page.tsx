
"use client";

import React, { useEffect, useState } from "react";
import { GlobalRole } from "@/lib/types";
import { AIContentTool } from "@/components/dashboard/AIContentTool";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { 
  LayoutDashboard, 
  CheckSquare, 
  Wallet, 
  GraduationCap, 
  Users,
  Bell,
  Briefcase,
  Zap
} from "lucide-react";
import { useMockAuth } from "@/components/providers/AuthProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Progress } from "@/components/ui/progress";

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
      
      setStats(prev => ({
        ...prev,
        completedTasks: completedCount,
        totalTasks: savedTasks.length,
        activeProjects: savedJobs.length
      }));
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
      <div className="flex min-h-screen w-full bg-muted/20 text-foreground" dir={dir}>
        <DashboardSidebar />
        <SidebarInset className="flex flex-col min-w-0">
          <DashboardHeader title={t("dashboard.summary")} user={user} />

          <main className="p-4 md:p-8 space-y-6 md:space-y-8 max-w-7xl mx-auto w-full overflow-x-hidden">
            {/* Real Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              <Card className="bg-primary border-none shadow-lg relative overflow-hidden group">
                <CardHeader className="pb-2 relative z-10">
                  <CardTitle className="text-sm font-medium text-primary-foreground/80 flex items-center gap-2">
                    <Zap size={14} className="animate-pulse" />
                    {t("dashboard.stats.tasks")}
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative z-10">
                  <div className="flex items-baseline gap-2">
                    <p className="text-3xl font-bold text-primary-foreground">{stats.completedTasks}/{stats.totalTasks}</p>
                    <span className="text-xs text-primary-foreground/60 uppercase tracking-tighter">Synchronized</span>
                  </div>
                  <Progress value={taskProgress} className="h-1 mt-4 bg-white/20" />
                </CardContent>
                <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform">
                  <CheckSquare size={120} />
                </div>
              </Card>

              <Card className="shadow-md border-primary/10 bg-background/50 backdrop-blur-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{t("dashboard.stats.wallet")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline gap-2">
                    <p className="text-3xl font-bold text-foreground">${stats.computeCredits.toLocaleString()}</p>
                    <span className="text-[10px] text-primary font-bold uppercase">Ready</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-md border-primary/10 sm:col-span-2 lg:col-span-1 bg-background/50 backdrop-blur-sm">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{t("dashboard.stats.projects")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-foreground">{stats.activeProjects}</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start">
              <div className="lg:col-span-8 space-y-6 md:space-y-8">
                <AIContentTool userRole={currentRole} />
                
                <Card className="border-none shadow-sm bg-muted/30">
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
                          No recent neural activity detected.
                        </div>
                      ) : (
                        [1, 2, 3].map(i => (
                          <div key={i} className="flex gap-4 items-center p-3 rounded-xl bg-background border border-border/50 shadow-sm transition-all hover:shadow-md hover:translate-x-1 rtl:hover:-translate-x-1">
                            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                              {i === 2 ? <GraduationCap className="h-5 w-5 text-primary" /> : <Zap className="h-5 w-5 text-primary" />}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-medium truncate">
                                {i === 1 ? 'System: Neural Link established for "Campaign A"' : i === 2 ? 'Academy: Module "Ethics" unlocked.' : 'Market: New asset available in Asset Store.'}
                              </p>
                              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter mt-0.5">{i * 15} minutes ago</p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="lg:col-span-4 space-y-6">
                <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-none shadow-sm overflow-hidden relative">
                  <CardContent className="pt-6 text-center space-y-3 relative z-10">
                    <div className="mx-auto h-12 w-12 rounded-xl bg-primary flex items-center justify-center text-white shadow-lg">
                      <Users className="h-6 w-6" />
                    </div>
                    <h3 className="font-headline font-bold text-primary">Neural Network</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Connect your consciousness with other {currentRole.toLowerCase()}s in the SIDRA ecosystem.
                    </p>
                    <Button variant="outline" size="sm" className="w-full bg-background/50 border-primary/20 hover:bg-primary hover:text-white">
                      Scan Network
                    </Button>
                  </CardContent>
                  <div className="absolute top-0 right-0 h-24 w-24 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                </Card>
                
                <Card className="border-primary/5 shadow-sm">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Network Status</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                        Mainframe
                      </span>
                      <span className="text-green-500 font-bold uppercase tracking-tighter">Optimal</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                        AI Engines
                      </span>
                      <span className="text-green-500 font-bold uppercase tracking-tighter">Active</span>
                    </div>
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
