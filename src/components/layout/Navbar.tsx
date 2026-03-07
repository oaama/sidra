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
  Menu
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
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-24 items-center justify-between px-6">
        
        <div className="flex items-center gap-12">
          <Link href="/" className="flex items-center gap-4 group">
            <div className="p-2.5 bg-primary/5 rounded-2xl border border-primary/10">
              <TreeDeciduous className="h-8 w-8 text-primary animate-growth" />
            </div>
            <span className="font-headline text-3xl font-bold tracking-tighter text-primary">SIDRA</span>
          </Link>

          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className={cn(
                  "text-xs font-bold uppercase tracking-[0.2em] transition-all hover:text-primary hover:tracking-[0.25em]",
                  isActive(link.href) ? "text-primary underline underline-offset-8" : "text-muted-foreground/70"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-12 w-12 rounded-2xl hover:bg-primary/10 transition-colors">
                <Languages className="h-6 w-6" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 rounded-[2rem] p-3 border-primary/10 shadow-2xl">
              {languages.map((lang) => (
                <DropdownMenuItem
                  key={lang.key}
                  onClick={() => setLanguage(lang.key as Language)}
                  className="flex items-center justify-between cursor-pointer rounded-2xl py-4 px-5 hover:bg-primary/5 transition-colors"
                >
                  <span className="flex items-center gap-4 font-bold text-sm">
                    <span className="text-2xl">{lang.flag}</span>
                    {lang.name}
                  </span>
                  {language === lang.key && <Check className="h-5 w-5 text-primary" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="ghost" size="icon" onClick={toggleTheme} className="h-12 w-12 rounded-2xl hover:bg-primary/10 transition-colors">
            {theme === "light" ? <Moon className="h-6 w-6" /> : <Sun className="h-6 w-6" />}
          </Button>
          
          <div className="hidden sm:flex items-center gap-6 ml-6 rtl:ml-0 rtl:mr-6">
            {!user ? (
              <Link href="/login">
                <Button className="rounded-[1.5rem] px-10 h-14 font-bold uppercase tracking-widest text-[12px] shadow-xl hover:scale-105 transition-all">
                  {t("nav.login")}
                </Button>
              </Link>
            ) : (
              <Link href="/dashboard">
                <Button variant="outline" className="rounded-[1.5rem] px-10 h-14 font-bold uppercase tracking-widest text-[12px] border-primary/20 hover:bg-primary hover:text-white transition-all">
                  {t("nav.dashboard")}
                </Button>
              </Link>
            )}
          </div>

          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden h-12 w-12 rounded-2xl">
                <Menu className="h-7 w-7" />
              </Button>
            </SheetTrigger>
            <SheetContent side={dir === "rtl" ? "right" : "left"} className="w-80 p-0 border-none">
              <SheetHeader className="p-8 pb-0 text-left rtl:text-right">
                <SheetTitle className="font-headline text-3xl font-bold text-primary flex items-center gap-3">
                  <TreeDeciduous />
                  SIDRA
                </SheetTitle>
                <SheetDescription className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                  Neural Marketing Architectures
                </SheetDescription>
              </SheetHeader>
              <div className="flex flex-col h-full bg-background p-8 pt-12">
                <div className="flex flex-col gap-8">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "text-2xl font-bold tracking-tight py-2 transition-colors hover:text-primary",
                        isActive(link.href) ? "text-primary" : "text-foreground"
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="pt-12 mt-4 border-t border-border">
                     <Link href="/login" onClick={() => setIsOpen(false)}>
                       <Button className="w-full h-16 rounded-[2rem] font-bold uppercase tracking-widest text-sm shadow-xl">{t("nav.login")}</Button>
                     </Link>
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
};
