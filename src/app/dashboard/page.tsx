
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
  Briefcase
} from "lucide-react";
import { useMockAuth } from "@/components/providers/AuthProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function DashboardPage() {
  const { user, loading } = useMockAuth();
  const { dir, t } = useLanguage();
  const router = useRouter();
  const [stats, setStats] = useState({ completedTasks: 0, activeProjects: 0 });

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
        activeProjects: savedJobs.length
      });
    }
  }, [user]);

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-primary font-headline text-xl">Loading...</div>
      </div>
    );
  }

  const currentRole = user.role || GlobalRole.FREELANCER;

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-muted/20 text-foreground" dir={dir}>
        <DashboardSidebar />
        <SidebarInset className="flex flex-col min-w-0">
          <DashboardHeader title={t("nav.dashboard")} user={user} />

          <main className="p-4 md:p-8 space-y-6 md:space-y-8 max-w-7xl mx-auto w-full overflow-x-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              <Card className="bg-primary border-none shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-primary-foreground/80">{t("dashboard.stats.tasks")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline gap-2">
                    <p className="text-3xl font-bold text-primary-foreground">{stats.completedTasks}</p>
                    <span className="text-xs text-primary-foreground/60">+2 this week</span>
                  </div>
                </CardContent>
              </Card>
              <Card className="shadow-md border-primary/10">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{t("dashboard.stats.wallet")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-foreground">$1,250.00</p>
                </CardContent>
              </Card>
              <Card className="shadow-md border-primary/10 sm:col-span-2 lg:col-span-1">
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
                    <CardTitle className="text-lg">{t("dashboard.activity")}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="flex gap-4 items-center p-3 rounded-lg bg-background border border-border/50 shadow-sm transition-transform hover:translate-x-1 rtl:hover:-translate-x-1">
                          <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                            {i === 2 ? <GraduationCap className="h-5 w-5 text-primary" /> : <CheckSquare className="h-5 w-5 text-primary" />}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium truncate">
                              {i === 1 ? 'Task "Design Revamp" completed.' : i === 2 ? 'Enrolled in "Ethics in Digital Governance".' : 'New offer received on Marketplace.'}
                            </p>
                            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter mt-0.5">{i} hour{i > 1 ? 's' : ''} ago</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="lg:col-span-4 space-y-6">
                <Card className="bg-gradient-to-br from-primary/5 to-secondary/5 border-dashed border-primary/20">
                  <CardContent className="pt-6 text-center space-y-3">
                    <div className="mx-auto h-12 w-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary-foreground">
                      <Users className="h-6 w-6" />
                    </div>
                    <h3 className="font-headline font-bold">Join the Community</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Connect with other {currentRole.toLowerCase()}s in our global network.
                    </p>
                    <Button variant="outline" size="sm" className="w-full">Explore Groups</Button>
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
