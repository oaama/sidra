
"use client";

import React from "react";
import Link from "next/link";
import { useLanguage, languages, Language } from "@/components/providers/LanguageProvider";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useMockAuth } from "@/components/providers/AuthProvider";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Languages, TreeDeciduous, Check, LayoutDashboard, User as UserIcon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const Navbar = () => {
  const { t, language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { user } = useMockAuth();

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <TreeDeciduous className="h-8 w-8 text-primary" />
          <span className="font-headline text-2xl font-bold tracking-tight text-primary">SIDRA</span>
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          <Link href="/services" className="text-sm font-medium hover:text-primary transition-colors">
            {t("nav.services")}
          </Link>
          <Link href="/marketplace" className="text-sm font-medium hover:text-primary transition-colors">
            {t("nav.marketplace")}
          </Link>
          <Link href="/academy" className="text-sm font-medium hover:text-primary transition-colors">
            {t("nav.academy")}
          </Link>
          <Link href="/freelance" className="text-sm font-medium hover:text-primary transition-colors">
            {t("nav.freelance")}
          </Link>
          <Link href="/philosophy" className="text-sm font-medium hover:text-primary transition-colors">
            {t("nav.philosophy")}
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Languages className="h-5 w-5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-40">
              {languages.map((lang) => (
                <DropdownMenuItem
                  key={lang.key}
                  onClick={() => setLanguage(lang.key as Language)}
                  className="flex items-center justify-between cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-lg">{lang.flag}</span>
                    {lang.name}
                  </span>
                  {language === lang.key && <Check className="h-4 w-4 text-primary" />}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </Button>
          
          <div className="h-6 w-px bg-border mx-2" />
          
          {user ? (
            <div className="flex items-center gap-2">
              <Link href="/dashboard">
                <Button variant="ghost" className="hidden sm:inline-flex gap-2">
                  <LayoutDashboard className="h-4 w-4" />
                  {t("nav.dashboard")}
                </Button>
              </Link>
              <Link href="/profile">
                <Button variant="outline" size="icon" className="rounded-full border-primary/20 bg-primary/5">
                  <UserIcon className="h-4 w-4 text-primary" />
                </Button>
              </Link>
            </div>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" className="hidden sm:inline-flex">
                  {t("nav.login")}
                </Button>
              </Link>
              <Link href="/register">
                <Button className="bg-primary hover:bg-primary/90">
                  {t("nav.register")}
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};
