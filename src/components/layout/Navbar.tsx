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
  Cpu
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
    { href: "/about", label: mounted ? t("nav.about") : "Narrative" },
    { href: "/services", label: mounted ? t("nav.services") : "Architectures" },
    { href: "/marketplace", label: mounted ? t("nav.marketplace") : "Asset Store" },
    { href: "/freelance", label: mounted ? t("nav.freelance") : "Expert Network" },
    { href: "/chatbot", label: mounted ? t("nav.chatbot") : "Sidra Bot", highlight: true },
    { href: "/contact", label: mounted ? t("nav.contact") : "Sync" },
  ];

  const isActive = (path: string) => pathname === path;

  if (!mounted) {
    return (
      <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-3xl">
        <div className="container mx-auto flex h-16 md:h-20 items-center justify-between px-4 sm:px-6">
          <div className="font-alexandria text-2xl font-bold text-primary">SIDRA</div>
          <div className="h-8 w-8 rounded-xl bg-muted animate-pulse" />
        </div>
      </nav>
    );
  }

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-3xl" dir={dir}>
      <div className="container mx-auto flex h-16 md:h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo Section */}
        <div className="flex items-center gap-4 lg:gap-10">
          <Link href="/" className="flex items-center group relative shrink-0">
            <span className="font-alexandria text-[clamp(1.25rem,3vw,2.5rem)] font-bold tracking-tight text-primary transition-all group-hover:scale-[1.02] leading-none">
              {t("footer.rights")}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className={cn(
                  "text-[10px] xl:text-[11px] font-bold uppercase tracking-[0.1em] transition-all relative py-2 group whitespace-nowrap",
                  isActive(link.href) ? "text-primary" : "text-muted-foreground/60 hover:text-primary",
                  link.highlight && "text-primary bg-primary/5 px-3 py-1.5 rounded-full border border-primary/10"
                )}
              >
                <span className="flex items-center gap-1.5">
                  {link.highlight && <Cpu size={12} className="animate-pulse shrink-0" />}
                  {link.label}
                </span>
                {!link.highlight && (
                  <span className={cn(
                    "absolute bottom-0 h-[1.5px] bg-primary transition-all duration-300",
                    isActive(link.href) ? "w-full" : "w-0 group-hover:w-full",
                    dir === "rtl" ? "right-0" : "left-0"
                  )} />
                )}
              </Link>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5 md:gap-3">
          <div className="flex items-center gap-1 border-r pr-1.5 rtl:border-r-0 rtl:border-l rtl:pr-0 rtl:pl-1.5 border-primary/10">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8 md:h-10 md:w-10 rounded-xl hover:bg-primary/5">
                  <Languages className="h-4 w-4 md:h-5 md:w-5 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 rounded-2xl p-2 border-primary/10 shadow-2xl bg-background/95 backdrop-blur-xl">
                {languages.map((lang) => (
                  <DropdownMenuItem
                    key={lang.key}
                    onClick={() => setLanguage(lang.key as Language)}
                    className="flex items-center justify-between cursor-pointer rounded-xl py-2.5 px-3.5 hover:bg-primary/5 mb-1"
                  >
                    <span className="flex items-center gap-3 font-bold text-xs">
                      <span className="text-lg">{lang.flag}</span>
                      {lang.name}
                    </span>
                    {language === lang.key && <Check className="h-3 w-3 text-primary" />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleTheme} 
              className="h-8 w-8 md:h-10 md:w-10 rounded-xl hover:bg-primary/5"
            >
              {theme === "light" ? (
                <Moon className="h-4 w-4 md:h-5 md:w-5 text-muted-foreground" />
              ) : (
                <Sun className="h-4 w-4 md:h-5 md:w-5 text-muted-foreground" />
              )}
            </Button>
          </div>
          
          <div className="hidden sm:flex items-center gap-2">
            {!user ? (
              <Link href="/login">
                <Button className="rounded-xl px-5 h-9 md:h-11 font-bold uppercase tracking-[0.05em] text-[10px] md:text-xs shadow-xl shadow-primary/5">
                  {t("nav.login")}
                </Button>
              </Link>
            ) : (
              <Link href="/dashboard">
                <Button variant="outline" className="rounded-xl px-5 h-9 md:h-11 font-bold uppercase tracking-[0.05em] text-[10px] md:text-xs border-primary/20 gap-2 hover:bg-primary/5">
                  <LayoutDashboard size={14} className="text-primary" />
                  {t("nav.dashboard")}
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile Menu Trigger */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden h-8 w-8 rounded-xl hover:bg-primary/5 border border-primary/5">
                <Menu className="h-5 w-5 text-primary" />
              </Button>
            </SheetTrigger>
            <SheetContent side={dir === "rtl" ? "right" : "left"} className="w-[85%] sm:max-w-md p-0 border-none shadow-3xl overflow-hidden">
              <div className="flex flex-col h-full bg-background/98 backdrop-blur-3xl">
                <SheetHeader className="p-6 md:p-10 border-b bg-primary/5 text-left rtl:text-right space-y-4">
                  <div className="flex items-center justify-between">
                    <SheetTitle className="font-alexandria text-[clamp(1.5rem,5vw,2.5rem)] font-bold text-primary">
                      {t("footer.rights")}
                    </SheetTitle>
                    <SheetClose asChild>
                      <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-primary/10">
                        <X className="h-6 w-6 text-primary" />
                      </Button>
                    </SheetClose>
                  </div>
                  <SheetDescription className="text-[10px] font-medium text-muted-foreground leading-relaxed">
                    {t("footer.tagline")}
                  </SheetDescription>
                </SheetHeader>
                
                <div className="flex flex-col p-6 md:p-10 gap-1.5 overflow-y-auto">
                  <span className="text-[9px] font-black uppercase tracking-[0.3em] text-primary/40 mb-3">Neural Navigation</span>
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "text-xs md:text-sm font-bold tracking-tight transition-all py-3.5 border-b border-primary/5 flex items-center justify-between group",
                        isActive(link.href) ? "text-primary translate-x-1 rtl:-translate-x-1" : "text-foreground hover:text-primary"
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="flex items-center gap-3">
                        {link.highlight && <Cpu size={16} className="text-primary animate-pulse" />}
                        {link.label}
                      </span>
                      <ArrowRight className={cn(
                        "h-4 w-4 transition-all opacity-0 group-hover:opacity-100",
                        dir === "rtl" ? "rotate-180 -translate-x-2 group-hover:translate-x-0" : "-translate-x-2 group-hover:translate-x-0"
                      )} />
                    </Link>
                  ))}
                </div>

                <div className="mt-auto p-6 md:p-10 border-t bg-primary/5 space-y-4">
                  {!user ? (
                    <Link href="/login" onClick={() => setIsOpen(false)} className="block w-full">
                      <Button className="w-full h-14 rounded-2xl font-bold uppercase tracking-[0.15em] text-xs shadow-2xl">
                        {t("nav.login")}
                      </Button>
                    </Link>
                  ) : (
                    <Link href="/dashboard" onClick={() => setIsOpen(false)} className="block w-full">
                      <Button variant="outline" className="w-full h-14 rounded-2xl font-bold uppercase tracking-[0.15em] text-xs border-primary/20 backdrop-blur-md">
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