
"use client";

import React from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { TreeDeciduous, Github, Twitter, Linkedin, Mail, ArrowUpRight } from "lucide-react";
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
    <footer className="bg-background border-t pt-20 pb-12 relative overflow-hidden">
      {/* Decorative Blur Effect */}
      <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-primary/5 blur-[120px] rounded-full -z-10 -translate-x-1/2 translate-y-1/2" />
      <div className="absolute top-0 right-0 w-[30vw] h-[30vw] bg-secondary/5 blur-[120px] rounded-full -z-10 translate-x-1/4 -translate-y-1/2" />
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20">
          
          {/* Brand & Manifesto */}
          <div className="md:col-span-5 space-y-8">
            <Link href="/" className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-xl">
                <TreeDeciduous className="h-7 w-7 text-primary" />
              </div>
              <span className="font-headline text-3xl font-bold tracking-tighter text-primary">SIDRA</span>
            </Link>
            <p className="text-muted-foreground text-sm max-w-sm leading-relaxed font-medium">
              {t("footer.tagline")} {t("manifesto.content").split('.')[0]}. نحن نبني الجسور بين الذكاء البشري وسرعة الآلة.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, i) => (
                <a 
                  key={i} 
                  href={social.href} 
                  className="h-11 w-11 rounded-2xl bg-muted/30 flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all duration-500 shadow-inner group"
                >
                  <social.icon size={20} className="group-hover:scale-110 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* Neural Architectures */}
          <div className="md:col-span-3 space-y-8">
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-primary">{t("nav.services")}</h4>
            <ul className="space-y-4">
              {[
                { href: "/marketplace", label: t("nav.marketplace") },
                { href: "/academy", label: t("nav.academy") },
                { href: "/freelance", label: t("nav.freelance") },
                { href: "/philosophy", label: t("nav.philosophy") }
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-all flex items-center gap-2 group">
                    <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* System Protocols */}
          <div className="md:col-span-4 space-y-8">
            <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-primary">Neural Protocols</h4>
            <ul className="space-y-4">
              {footerLinks.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-all">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="pt-6">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-green-500/10 border border-green-500/20 text-[10px] font-bold text-green-600 uppercase tracking-widest shadow-sm">
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
                Mainframe Online & Stable
              </div>
            </div>
          </div>
        </div>

        {/* Legal Bottom */}
        <div className="pt-10 border-t border-primary/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[11px] font-bold text-muted-foreground/50 uppercase tracking-[0.2em]">
            {t("footer.rights")}
          </p>
          <div className="flex items-center gap-6">
            <p className="text-[10px] font-bold text-primary/40 uppercase tracking-[0.4em]">
              SIDRA Hub v2.4.0-Neural
            </p>
            <div className="h-4 w-px bg-primary/10" />
            <p className="text-[10px] font-bold text-muted-foreground/30 uppercase tracking-widest">
              Rooted in Silicon
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
