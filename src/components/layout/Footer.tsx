"use client";

import React from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { TreeDeciduous, Github, Twitter, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

export const Footer = () => {
  const { t } = useLanguage();

  const footerLinks = [
    { label: t("footer.privacy"), href: "#" },
    { label: t("footer.terms"), href: "#" },
    { label: t("footer.cookies"), href: "#" },
  ];

  const socialLinks = [
    { icon: Twitter, href: "#" },
    { icon: Linkedin, href: "#" },
    { icon: Github, href: "#" },
    { icon: Mail, href: "#" },
  ];

  return (
    <footer className="bg-background border-t pt-16 pb-12 relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 blur-[120px] rounded-full -z-10" />
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Brand Section */}
          <div className="md:col-span-5 space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <TreeDeciduous className="h-8 w-8 text-primary" />
              <span className="font-headline text-3xl font-bold tracking-tight text-primary">SIDRA</span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-sm leading-relaxed">
              {t("footer.tagline")} {t("manifesto.content").split('.')[0]}.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, i) => (
                <a 
                  key={i} 
                  href={social.href} 
                  className="h-10 w-10 rounded-xl bg-muted/30 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all duration-300 shadow-sm"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-primary">{t("nav.services")}</h4>
            <ul className="space-y-3">
              <li><Link href="/marketplace" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t("nav.marketplace")}</Link></li>
              <li><Link href="/academy" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t("nav.academy")}</Link></li>
              <li><Link href="/freelance" className="text-sm text-muted-foreground hover:text-primary transition-colors">{t("nav.freelance")}</Link></li>
            </ul>
          </div>

          {/* Legal/System */}
          <div className="md:col-span-4 space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Neural Protocol</h4>
            <ul className="space-y-3">
              {footerLinks.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="pt-4">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-green-500/10 border border-green-500/20 text-[10px] font-bold text-green-600 uppercase tracking-widest">
                <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
                Mainframe Online
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] font-medium text-muted-foreground/60 uppercase tracking-widest">
            {t("footer.rights")}
          </p>
          <p className="text-[10px] font-bold text-primary/40 uppercase tracking-[0.3em]">
            Sidra Silicon Hub v2.4.0
          </p>
        </div>
      </div>
    </footer>
  );
};