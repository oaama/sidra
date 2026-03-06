
"use client";

import React from "react";
import Link from "next/link";
import { Bell, User as UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { User } from "@/lib/types";

export const DashboardHeader = ({ title, user }: { title: string, user: User | null }) => {
  return (
    <header className="h-16 border-b bg-background/80 backdrop-blur-md sticky top-0 z-10 flex items-center justify-between px-4 md:px-8">
      <div className="flex items-center gap-4">
        <SidebarTrigger className="lg:hidden" />
        <h2 className="text-xl font-headline font-semibold hidden sm:block">{title}</h2>
      </div>
      
      <div className="flex items-center gap-3 md:gap-6">
        <Link href="/notifications">
          <Button variant="ghost" size="icon" className="text-muted-foreground relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2.5 right-2.5 h-2 w-2 bg-destructive rounded-full border-2 border-background" />
          </Button>
        </Link>
        
        <Link href="/profile" className="flex items-center gap-3 border-l rtl:border-r rtl:border-l-0 pl-3 md:pl-6 rtl:pr-3 rtl:md:pr-6">
          <div className="text-right hidden md:block">
            <p className="text-sm font-bold leading-none">{user?.name || user?.email}</p>
            <p className="text-[10px] uppercase tracking-wider text-primary font-bold mt-1">{user?.role}</p>
          </div>
          <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-sm">
            <UserIcon className="h-5 w-5" />
          </div>
        </Link>
      </div>
    </header>
  );
};
