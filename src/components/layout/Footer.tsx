
"use client";

import React from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Github, Twitter, Linkedin, Mail, Code2 } from "lucide-react";
import Link from "next/link";

export const Footer = () => {
  const { t, dir } = useLanguage();

  return (
    <footer className="bg-background border-t py-24" dir={dir}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-start">
          
          <div className="md:col-span-5 space-y-8">
            <Link href="/" className="flex items-center gap-3 group">
              <span className="font-alexandria text-4xl md:text-5xl font-bold tracking-tight text-primary">
                {t("footer.rights")}
              </span>
            </Link>
            <p className="text-base text-muted-foreground max-w-sm leading-relaxed font-medium">
              {t("footer.tagline")}
            </p>
            <div className="flex gap-6">
              {[Twitter, Linkedin, Github, Mail].map((Icon, i) => (
                <a key={i} href="#" className="h-12 w-12 rounded-xl bg-muted/30 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all shadow-sm">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-primary/60">Navigation</h4>
            <ul className="space-y-4">
              {[
                { href: "/about", label: t("nav.about") },
                { href: "/marketplace", label: t("nav.marketplace") },
                { href: "/freelance", label: t("nav.freelance") },
                { href: "/philosophy", label: t("nav.philosophy") }
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm font-bold text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-primary/60">Legal Protocol</h4>
            <ul className="space-y-4">
              {[
                { label: t("footer.privacy"), href: "/privacy" },
                { label: t("footer.terms"), href: "/terms" },
                { label: t("footer.cookies"), href: "/cookies" },
              ].map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-sm font-bold text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-16 mt-16 border-t flex flex-col items-center text-center gap-8">
          <div className="flex flex-col items-center gap-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.4em] text-muted-foreground/50">© {new Date().getFullYear()} {t("footer.rights")} GLOBAL</p>
            <div className="flex items-center justify-center gap-2 text-primary font-bold text-[10px] uppercase tracking-widest animate-reveal">
              <Code2 size={14} className="text-primary/70" />
              {t("footer.developer")}
            </div>
          </div>
          <div className="flex items-center gap-4 text-[11px] font-bold uppercase tracking-[0.4em] text-muted-foreground/50">
             <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
             <p>Mainframe Neural Link Active</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
