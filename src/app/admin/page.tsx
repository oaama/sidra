
"use client";

import React, { useEffect } from "react";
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
  UserX
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function AdminPage() {
  const { user, loading } = useMockAuth();
  const { dir } = useLanguage();
  const router = useRouter();

  useEffect(() => {
    if (!loading && (!user || user.role !== GlobalRole.ADMIN)) {
      router.push("/dashboard");
    }
  }, [user, loading, router]);

  if (loading || !user || user.role !== GlobalRole.ADMIN) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-primary font-headline text-xl">Authenticating Admin...</div>
      </div>
    );
  }

  const stats = [
    { label: "Total Users", value: "1,248", icon: Users, color: "text-blue-500", bg: "bg-blue-50" },
    { label: "Marketplace Sales", value: "$42,500", icon: ShoppingBag, color: "text-green-500", bg: "bg-green-50" },
    { label: "Active Jobs", value: "86", icon: Briefcase, color: "text-purple-500", bg: "bg-purple-50" },
    { label: "Course Enrollees", value: "312", icon: GraduationCap, color: "text-orange-500", bg: "bg-orange-50" },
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
          <DashboardHeader title="Admin Command Center" user={user} />
          
          <main className="p-4 md:p-8 space-y-6 md:space-y-8 max-w-7xl mx-auto w-full">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="space-y-1">
                <h1 className="text-3xl md:text-4xl font-headline font-bold text-primary flex items-center gap-3">
                  <ShieldAlert className="h-7 w-7 md:h-8 md:w-8" />
                  System Overview
                </h1>
                <p className="text-sm md:text-base text-muted-foreground">Manage the entire SIDRA ecosystem from one central hub.</p>
              </div>
              <div className="flex flex-wrap gap-2 w-full md:w-auto">
                <Button variant="outline" size="sm" className="gap-2 flex-1 md:flex-none">
                  <Activity size={14} />
                  Status
                </Button>
                <Button size="sm" className="bg-primary flex-1 md:flex-none">Report</Button>
              </div>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {stats.map((s, i) => (
                <Card key={i} className="shadow-sm border-primary/5 transition-transform hover:scale-[1.02]">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4">
                      <div className={`h-12 w-12 rounded-xl ${s.bg} flex items-center justify-center ${s.color} shrink-0`}>
                        <s.icon size={24} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-muted-foreground truncate">{s.label}</p>
                        <p className="text-xl md:text-2xl font-bold truncate">{s.value}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* User Management Table */}
            <Card className="border-none shadow-sm overflow-hidden">
              <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <CardTitle className="text-xl">User Management</CardTitle>
                <div className="relative w-full sm:max-w-xs">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search users..." className="pl-10 h-9" />
                </div>
              </CardHeader>
              <CardContent className="p-0 sm:p-6 sm:pt-0">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="min-w-[150px]">User</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {recentUsers.map((u) => (
                        <TableRow key={u.id}>
                          <TableCell>
                            <div className="flex flex-col min-w-0">
                              <span className="font-medium truncate">{u.name}</span>
                              <span className="text-[10px] text-muted-foreground truncate">{u.email}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-[9px] font-bold uppercase tracking-wider py-0 px-1.5">
                              {u.role}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <div className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                                u.status === 'Active' ? 'bg-green-500' : 
                                u.status === 'Pending' ? 'bg-yellow-500' : 'bg-red-500'
                              }`} />
                              <span className="text-xs">{u.status}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-1">
                              <Button variant="ghost" size="icon" className="h-7 w-7 text-green-600 hover:text-green-700 hover:bg-green-50">
                                <UserCheck size={14} />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-7 w-7 text-red-600 hover:text-red-700 hover:bg-red-50">
                                <UserX size={14} />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-7 w-7">
                                <MoreVertical size={14} />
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
              <Card className="border-primary/10 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg">Recent Content Audit</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 px-4 sm:px-6 pb-6">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border/50 gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="h-8 w-8 rounded bg-primary/10 flex items-center justify-center text-primary shrink-0">
                          <Activity size={14} />
                        </div>
                        <div className="text-sm min-w-0">
                          <p className="font-medium truncate">New Job Post: "AI Specialist"</p>
                          <p className="text-[10px] text-muted-foreground">Pending manual review</p>
                        </div>
                      </div>
                      <Button variant="link" size="sm" className="text-primary text-xs shrink-0 p-0 h-auto">Review</Button>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="bg-primary text-primary-foreground shadow-lg border-none overflow-hidden relative">
                <CardContent className="pt-8 space-y-4 relative z-10 px-6 pb-8">
                  <h3 className="text-xl md:text-2xl font-headline font-bold">System Maintenance</h3>
                  <p className="text-primary-foreground/80 text-sm leading-relaxed max-w-md">
                    Next scheduled maintenance is in 4 days. Remember to backup all mocked localStorage data before deployment tests.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button size="sm" className="bg-white text-primary hover:bg-white/90">Run Backup</Button>
                    <Button size="sm" variant="outline" className="border-white/20 text-white hover:bg-white/10">Logs</Button>
                  </div>
                </CardContent>
                <div className="absolute top-0 right-0 h-32 w-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              </Card>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
