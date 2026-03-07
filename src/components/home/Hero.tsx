"use client";

import React, { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Users, Target, TrendingUp } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const Hero = () => {
  const { t, language, dir } = useLanguage();
  const [displayText, setDisplayText] = useState("");
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const subtitle = t("hero.subtitle");
    setDisplayText("");
    let i = 0;
    const typingInterval = setInterval(() => {
      if (i < subtitle.length) {
        setDisplayText(subtitle.substring(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, 20);

    return () => clearInterval(typingInterval);
  }, [mounted, language]);

  return (
    <section ref={containerRef} className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-background py-20 px-4">
      {/* --- Decorative Background Layers --- */}
      
      {/* 1. Subtle Neural Grid */}
      <div className="absolute inset-0 z-0 opacity-[0.03] dark:opacity-[0.07]" 
           style={{ backgroundImage: 'radial-gradient(circle, hsl(var(--primary)) 1.5px, transparent 1.5px)', backgroundSize: '48px 48px' }} />

      {/* 2. Ambient Light Orbs */}
      <div className="absolute top-1/4 -left-20 w-[40rem] h-[40rem] bg-primary/5 rounded-full blur-[120px] animate-pulse-soft" />
      <div className="absolute bottom-1/4 -right-20 w-[40rem] h-[40rem] bg-secondary/10 rounded-full blur-[120px] animate-pulse-soft delay-1000" />
      
      {/* 3. Animated Neural Paths (SVG Lines) */}
      <svg className="absolute inset-0 w-full h-full z-0 pointer-events-none opacity-[0.15] dark:opacity-[0.25]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="neural-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="0.8" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M-100 200 Q 150 400 500 200 T 1200 500" fill="none" stroke="url(#neural-grad)" strokeWidth="1.5" className="animate-[pulse_4s_ease-in-out_infinite]" />
        <path d="M-50 500 Q 200 200 600 600 T 1300 300" fill="none" stroke="url(#neural-grad)" strokeWidth="1" className="animate-[pulse_6s_ease-in-out_infinite] delay-1000" />
        <circle cx="20%" cy="30%" r="2" fill="hsl(var(--primary))" className="animate-ping" />
        <circle cx="80%" cy="60%" r="2" fill="hsl(var(--primary))" className="animate-ping delay-500" />
        <circle cx="50%" cy="15%" r="1.5" fill="hsl(var(--primary))" className="animate-ping delay-1000" />
      </svg>

      {/* 4. Focus Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,hsl(var(--primary)/0.02),transparent_65%)]" />

      {/* --- Content --- */}
      <div className="container relative z-10 mx-auto text-center space-y-12">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-[10px] font-bold uppercase tracking-[0.3em] text-primary animate-reveal">
            <Zap size={12} className="animate-pulse" />
            Intelligence in Motion
          </div>
          <h1 className={cn(
            "font-alexandria font-bold tracking-tighter leading-[0.85] text-shimmer-luxury",
            "text-[clamp(2.8rem,14vw,9rem)]"
          )}>
            {mounted ? t("hero.title") : "SIDRA"}
          </h1>
          
          <div className="min-h-[4rem] max-w-4xl mx-auto px-4">
            <p className="text-[clamp(1rem,2.5vw,1.4rem)] text-muted-foreground/80 leading-relaxed font-medium">
              {displayText}
              <span className="inline-block w-[2px] h-[1em] bg-primary/40 mx-1 animate-pulse align-middle" />
            </p>
          </div>
        </div>
        
        <div className="animate-reveal delay-300 flex flex-col sm:flex-row items-center justify-center gap-5">
          <Link href="/register" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-72 h-14 md:h-16 text-sm font-black uppercase tracking-widest rounded-2xl md:rounded-[2rem] shadow-2xl hover:scale-[1.03] active:scale-[0.98] transition-all bg-primary group overflow-hidden relative">
              <span className="relative z-10 flex items-center justify-center gap-3">
                {mounted ? t("hero.cta") : "Initialize"}
                <ArrowRight className={cn("h-5 w-5 transition-transform group-hover:translate-x-1.5", dir === "rtl" && "rotate-180 group-hover:-translate-x-1.5")} />
              </span>
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_infinite]" />
            </Button>
          </Link>
          <Link href="/philosophy" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full sm:w-72 h-14 md:h-16 text-sm font-black uppercase tracking-widest rounded-2xl md:rounded-[2rem] border-primary/20 backdrop-blur-md hover:bg-primary/5 transition-all">
              {mounted ? t("nav.philosophy") : "Philosophy"}
            </Button>
          </Link>
        </div>

        <div className="animate-reveal delay-400 pt-16 flex justify-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 p-10 rounded-[3rem] neural-glass border-primary/5 shadow-2xl w-full max-w-5xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            {[
              { icon: Users, value: "500+", label: mounted ? t("hero.stats.nodes") : "Nodes", color: "text-blue-500" },
              { icon: Target, value: "99.9%", label: mounted ? t("hero.stats.accuracy") : "Accuracy", color: "text-green-500" },
              { icon: TrendingUp, value: "$50M+", label: mounted ? t("hero.stats.value") : "Value", color: "text-primary" }
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center gap-3 group/stat relative z-10">
                <div className={cn("h-12 w-12 rounded-[1.25rem] bg-background/60 flex items-center justify-center shadow-inner group-hover/stat:scale-110 group-hover/stat:rotate-3 transition-all duration-500", stat.color)}>
                  <stat.icon size={24} />
                </div>
                <div className="space-y-1">
                  <p className="text-3xl font-black tracking-tighter text-foreground">{stat.value}</p>
                  <p className="text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground/60">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};