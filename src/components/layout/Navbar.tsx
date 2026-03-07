"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useLanguage, languages, Language } from "@/components/providers/LanguageProvider";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useMockAuth } from "@/components/providers/AuthProvider";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { 
  Moon, 
  Sun, 
  Languages, 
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
  ];

  const logoImage = PlaceHolderImages.find(img => img.id === "logo");
  const isActive = (path: string) => pathname === path;

  if (!mounted) return null;

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/90 backdrop-blur-xl" dir={dir}>
      <div className="container mx-auto flex h-16 md:h-24 items-center justify-between px-4 sm:px-6">
        
        {/* Logo Section */}
        <div className="flex items-center gap-4 md:gap-10">
          <Link href="/" className="flex items-center gap-2 md:gap-3 group relative overflow-hidden">
            <div className="relative h-10 w-10 md:h-14 md:w-14 bg-primary/5 rounded-xl border border-primary/10 transition-colors group-hover:bg-primary/10 overflow-hidden">
              <Image 
                src={logoImage?.imageUrl || ""} 
                alt={logoImage?.description || "SIDRA Logo"} 
                fill 
                className="object-contain p-2"
                data-ai-hint={logoImage?.imageHint}
              />
            </div>
            <span className="font-headline text-lg md:text-3xl font-bold tracking-tighter text-primary">
              {t("footer.rights")}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href} 
                className={cn(
                  "text-[10px] xl:text-[11px] font-bold uppercase tracking-[0.2em] transition-all relative py-2 group",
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
        <div className="flex items-center gap-1 sm:gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-9 w-9 md:h-12 md:w-12 rounded-xl hover:bg-primary/5">
                <Languages className="h-4 w-4 md:h-6 md:w-6 text-muted-foreground" />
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
            className="h-9 w-9 md:h-12 md:w-12 rounded-xl hover:bg-primary/5"
          >
            {theme === "light" ? <Moon className="h-4 w-4 md:h-6 md:w-6 text-muted-foreground" /> : <Sun className="h-4 w-4 md:h-6 md:w-6 text-muted-foreground" />}
          </Button>
          
          <div className="hidden sm:flex items-center gap-2 md:gap-4 ml-2 rtl:ml-0 rtl:mr-2">
            {!user ? (
              <Link href="/login">
                <Button className="rounded-xl px-4 md:px-8 h-10 md:h-12 font-bold uppercase tracking-widest text-[9px] md:text-[11px] shadow-lg">
                  {t("nav.login")}
                </Button>
              </Link>
            ) : (
              <Link href="/dashboard">
                <Button variant="outline" className="rounded-xl px-4 md:px-8 h-10 md:h-12 font-bold uppercase tracking-widest text-[9px] md:text-[11px] border-primary/20 gap-2">
                  <LayoutDashboard size={12} className="md:size-4" />
                  {t("nav.dashboard")}
                </Button>
              </Link>
            )}
          </div>

          {/* Mobile Menu Trigger */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden h-9 w-9 rounded-xl hover:bg-primary/5 ml-1">
                <Menu className="h-5 w-5 text-primary" />
              </Button>
            </SheetTrigger>
            <SheetContent side={dir === "rtl" ? "right" : "left"} className="w-[85%] sm:max-w-xs p-0 border-none">
              <div className="flex flex-col h-full bg-background">
                <SheetHeader className="p-6 md:p-8 border-b bg-muted/10 text-left rtl:text-right">
                  <div className="flex items-center justify-between">
                    <SheetTitle className="font-headline text-2xl font-bold text-primary flex items-center gap-3">
                      <div className="relative h-10 w-10 bg-primary/5 rounded-lg overflow-hidden">
                        <Image 
                          src={logoImage?.imageUrl || ""} 
                          alt="Logo" 
                          fill 
                          className="object-contain p-1"
                        />
                      </div>
                      {t("footer.rights")}
                    </SheetTitle>
                    <SheetClose asChild>
                      <Button variant="ghost" size="icon">
                        <X className="h-6 w-6" />
                      </Button>
                    </SheetClose>
                  </div>
                  <SheetDescription className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground mt-2">
                    {t("footer.tagline")}
                  </SheetDescription>
                </SheetHeader>
                
                <div className="flex flex-col p-6 md:p-8 gap-4 md:gap-6 overflow-y-auto">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "text-lg md:text-xl font-bold tracking-tight transition-all py-2 border-b border-transparent",
                        isActive(link.href) ? "text-primary border-primary/10" : "text-foreground hover:text-primary"
                      )}
                      onClick={() => setIsOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>

                <div className="mt-auto p-6 md:p-8 border-t bg-muted/5 space-y-3">
                  {!user ? (
                    <Link href="/login" onClick={() => setIsOpen(false)} className="block w-full">
                      <Button className="w-full h-12 md:h-14 rounded-xl font-bold uppercase tracking-widest text-xs md:text-sm shadow-xl">
                        {t("nav.login")}
                      </Button>
                    </Link>
                  ) : (
                    <Link href="/dashboard" onClick={() => setIsOpen(false)} className="block w-full">
                      <Button variant="outline" className="w-full h-12 md:h-14 rounded-xl font-bold uppercase tracking-widest text-xs md:text-sm border-primary/20">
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