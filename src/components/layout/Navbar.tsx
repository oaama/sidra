"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage, languages, Language } from "@/components/providers/LanguageProvider";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useMockAuth } from "@/components/providers/AuthProvider";
import { Button } from "@/components/ui/button";
import { 
  Moon, 
  Sun, 
  Languages, 
  Check, 
  Menu,
  X,
  LayoutDashboard,
  ArrowRight,
  Cpu,
  UserPlus
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export const Navbar = () => {
  const { t, language, setLanguage, dir } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { user } = useMockAuth();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const navLinks = [
    { href: "/about", label: t("nav.about") },
    { href: "/services", label: t("nav.services") },
    { href: "/marketplace", label: t("nav.marketplace") },
    { href: "/freelance", label: t("nav.freelance") },
    { href: "/chatbot", label: t("nav.chatbot"), highlight: true },
    { href: "/contact", label: t("nav.contact") },
  ];

  const isActive = (path: string) => pathname === path;

  if (!mounted) {
    return (
      <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-3xl">
        <div className="container mx-auto flex h-16 md:h-20 items-center justify-between px-4 sm:px-6">
          <div className="font-alexandria text-xl font-bold text-primary">SIDRA</div>
          <div className="h-8 w-8 rounded-lg bg-muted animate-pulse" />
        </div>
      </nav>
    );
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-3xl" dir={dir}>
      <div className="container mx-auto flex h-16 md:h-20 items-center justify-between px-4 sm:px-6">
        
        {/* Logo Section */}
        <div className="flex items-center gap-4 lg:gap-10">
          <Link href="/" className="flex items-center group relative overflow-visible shrink-0">
            <span className="font-alexandria text-[clamp(1rem,3.5vw,2rem)] font-bold tracking-tight text-primary transition-all group-hover:scale-[1.02] leading-none">
              {t("footer.rights")}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-4">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className={cn(
                  "text-[clamp(9px,0.8vw,11px)] font-bold uppercase tracking-[0.05em] transition-all relative py-2 group whitespace-nowrap",
                  isActive(link.href) ? "text-primary" : "text-muted-foreground/60 hover:text-primary",
                  link.highlight && "text-primary bg-primary/5 px-3 py-1.5 rounded-full border border-primary/10 shadow-sm"
                )}
              >
                <span className="flex items-center gap-1.5">
                  {link.highlight && <Cpu size={12} className="animate-pulse shrink-0" />}
                  {link.label}
                </span>
                {!link.highlight && (
                  <span className={cn(
                    "absolute bottom-0 h-[2px] bg-primary transition-all duration-300",
                    isActive(link.href) ? "w-full" : "w-0 group-hover:w-full",
                    dir === "rtl" ? "right-0" : "left-0"
                  )} />
                )}
              </Link>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-1 border-r pr-1.5 rtl:border-r-0 rtl:border-l rtl:pr-0 rtl:pl-1.5 border-primary/10">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 md:h-9 md:w-9 rounded-lg">
                  <Languages className="h-4 w-4 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 rounded-2xl border-primary/10 bg-background/95 backdrop-blur-xl">
                {languages.map((lang) => (
                  <DropdownMenuItem
                    key={lang.key}
                    onClick={() => setLanguage(lang.key as Language)}
                    className="flex items-center justify-between cursor-pointer rounded-xl py-2 px-3"
                  >
                    <span className="flex items-center gap-3 font-bold text-xs">
                      <span className="text-base">{lang.flag}</span>
                      {lang.name}
                    </span>
                    {language === lang.key && <Check className="h-3 w-3 text-primary" />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" size="icon" onClick={toggleTheme} className="h-8 w-8 md:h-9 md:w-9 rounded-lg">
              {theme === "light" ? <Moon className="h-4 w-4 text-muted-foreground" /> : <Sun className="h-4 w-4 text-muted-foreground" />}
            </Button>
          </div>
          
          <div className="hidden sm:flex items-center gap-2">
            {!user ? (
              <>
                <Link href="/login">
                  <Button variant="ghost" size="sm" className="h-9 rounded-lg px-3 font-black uppercase tracking-widest text-[clamp(9px,0.8vw,10px)] hover:text-primary hover:bg-primary/5 transition-colors">
                    {t("nav.login")}
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm" className="h-9 rounded-lg px-4 font-black uppercase tracking-widest text-[clamp(9px,0.8vw,10px)] bg-primary shadow-lg hover:scale-105 transition-all flex items-center gap-2">
                    <UserPlus size={14} />
                    {t("nav.register")}
                  </Button>
                </Link>
              </>
            ) : (
              <Link href="/dashboard">
                <Button size="sm" variant="outline" className="h-9 rounded-lg px-4 font-black uppercase tracking-widest text-[clamp(9px,0.8vw,10px)] border-primary/20 gap-2 shadow-sm hover:bg-primary hover:text-white transition-all">
                  <LayoutDashboard size={14} className="text-primary group-hover:text-white" />
                  {t("nav.dashboard")}
                </Button>
              </Link>
            )}
          </div>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden h-9 w-9 rounded-lg border border-primary/5">
                <Menu className="h-5 w-5 text-primary" />
              </Button>
            </SheetTrigger>
            <SheetContent side={dir === "rtl" ? "right" : "left"} className="w-[85%] p-0 border-none shadow-3xl">
              <div className="flex flex-col h-full bg-background/98 backdrop-blur-2xl">
                <SheetHeader className="p-6 border-b bg-primary/5 text-left rtl:text-right">
                  <div className="flex items-center justify-between">
                    <SheetTitle className="font-alexandria text-2xl font-bold text-primary">
                      {t("footer.rights")}
                    </SheetTitle>
                    <SheetClose asChild>
                      <Button variant="ghost" size="icon" className="h-9 w-9 rounded-lg">
                        <X className="h-5 w-5 text-primary" />
                      </Button>
                    </SheetClose>
                  </div>
                </SheetHeader>
                
                <div className="flex flex-col p-6 gap-2 overflow-y-auto">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/40 mb-2">Neural Navigation</span>
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "text-[clamp(11px,3vw,13px)] font-black uppercase tracking-[0.2em] py-4 border-b border-primary/5 flex items-center justify-between group",
                        isActive(link.href) ? "text-primary" : "text-foreground hover:text-primary"
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="flex items-center gap-3">
                        {link.highlight && <Cpu size={14} className="text-primary animate-pulse" />}
                        {link.label}
                      </span>
                      <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-all rtl:rotate-180" />
                    </Link>
                  ))}
                </div>

                <div className="mt-auto p-6 border-t bg-primary/5 space-y-3">
                  {!user ? (
                    <>
                      <Link href="/login" onClick={() => setIsOpen(false)} className="block">
                        <Button variant="outline" className="w-full h-12 rounded-xl font-black uppercase tracking-widest text-[10px] border-primary/20">
                          {t("nav.login")}
                        </Button>
                      </Link>
                      <Link href="/register" onClick={() => setIsOpen(false)} className="block">
                        <Button className="w-full h-12 rounded-xl font-black uppercase tracking-widest text-[10px] bg-primary shadow-2xl">
                          {t("nav.register")}
                        </Button>
                      </Link>
                    </>
                  ) : (
                    <Link href="/dashboard" onClick={() => setIsOpen(false)}>
                      <Button variant="outline" className="w-full h-12 rounded-xl font-black uppercase tracking-widest text-[10px] border-primary/20">
                        {t("nav.dashboard")}
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};
