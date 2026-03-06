
"use client";

import React, { useEffect } from "react";
import { GlobalRole } from "@/lib/types";
import { AIContentTool } from "@/components/dashboard/AIContentTool";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  SidebarProvider, 
  Sidebar, 
  SidebarContent, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuItem, 
  SidebarMenuButton,
  SidebarTrigger,
  SidebarInset
} from "@/components/ui/sidebar";
import { 
  LayoutDashboard, 
  CheckSquare, 
  Wallet, 
  User as UserIcon,
  ShoppingBag,
  GraduationCap,
  Users,
  LogOut,
  Bell,
  Briefcase
} from "lucide-react";
import { useMockAuth } from "@/components/providers/AuthProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function DashboardPage() {
  const { user, logout, updateUserRole, loading } = useMockAuth();
  const { dir, t } = useLanguage();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  const handleRoleChange = (newRole: GlobalRole) => {
    updateUserRole(newRole);
  };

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
        <Sidebar side={dir === "rtl" ? "right" : "left"} className="border-border">
          <SidebarHeader className="p-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="h-8 w-8 bg-primary rounded-lg flex items-center justify-center text-white">
                <LayoutDashboard size={18} />
              </div>
              <span className="font-headline text-xl font-bold text-primary tracking-tight">SIDRA HUB</span>
            </Link>
          </SidebarHeader>
          <SidebarContent className="px-2">
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive className="py-6">
                  <LayoutDashboard className="h-5 w-5" />
                  <span className="font-medium">{t("nav.dashboard")}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link href="/freelance">
                  <SidebarMenuButton className="py-6">
                    <Briefcase className="h-5 w-5" />
                    <span className="font-medium">{t("nav.freelance")}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link href="/academy">
                  <SidebarMenuButton className="py-6">
                    <GraduationCap className="h-5 w-5" />
                    <span className="font-medium">{t("nav.academy")}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link href="/marketplace">
                  <SidebarMenuButton className="py-6">
                    <ShoppingBag className="h-5 w-5" />
                    <span className="font-medium">{t("nav.marketplace")}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <Link href="/profile">
                  <SidebarMenuButton className="py-6">
                    <UserIcon className="h-5 w-5" />
                    <span className="font-medium">{t("nav.profile")}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <div className="mt-auto p-4 border-t border-border">
            <Button 
              variant="ghost" 
              className="w-full justify-start text-destructive hover:bg-destructive/10 hover:text-destructive" 
              onClick={logout}
            >
              <LogOut className="h-5 w-5 mr-2 rtl:ml-2 rtl:mr-0" />
              <span>Logout</span>
            </Button>
          </div>
        </Sidebar>

        <SidebarInset className="flex flex-col min-w-0">
          <header className="h-16 border-b bg-background/80 backdrop-blur-md sticky top-0 z-10 flex items-center justify-between px-4 md:px-8">
            <div className="flex items-center gap-4">
              <SidebarTrigger className="lg:hidden" />
              <h2 className="text-xl font-headline font-semibold hidden sm:block">Dashboard</h2>
            </div>
            
            <div className="flex items-center gap-3 md:gap-6">
              <Button variant="ghost" size="icon" className="text-muted-foreground relative">
                <Bell className="h-5 w-5" />
                <span className="absolute top-2.5 right-2.5 h-2 w-2 bg-destructive rounded-full border-2 border-background" />
              </Button>
              
              <Link href="/profile" className="flex items-center gap-3 border-l rtl:border-r rtl:border-l-0 pl-3 md:pl-6 rtl:pr-3 rtl:md:pr-6">
                <div className="text-right hidden md:block">
                  <p className="text-sm font-bold leading-none">{user.name || user.email}</p>
                  <p className="text-[10px] uppercase tracking-wider text-primary font-bold mt-1">{currentRole}</p>
                </div>
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-sm">
                  <UserIcon className="h-5 w-5" />
                </div>
              </Link>
            </div>
          </header>

          <main className="p-4 md:p-8 space-y-6 md:space-y-8 max-w-7xl mx-auto w-full overflow-x-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              <Card className="bg-primary border-none shadow-lg">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-primary-foreground/80">Completed Tasks</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-baseline gap-2">
                    <p className="text-3xl font-bold text-primary-foreground">12</p>
                    <span className="text-xs text-primary-foreground/60">+2 this week</span>
                  </div>
                </CardContent>
              </Card>
              <Card className="shadow-md border-primary/10">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Wallet Balance</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-foreground">$1,250.00</p>
                </CardContent>
              </Card>
              <Card className="shadow-md border-primary/10 sm:col-span-2 lg:col-span-1">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">Active Projects</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-foreground">4</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start">
              <div className="lg:col-span-8 space-y-6 md:space-y-8">
                <AIContentTool userRole={currentRole} />
                
                <Card className="border-none shadow-sm bg-muted/30">
                  <CardHeader>
                    <CardTitle className="text-lg">Recent Activity</CardTitle>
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
                <Card className="shadow-md border-primary/10">
                  <CardHeader>
                    <CardTitle className="text-lg">Role Management</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
                      Switching roles allows you to see different tools and content specialized for that profession.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {Object.values(GlobalRole).map(role => (
                        <button
                          key={role}
                          onClick={() => handleRoleChange(role)}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider transition-all border shadow-sm ${
                            currentRole === role 
                              ? 'bg-primary text-white border-primary shadow-primary/20' 
                              : 'bg-background hover:bg-muted text-muted-foreground border-border'
                          }`}
                        >
                          {role}
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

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
