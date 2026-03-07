"use client";

import React from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { TreeDeciduous, Github, Twitter, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

export const Footer = () => {
  const { t, dir } = useLanguage();

  return (
    <footer className="bg-background border-t py-16" dir={dir}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
          
          <div className="md:col-span-5 space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="p-1.5 bg-primary/5 rounded-lg">
                <TreeDeciduous className="h-6 w-6 text-primary" />
              </div>
              <span className="font-headline text-2xl font-bold tracking-tight text-primary">SIDRA</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              {t("footer.tagline")}
            </p>
            <div className="flex gap-4">
              {[Twitter, Linkedin, Github, Mail].map((Icon, i) => (
                <a key={i} href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-primary/60">Links</h4>
            <ul className="space-y-3">
              {[
                { href: "/about", label: t("nav.about") },
                { href: "/marketplace", label: t("nav.marketplace") },
                { href: "/freelance", label: t("nav.freelance") },
                { href: "/philosophy", label: t("nav.philosophy") }
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-primary/60">Legal</h4>
            <ul className="space-y-3">
              {[
                { label: t("footer.privacy"), href: "/privacy" },
                { label: t("footer.terms"), href: "/terms" },
                { label: t("footer.cookies"), href: "/cookies" },
              ].map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-12 mt-12 border-t flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] font-bold uppercase tracking-widest text-muted-foreground/60">
          <p>© {new Date().getFullYear()} {t("footer.rights")}</p>
          <p>Mainframe Online</p>
        </div>
      </div>
    </footer>
  );
};