
"use client";

import React, { useMemo } from "react";
import { GlobalRole } from "@/lib/types";
import { AIContentTool } from "@/components/dashboard/AIContentTool";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SidebarProvider, Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { 
  LayoutDashboard, 
  CheckSquare, 
  Wallet, 
  User as UserIcon,
  ShoppingBag,
  Users,
  LogOut
} from "lucide-react";
import { useAuth, useDoc, useFirestore, useUser } from "@/firebase";
import { doc, updateDoc } from "firebase/firestore";
import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const router = useRouter();
  const { auth } = useAuth();
  const { user } = useUser();
  const { firestore } = useFirestore();
  
  // Fetch user profile from Firestore
  const userProfileRef = useMemo(() => {
    if (!firestore || !user) return null;
    return doc(firestore, "users", user.uid);
  }, [firestore, user]);

  const { data: profile, loading: profileLoading } = useDoc(userProfileRef);

  const handleRoleChange = (newRole: GlobalRole) => {
    if (userProfileRef) {
      updateDoc(userProfileRef, { role: newRole });
    }
  };

  const handleLogout = async () => {
    if (auth) {
      await signOut(auth);
      router.push("/");
    }
  };

  const currentRole = profile?.role || GlobalRole.FREELANCER;

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-muted/10 text-foreground">
        <Sidebar className="border-r">
          <SidebarHeader className="p-6">
            <span className="font-headline text-2xl font-bold text-primary">SIDRA HUB</span>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton isActive>
                  <LayoutDashboard className="h-5 w-5" />
                  <span>Overview</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <CheckSquare className="h-5 w-5" />
                  <span>Tasks</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Wallet className="h-5 w-5" />
                  <span>Wallet</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <ShoppingBag className="h-5 w-5" />
                  <span>Marketplace</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Users className="h-5 w-5" />
                  <span>Community</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>
          <div className="mt-auto p-4 border-t">
            <Button variant="ghost" className="w-full justify-start text-destructive" onClick={handleLogout}>
              <LogOut className="h-5 w-5 mr-2" />
              Logout
            </Button>
          </div>
        </Sidebar>

        <div className="flex-1 flex flex-col">
          <header className="h-16 border-b bg-background flex items-center justify-between px-8">
            <h2 className="text-xl font-headline font-semibold">Dashboard</h2>
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold">{profile?.name || user?.email}</p>
                <p className="text-xs text-muted-foreground">{currentRole}</p>
              </div>
              <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                <UserIcon className="h-6 w-6" />
              </div>
            </div>
          </header>

          <main className="p-8 space-y-8 max-w-6xl mx-auto w-full">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-primary text-primary-foreground">
                <CardHeader>
                  <CardTitle className="text-lg">Completed Tasks</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">12</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Wallet Balance</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">$1,250.00</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Active Projects</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">4</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-8">
                {!profileLoading && <AIContentTool userRole={currentRole} />}
                <Card>
                  <CardHeader>
                    <CardTitle>Role Management</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {Object.values(GlobalRole).map(role => (
                        <button
                          key={role}
                          onClick={() => handleRoleChange(role)}
                          className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                            currentRole === role ? 'bg-primary text-white' : 'bg-muted hover:bg-muted/80'
                          }`}
                        >
                          {role}
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="flex gap-4 items-start">
                        <div className="h-8 w-8 rounded bg-primary/10 flex items-center justify-center shrink-0">
                          <CheckSquare className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">Task "{i === 1 ? 'Design Revamp' : i === 2 ? 'Audit' : 'Marketing Plan'}" marked as completed.</p>
                          <p className="text-xs text-muted-foreground">2 hours ago</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
