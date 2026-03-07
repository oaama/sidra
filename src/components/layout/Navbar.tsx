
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
  Menu,
  X,
  LayoutDashboard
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
  SheetDescription,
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
    { href: "/about", label: t("nav.about") },
    { href: "/services", label: t("nav.services") },
    { href: "/marketplace", label: t("nav.marketplace") },
    { href: "/freelance", label: t("nav.freelance") },
  ];

  const isActive = (path: string) => pathname === path;

  if (!mounted) return null;

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur-xl" dir={dir}>
      <div className="container mx-auto flex h-20 md:h-24 items-center justify-between px-6">
        
        {/* Logo Section */}
        <div className="flex items-center gap-10">
          <Link href="/" className="flex items-center gap-3 group relative overflow-hidden">
            <div className="p-2 bg-primary/5 rounded-xl border border-primary/10 transition-colors group-hover:bg-primary/10">
              <TreeDeciduous className="h-7 w-7 text-primary animate-growth" />
            </div>
            <span className="font-headline text-2xl md:text-3xl font-bold tracking-tighter text-primary">
              {t("footer.rights")}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className={cn(
                  "text-[11px] font-bold uppercase tracking-[0.2em] transition-all relative py-2 group",
                  isActive(link.href) ? "text-primary" : "text-muted-foreground/60 hover:text-primary"
                )}
              >
                {link.label}
                <span className={cn(
                  "absolute bottom-0 left-0 h-0.5 bg-primary transition-all duration-300",
                  isActive(link.href) ? "w-full" : "w-0 group-hover:w-full",
                  dir === "rtl" ? "right-0 left-auto" : "left-0"
                )} />
              </Link>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 md:gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-10 w-10 md:h-12 md:w-12 rounded-xl hover:bg-primary/5 transition-colors">
                <Languages className="h-5 w-5 md:h-6 md:w-6 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 rounded-[1.5rem] p-2 border-primary/10 shadow-2xl">
              {languages.map((lang) => (
                <DropdownMenuItem
                  key={lang.key}
                  onClick={() => setLanguage(lang.key as Language)}
                  className="flex items-center justify-between cursor-pointer rounded-xl py-3 px-4 hover:bg-primary/5 transition-colors"
                >
                  <span className="flex items-center gap-3 font-bold text-sm">
                    <span className="text-xl">{lang.flag}</span>
                    {lang.name}
                  </span>
                  {language === lang.key && <Check className="h-4 w-4 text-primary" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button 
            variant="ghost" 
            size="icon" 
            onClick={toggleTheme} 
            className="h-10 w-10 md:h-12 md:w-12 rounded-xl hover:bg-primary/5 transition-colors"
          >
            {theme === "light" ? <Moon className="h-5 w-5 md:h-6 md:w-6 text-muted-foreground" /> : <Sun className="h-5 w-5 md:h-6 md:w-6 text-muted-foreground" />}
          </Button>
          
          <div className="hidden sm:flex items-center gap-4 ml-2 rtl:ml-0 rtl:mr-2">
            {!user ? (
              <Link href="/login">
                <Button className="rounded-xl px-8 h-12 font-bold uppercase tracking-widest text-[11px] shadow-lg hover:shadow-primary/20 hover:scale-[1.02] transition-all">
                  {t("nav.login")}
                </Button>
              </Link>
            ) : (
              <Link href="/dashboard">
                <Button variant="outline" className="rounded-xl px-8 h-12 font-bold uppercase tracking-widest text-[11px] border-primary/20 hover:bg-primary hover:text-white transition-all gap-2">
                  <LayoutDashboard size={14} />
                  {t("nav.dashboard")}
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile Menu Trigger */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden h-10 w-10 rounded-xl hover:bg-primary/5">
                <Menu className="h-6 w-6 text-primary" />
              </Button>
            </SheetTrigger>
            <SheetContent side={dir === "rtl" ? "right" : "left"} className="w-full sm:max-w-xs p-0 border-none">
              <div className="flex flex-col h-full bg-background">
                <SheetHeader className="p-8 border-b bg-muted/10">
                  <div className="flex items-center justify-between">
                    <SheetTitle className="font-headline text-2xl font-bold text-primary flex items-center gap-3">
                      <TreeDeciduous size={24} />
                      {t("footer.rights")}
                    </SheetTitle>
                    <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                      <X className="h-6 w-6" />
                    </Button>
                  </div>
                  <SheetDescription className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground mt-2 text-left rtl:text-right">
                    {t("footer.tagline")}
                  </SheetDescription>
                </SheetHeader>
                
                <div className="flex flex-col p-8 gap-6">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "text-xl font-bold tracking-tight transition-all py-2 border-b border-transparent",
                        isActive(link.href) ? "text-primary border-primary/10" : "text-foreground hover:text-primary"
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>

                <div className="mt-auto p-8 border-t bg-muted/5">
                  {!user ? (
                    <Link href="/login" onClick={() => setIsOpen(false)} className="w-full">
                      <Button className="w-full h-14 rounded-xl font-bold uppercase tracking-widest text-sm shadow-xl">
                        {t("nav.login")}
                      </Button>
                    </Link>
                  ) : (
                    <Link href="/dashboard" onClick={() => setIsOpen(false)} className="w-full">
                      <Button variant="outline" className="w-full h-14 rounded-xl font-bold uppercase tracking-widest text-sm border-primary/20">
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
