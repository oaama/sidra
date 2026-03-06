
"use client";

import React from "react";
import Link from "next/link";
import { 
  LayoutDashboard, 
  CheckSquare, 
  Briefcase, 
  GraduationCap, 
  ShoppingBag, 
  User as UserIcon,
  Settings,
  LogOut
} from "lucide-react";
import { 
  Sidebar, 
  SidebarContent, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuItem, 
  SidebarMenuButton 
} from "@/components/ui/sidebar";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useMockAuth } from "@/components/providers/AuthProvider";
import { Button } from "@/components/ui/button";

export const DashboardSidebar = () => {
  const { t, dir } = useLanguage();
  const { logout } = useMockAuth();

  const menuItems = [
    { icon: LayoutDashboard, label: t("nav.dashboard"), href: "/dashboard" },
    { icon: CheckSquare, label: t("nav.tasks"), href: "/tasks" },
    { icon: Briefcase, label: t("nav.freelance"), href: "/freelance" },
    { icon: GraduationCap, label: t("nav.academy"), href: "/academy" },
    { icon: ShoppingBag, label: t("nav.marketplace"), href: "/marketplace" },
    { icon: UserIcon, label: t("nav.profile"), href: "/profile" },
    { icon: Settings, label: t("nav.settings"), href: "/settings" },
  ];

  return (
    <Sidebar side={dir === "rtl" ? "right" : "left"} className="border-border bg-background">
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
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} className="w-full">
                <SidebarMenuButton className="py-6">
                  <item.icon className="h-5 w-5" />
                  <span className="font-medium">{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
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
  );
};
