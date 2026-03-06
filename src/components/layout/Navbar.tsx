
"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useTheme } from "@/components/providers/ThemeProvider";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Languages, TreeDeciduous } from "lucide-react";
import { cn } from "@/lib/utils";

export const Navbar = () => {
  const { t, language, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <TreeDeciduous className="h-8 w-8 text-primary" />
          <span className="font-headline text-2xl font-bold tracking-tight text-primary">SIDRA</span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link href="/services" className="text-sm font-medium hover:text-primary transition-colors">
            {t("nav.services")}
          </Link>
          <Link href="/philosophy" className="text-sm font-medium hover:text-primary transition-colors">
            {t("nav.philosophy")}
          </Link>
          <Link href="/contact" className="text-sm font-medium hover:text-primary transition-colors">
            {t("nav.contact")}
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => setLanguage(language === "en" ? "ar" : "en")}>
            <Languages className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" onClick={toggleTheme}>
            {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </Button>
          <div className="h-6 w-px bg-border mx-2" />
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
        </div>
      </div>
    </nav>
  );
};
