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
  TreeDeciduous, 
  Check, 
  LayoutDashboard, 
  User as UserIcon,
  Menu,
  X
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
    { href: "/services", label: t("nav.services") },
    { href: "/marketplace", label: t("nav.marketplace") },
    { href: "/academy", label: t("nav.academy") },
    { href: "/freelance", label: t("nav.freelance") },
    { href: "/philosophy", label: t("nav.philosophy") },
  ];

  const isActive = (path: string) => pathname === path;

  // Render a simplified or placeholder version until mounted to avoid hydration mismatch
  if (!mounted) {
    return (
      <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl h-20">
        <div className="container mx-auto flex h-full items-center justify-between px-6">
          <div className="flex items-center gap-3">
             <div className="p-2 bg-primary/10 rounded-xl">
               <TreeDeciduous className="h-7 w-7 text-primary" />
             </div>
             <span className="font-headline text-2xl font-bold tracking-tighter text-primary">SIDRA</span>
          </div>
          <div className="h-8 w-32 bg-muted animate-pulse rounded-md" />
        </div>
      </nav>
    );
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-xl transition-all duration-300">
      <div className="container mx-auto flex h-20 items-center justify-between px-6">
        
        {/* Logo & Mobile Menu */}
        <div className="flex items-center gap-4">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden hover:bg-primary/5">
                <Menu className="h-6 w-6 text-primary" />
              </Button>
            </SheetTrigger>
            <SheetContent side={dir === "rtl" ? "right" : "left"} className="w-[320px] p-0 flex flex-col bg-background">
              <SheetHeader className="p-8 border-b bg-primary/5">
                <SheetTitle className="flex items-center gap-3 text-primary font-headline text-2xl font-bold">
                  <TreeDeciduous className="h-8 w-8" />
                  SIDRA
                </SheetTitle>
              </SheetHeader>
              <div className="flex-1 overflow-y-auto p-8 flex flex-col gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "text-xl font-bold transition-all flex items-center gap-4 group",
                      isActive(link.href) ? "text-primary" : "text-muted-foreground hover:text-primary"
                    )}
                    onClick={() => setIsOpen(false)}
                  >
                    <div className={cn(
                      "h-2 w-2 rounded-full transition-all",
                      isActive(link.href) ? "bg-primary scale-125 shadow-[0_0_8px_hsl(var(--primary))]" : "bg-transparent group-hover:bg-primary/30"
                    )} />
                    {link.label}
                  </Link>
                ))}
                
                <div className="mt-auto pt-8 border-t flex flex-col gap-4">
                  {!user ? (
                    <>
                      <Link href="/login" onClick={() => setIsOpen(false)}>
                        <Button variant="outline" className="w-full py-6 font-bold uppercase tracking-widest text-[11px] rounded-2xl">
                          {t("nav.login")}
                        </Button>
                      </Link>
                      <Link href="/register" onClick={() => setIsOpen(false)}>
                        <Button className="w-full bg-primary py-6 font-bold uppercase tracking-widest text-[11px] rounded-2xl shadow-lg shadow-primary/20">
                          {t("nav.register")}
                        </Button>
                      </Link>
                    </>
                  ) : (
                    <Link href="/dashboard" onClick={() => setIsOpen(false)}>
                      <Button className="w-full bg-primary py-6 font-bold uppercase tracking-widest text-[11px] rounded-2xl flex gap-3">
                        <LayoutDashboard size={18} />
                        {t("nav.dashboard")}
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>

          <Link href="/" className="flex items-center gap-3 group">
            <div className="p-2 bg-primary/10 rounded-xl group-hover:bg-primary group-hover:text-white transition-all duration-500">
              <TreeDeciduous className="h-7 w-7 transition-transform group-hover:scale-110" />
            </div>
            <span className="font-headline text-2xl font-bold tracking-tighter text-primary">SIDRA</span>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href} 
              className={cn(
                "text-[13px] font-bold uppercase tracking-[0.1em] transition-all relative py-2 group",
                isActive(link.href) ? "text-primary" : "text-muted-foreground hover:text-primary"
              )}
            >
              {link.label}
              <span className={cn(
                "absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300",
                isActive(link.href) ? "w-full" : "w-0 group-hover:w-full"
              )} />
            </Link>
          ))}
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 md:gap-4">
          {/* Language Selector */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary/5">
                <Languages className="h-5 w-5 text-primary" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 p-2 bg-background/95 backdrop-blur-xl border-primary/10 shadow-2xl rounded-2xl">
              {languages.map((lang) => (
                <DropdownMenuItem
                  key={lang.key}
                  onClick={() => setLanguage(lang.key as Language)}
                  className="flex items-center justify-between cursor-pointer rounded-xl py-3 px-4 hover:bg-primary/5 transition-colors"
                >
                  <span className="flex items-center gap-3 font-medium">
                    <span className="text-xl shadow-sm">{lang.flag}</span>
                    {lang.name}
                  </span>
                  {language === lang.key && <Check className="h-4 w-4 text-primary animate-reveal" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {/* Theme Toggle */}
          <Button variant="ghost" size="icon" onClick={toggleTheme} className="rounded-full hover:bg-primary/5">
            {theme === "light" ? <Moon className="h-5 w-5 text-primary" /> : <Sun className="h-5 w-5 text-primary" />}
          </Button>
          
          <div className="h-8 w-px bg-primary/10 mx-2 hidden sm:block" />
          
          {user ? (
            <div className="flex items-center gap-3">
              <Link href="/dashboard" className="hidden md:block">
                <Button variant="ghost" className="gap-2 font-bold uppercase tracking-widest text-[10px] hover:bg-primary/5 text-primary hover:text-primary">
                  <LayoutDashboard className="h-4 w-4" />
                  {t("nav.dashboard")}
                </Button>
              </Link>
              <Link href="/profile">
                <div className="h-10 w-10 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all duration-500 shadow-sm cursor-pointer overflow-hidden relative group">
                  <UserIcon className="h-5 w-5 transition-transform group-hover:scale-110" />
                  <div className="absolute inset-0 bg-primary/20 animate-pulse opacity-0 group-hover:opacity-100" />
                </div>
              </Link>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-4">
              <Link href="/login">
                <Button variant="ghost" className="font-bold uppercase tracking-widest text-[11px] hover:text-primary transition-colors">
                  {t("nav.login")}
                </Button>
              </Link>
              <Link href="/register">
                <Button className="bg-primary hover:bg-secondary hover:text-primary-foreground shadow-lg shadow-primary/20 font-bold uppercase tracking-widest text-[11px] rounded-2xl px-8 h-12 transition-all hover:scale-[1.05] active:scale-95">
                  {t("nav.register")}
                </Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};