
"use client";

import React, { useEffect, useState } from "react";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { useMockAuth } from "@/components/providers/AuthProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GlobalRole } from "@/lib/types";
import { 
  Users, 
  ShoppingBag, 
  Briefcase, 
  GraduationCap, 
  Activity, 
  ShieldAlert,
  Search,
  MoreVertical,
  UserCheck,
  UserX,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function AdminPage() {
  const { user, loading } = useMockAuth();
  const { dir } = useLanguage();
  const router = useRouter();
  const [counts, setCounts] = useState({ users: 1248, tasks: 0, jobs: 0 });

  useEffect(() => {
    if (!loading && (!user || user.role !== GlobalRole.ADMIN)) {
      router.push("/dashboard");
    }
  }, [user, loading, router]);

  useEffect(() => {
    // Aggregating real mock data for admin
    const savedTasks = JSON.parse(localStorage.getItem("sidra-tasks") || "[]");
    const savedJobs = JSON.parse(localStorage.getItem("sidra-jobs") || "[]");
    setCounts(prev => ({
      ...prev,
      tasks: savedTasks.length,
      jobs: savedJobs.length
    }));
  }, []);

  if (loading || !user || user.role !== GlobalRole.ADMIN) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-primary font-headline text-xl">Authenticating Central Intelligence...</div>
      </div>
    );
  }

  const stats = [
    { label: "Total Consciousnesses", value: counts.users.toLocaleString(), icon: Users, color: "text-blue-500", bg: "bg-blue-50" },
    { label: "Marketplace Synthesis", value: "$42,500", icon: ShoppingBag, color: "text-green-500", bg: "bg-green-50" },
    { label: "Active Neural Nodes", value: counts.jobs.toString(), icon: Briefcase, color: "text-purple-500", bg: "bg-purple-50" },
    { label: "Neural Campaigns", value: counts.tasks.toString(), icon: Zap, color: "text-orange-500", bg: "bg-orange-50" },
  ];

  const recentUsers = [
    { id: "1", name: "Ahmed Salem", email: "ahmed@example.com", role: "FREELANCER", status: "Active" },
    { id: "2", name: "Sarah Connor", email: "sarah@example.com", role: "STUDENT", status: "Active" },
    { id: "3", name: "John Wick", email: "john@example.com", role: "SHOP_OWNER", status: "Pending" },
    { id: "4", name: "Elena Gilbert", email: "elena@example.com", role: "COMPANY_ADMIN", status: "Suspended" },
  ];

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-muted/20 text-foreground" dir={dir}>
        <DashboardSidebar />
        <SidebarInset className="flex flex-col min-w-0">
          <DashboardHeader title="Central Command Board" user={user} />
          
          <main className="p-4 md:p-8 space-y-6 md:space-y-8 max-w-7xl mx-auto w-full">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="space-y-1">
                <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary flex items-center gap-3">
                  <ShieldAlert className="h-7 w-7 md:h-8 md:w-8" />
                  Global Intelligence
                </h1>
                <p className="text-sm md:text-base text-muted-foreground">Overseeing the growth of the SIDRA Silicon Ethos.</p>
              </div>
              <div className="flex flex-wrap gap-2 w-full md:w-auto">
                <Button variant="outline" size="sm" className="gap-2 flex-1 md:flex-none">
                  <Activity size={14} />
                  Mainframe Health
                </Button>
                <Button size="sm" className="bg-primary flex-1 md:flex-none shadow-lg">Generate Report</Button>
              </div>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {stats.map((s, i) => (
                <Card key={i} className="shadow-sm border-primary/5 transition-all hover:shadow-md hover:scale-[1.02] bg-background/80 backdrop-blur-sm">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4">
                      <div className={`h-12 w-12 rounded-2xl ${s.bg} flex items-center justify-center ${s.color} shrink-0 shadow-inner`}>
                        <s.icon size={24} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest truncate">{s.label}</p>
                        <p className="text-xl md:text-2xl font-bold truncate">{s.value}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* User Management Table */}
            <Card className="border-none shadow-sm overflow-hidden bg-background/80 backdrop-blur-sm">
              <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b">
                <CardTitle className="text-xl font-headline">Consciousness Management</CardTitle>
                <div className="relative w-full sm:max-w-xs">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search identity..." className="pl-10 h-9 bg-muted/20 border-none" />
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader className="bg-muted/30">
                      <TableRow>
                        <TableHead className="min-w-[150px]">Entity</TableHead>
                        <TableHead>Neural Role</TableHead>
                        <TableHead>Link Status</TableHead>
                        <TableHead className="text-right">Overrides</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {recentUsers.map((u) => (
                        <TableRow key={u.id} className="hover:bg-primary/5">
                          <TableCell>
                            <div className="flex flex-col min-w-0">
                              <span className="font-bold truncate text-sm">{u.name}</span>
                              <span className="text-[10px] text-muted-foreground truncate uppercase font-medium">{u.email}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-[9px] font-bold uppercase tracking-widest py-0 px-2 border-primary/20 bg-primary/5 text-primary">
                              {u.role}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <div className={`h-2 w-2 rounded-full shrink-0 ${
                                u.status === 'Active' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 
                                u.status === 'Pending' ? 'bg-yellow-500' : 'bg-red-500'
                              }`} />
                              <span className="text-[11px] font-bold uppercase tracking-tighter">{u.status}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-1">
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-green-600 hover:text-green-700 hover:bg-green-50">
                                <UserCheck size={16} />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50">
                                <UserX size={16} />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-8 w-8">
                                <MoreVertical size={16} />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions / System Health */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
              <Card className="border-primary/10 shadow-sm bg-background/50 backdrop-blur-sm">
                <CardHeader className="border-b">
                  <CardTitle className="text-lg font-headline">Recent Pulse Audit</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 p-6">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-muted/10 border border-border/50 gap-3 group hover:bg-muted/20 transition-all">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:scale-110 transition-transform">
                          <Activity size={18} />
                        </div>
                        <div className="text-sm min-w-0">
                          <p className="font-bold truncate">Neural Node: "Market Synthesis"</p>
                          <p className="text-[10px] text-muted-foreground font-medium uppercase">Awaiting Human Validation</p>
                        </div>
                      </div>
                      <Button variant="link" size="sm" className="text-primary text-[11px] font-bold uppercase shrink-0 p-0 h-auto hover:no-underline">Validate</Button>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-primary text-primary-foreground shadow-2xl border-none overflow-hidden relative">
                <CardContent className="pt-8 space-y-4 relative z-10 px-8 pb-10">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/20 rounded-lg">
                      <Activity size={20} className="text-white" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-headline font-bold">System Maintenance</h3>
                  </div>
                  <p className="text-primary-foreground/80 text-sm leading-relaxed max-w-md font-medium">
                    Next global synchronization is in 4 days. All neural buffers will be flushed to persistent storage. Ensure all mock environments are stable.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <Button size="sm" className="bg-white text-primary hover:bg-secondary font-bold uppercase tracking-widest text-[10px] px-6">Force Sync</Button>
                    <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10 font-bold uppercase tracking-widest text-[10px] px-6">Logs</Button>
                  </div>
                </CardContent>
                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 h-40 w-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
                <div className="absolute bottom-0 left-0 h-20 w-20 bg-secondary/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-xl" />
              </Card>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
