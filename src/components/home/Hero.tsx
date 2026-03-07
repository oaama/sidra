"use client";

import React, { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Users, Target, TrendingUp } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const Hero = () => {
  const { t, language } = useLanguage();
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
    <section ref={containerRef} className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-background py-16 px-4">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,hsl(var(--primary)/0.03),transparent_70%)] animate-pulse-soft" />
      
      <div className="container relative z-10 mx-auto text-center space-y-12">
        <div className="space-y-6">
          <h1 className={cn(
            "font-alexandria font-bold tracking-tighter leading-[0.85] text-shimmer-luxury",
            "text-[clamp(2.5rem,15vw,9.5rem)]"
          )}>
            {mounted ? t("hero.title") : "SIDRA"}
          </h1>
          
          <div className="min-h-[4rem] max-w-3xl mx-auto">
            <p className="text-[clamp(0.9rem,3vw,1.25rem)] text-muted-foreground/80 leading-relaxed font-medium">
              {displayText}
              <span className="inline-block w-[2px] h-[1em] bg-primary/40 mx-1 animate-pulse align-middle" />
            </p>
          </div>
        </div>
        
        <div className="animate-reveal delay-300 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/register" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-64 h-14 md:h-16 text-sm font-bold rounded-2xl md:rounded-3xl shadow-xl hover:scale-[1.02] transition-transform bg-primary group">
              {mounted ? t("hero.cta") : "Initialize"}
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1 rtl:rotate-180" />
            </Button>
          </Link>
          <Link href="/philosophy" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full sm:w-64 h-14 md:h-16 text-sm font-bold rounded-2xl md:rounded-3xl border-primary/20 backdrop-blur-md">
              {mounted ? t("nav.philosophy") : "Philosophy"}
            </Button>
          </Link>
        </div>

        <div className="animate-reveal delay-400 pt-12 flex justify-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12 p-8 rounded-[2.5rem] neural-glass border-primary/10 shadow-2xl w-full max-w-4xl">
            {[
              { icon: Users, value: "500+", label: mounted ? t("hero.stats.nodes") : "Nodes", color: "text-blue-500" },
              { icon: Target, value: "99.9%", label: mounted ? t("hero.stats.accuracy") : "Accuracy", color: "text-green-500" },
              { icon: TrendingUp, value: "$50M+", label: mounted ? t("hero.stats.value") : "Value", color: "text-primary" }
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2 group">
                <div className={cn("h-10 w-10 rounded-xl bg-background/50 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform", stat.color)}>
                  <stat.icon size={20} />
                </div>
                <div className="space-y-0.5">
                  <p className="text-2xl font-black tracking-tighter">{stat.value}</p>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};