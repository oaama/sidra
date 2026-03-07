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
    <section ref={containerRef} className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-background py-20 px-4">
      {/* --- Decorative Background Layers --- */}
      
      {/* 1. Enhanced Neural Grid */}
      <div className="absolute inset-0 z-0 opacity-[0.08] dark:opacity-[0.12]" 
           style={{ backgroundImage: 'radial-gradient(circle, hsl(var(--primary)) 2px, transparent 2px)', backgroundSize: '60px 60px' }} />

      {/* 2. Vibrant Ambient Light Orbs */}
      <div className="absolute top-1/4 -left-20 w-[45rem] h-[45rem] bg-primary/10 rounded-full blur-[130px] animate-pulse-soft" />
      <div className="absolute bottom-1/4 -right-20 w-[45rem] h-[45rem] bg-secondary/15 rounded-full blur-[130px] animate-pulse-soft delay-1000" />
      
      {/* 3. High-Visibility Animated Neural Paths */}
      <svg className="absolute inset-0 w-full h-full z-0 pointer-events-none opacity-[0.4] dark:opacity-[0.5]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="neural-grad-vibrant" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="1" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        
        {/* Main Thick Path */}
        <path 
          d="M-200 300 Q 200 500 600 300 T 1400 600" 
          fill="none" 
          stroke="url(#neural-grad-vibrant)" 
          strokeWidth="3" 
          filter="url(#glow)"
          className="animate-[pulse_4s_ease-in-out_infinite]" 
        />
        
        {/* Secondary Path */}
        <path 
          d="M-100 600 Q 300 300 700 700 T 1500 400" 
          fill="none" 
          stroke="url(#neural-grad-vibrant)" 
          strokeWidth="2" 
          className="animate-[pulse_6s_ease-in-out_infinite] delay-1000" 
        />

        {/* Dynamic Data Points */}
        <circle cx="15%" cy="25%" r="4" fill="hsl(var(--primary))" className="animate-ping opacity-60" />
        <circle cx="85%" cy="65%" r="4" fill="hsl(var(--primary))" className="animate-ping delay-500 opacity-60" />
        <circle cx="50%" cy="10%" r="3" fill="hsl(var(--primary))" className="animate-ping delay-1000 opacity-60" />
        <circle cx="30%" cy="80%" r="3" fill="hsl(var(--primary))" className="animate-ping delay-1500 opacity-60" />
      </svg>

      {/* 4. Intensified Focus Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,hsl(var(--primary)/0.04),transparent_60%)]" />

      {/* --- Content --- */}
      <div className="container relative z-10 mx-auto text-center space-y-12">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-[10px] md:text-[11px] font-black uppercase tracking-[0.4em] text-primary animate-reveal shadow-lg backdrop-blur-sm">
            <Zap size={14} className="animate-pulse" />
            Intelligence in Motion
          </div>
          <h1 className={cn(
            "font-alexandria font-bold tracking-tighter leading-[0.85] text-shimmer-luxury",
            "text-[clamp(3rem,15vw,10rem)]"
          )}>
            {mounted ? t("hero.title") : "SIDRA"}
          </h1>
          
          <div className="min-h-[4rem] max-w-4xl mx-auto px-4">
            <p className="text-[clamp(1.1rem,2.8vw,1.6rem)] text-foreground/80 leading-relaxed font-bold">
              {displayText}
              <span className="inline-block w-[3px] h-[1.1em] bg-primary/60 mx-1 animate-pulse align-middle" />
            </p>
          </div>
        </div>
        
        <div className="animate-reveal delay-300 flex flex-col sm:flex-row items-center justify-center gap-6">
          <Link href="/register" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-80 h-16 md:h-20 text-sm font-black uppercase tracking-widest rounded-2xl md:rounded-[2.5rem] shadow-2xl hover:scale-[1.05] active:scale-[0.95] transition-all bg-primary group overflow-hidden relative border-none">
              <span className="relative z-10 flex items-center justify-center gap-4">
                {mounted ? t("hero.cta") : "Initialize"}
                <ArrowRight className={cn("h-6 w-6 transition-transform group-hover:translate-x-2", dir === "rtl" && "rotate-180 group-hover:-translate-x-2")} />
              </span>
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_infinite]" />
            </Button>
          </Link>
          <Link href="/philosophy" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full sm:w-80 h-16 md:h-20 text-sm font-black uppercase tracking-widest rounded-2xl md:rounded-[2.5rem] border-primary/30 backdrop-blur-xl hover:bg-primary/10 transition-all shadow-xl">
              {mounted ? t("nav.philosophy") : "Philosophy"}
            </Button>
          </Link>
        </div>

        <div className="animate-reveal delay-400 pt-20 flex justify-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16 p-12 md:p-14 rounded-[4rem] neural-glass border-primary/20 shadow-3xl w-full max-w-5xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            {[
              { icon: Users, value: "500+", label: mounted ? t("hero.stats.nodes") : "Nodes", color: "text-blue-500" },
              { icon: Target, value: "99.9%", label: mounted ? t("hero.stats.accuracy") : "Accuracy", color: "text-green-500" },
              { icon: TrendingUp, value: "$50M+", label: mounted ? t("hero.stats.value") : "Value", color: "text-primary" }
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center gap-4 group/stat relative z-10">
                <div className={cn("h-16 w-16 rounded-[1.5rem] bg-background/80 flex items-center justify-center shadow-2xl group-hover/stat:scale-125 group-hover/stat:rotate-6 transition-all duration-700 border border-primary/10", stat.color)}>
                  <stat.icon size={30} />
                </div>
                <div className="space-y-2">
                  <p className="text-4xl font-black tracking-tighter text-foreground">{stat.value}</p>
                  <p className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground/80">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
