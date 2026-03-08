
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

        {/* Bottom Section - Beautifully Coordinated */}
        <div className="pt-12 mt-16 border-t border-primary/5">
          <div className="flex flex-col items-center justify-center space-y-8">
            
            {/* Developer Tag - Elevated Luxury Design */}
            <div className="flex items-center justify-center gap-3 px-6 py-3 rounded-2xl bg-primary/5 border border-primary/10 shadow-inner group hover:bg-primary/10 transition-all duration-500 animate-reveal">
              <Code2 size={16} className="text-primary animate-pulse" />
              <span className="text-[11px] font-black uppercase tracking-[0.3em] text-primary">
                {t("footer.developer")}
              </span>
            </div>

            {/* Copyright and System Status */}
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-12 text-[10px] font-bold uppercase tracking-[0.4em] text-muted-foreground/40 animate-reveal delay-200">
              <p>© {new Date().getFullYear()} {t("footer.rights")} GLOBAL</p>
              
              <div className="hidden md:block h-1 w-1 rounded-full bg-muted-foreground/20" />
              
              <div className="flex items-center gap-3">
                 <div className="h-1.5 w-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse" />
                 <p className="tracking-[0.2em]">Mainframe Neural Link Active</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
};
