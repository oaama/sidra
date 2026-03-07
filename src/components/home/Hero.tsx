
"use client";

import React, { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Users, Target, TrendingUp } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export const Hero = () => {
  const { t, language } = useLanguage();
  const title = t("hero.title");
  const subtitle = t("hero.subtitle");
  
  const [displayText, setDisplayText] = useState("");
  const [isInView, setIsInView] = useState(false);
  const [mounted, setMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView || !subtitle || !mounted) {
      setDisplayText("");
      return;
    }

    setDisplayText("");
    let i = 0;
    const speed = 30;
    
    const typingInterval = setInterval(() => {
      if (subtitle && i < subtitle.length) {
        setDisplayText(subtitle.substring(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, speed);

    return () => clearInterval(typingInterval);
  }, [subtitle, language, isInView, mounted]);

  return (
    <section ref={containerRef} className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-background py-16 px-4 md:px-8">
      {/* Background Mesh - Subtle & High Tech */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,hsl(var(--primary)/0.06),transparent_70%)] animate-pulse-soft" />
      
      {/* Ambient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 md:w-96 h-72 md:h-96 bg-primary/5 rounded-full blur-[100px] -z-10 animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-72 md:w-96 h-72 md:h-96 bg-primary/3 rounded-full blur-[120px] -z-10 animate-float delay-300" />
      
      <div className="container relative z-10 mx-auto text-center space-y-10 md:space-y-12">
        <div className="space-y-4 md:space-y-6">
          <div className="animate-reveal">
            <h1 className={cn(
              "font-alexandria font-bold tracking-tighter leading-tight",
              "text-[clamp(2rem,10vw,8rem)] md:text-[clamp(4rem,12vw,11rem)]", 
              "text-shimmer-luxury animate-float px-4 py-2"
            )}>
              {mounted ? title : "SIDRA"}
            </h1>
          </div>
          
          <div className="min-h-[4rem] md:min-h-[6rem] flex items-center justify-center max-w-4xl mx-auto px-4">
            <p className="text-base sm:text-xl md:text-2xl text-muted-foreground/70 leading-relaxed font-light tracking-wide max-w-3xl">
              {displayText}
              <span className="inline-block w-[2px] h-6 md:h-8 bg-primary/30 mx-2 animate-pulse align-middle" />
            </p>
          </div>
        </div>
        
        <div className="animate-reveal delay-300 flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-8 pt-6">
          <Link href="/register" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-72 h-16 md:h-20 text-lg md:text-xl font-bold rounded-2xl md:rounded-[2.5rem] shadow-2xl hover-lift bg-primary hover:bg-primary/90 group overflow-hidden">
              <span className="relative z-10 flex items-center justify-center gap-3">
                {mounted ? t("hero.cta") : "Initialize"}
                <ArrowRight className="h-5 w-5 md:h-7 md:w-7 transition-transform group-hover:translate-x-3 rtl:rotate-180 rtl:group-hover:-translate-x-3" />
              </span>
            </Button>
          </Link>
          <Link href="/philosophy" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full sm:w-72 h-16 md:h-20 text-lg md:text-xl font-bold rounded-2xl md:rounded-[2.5rem] border-primary/20 bg-background/50 backdrop-blur-xl hover:bg-primary/5 hover:border-primary/40 transition-all">
              {mounted ? t("nav.philosophy") : "Philosophy"}
            </Button>
          </Link>
        </div>

        {/* Vital Statistics - Trust Signals */}
        <div className="animate-reveal delay-300 pt-12 flex justify-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 p-6 md:p-10 rounded-[2rem] md:rounded-[3rem] neural-glass border-primary/20 shadow-2xl w-full max-w-4xl">
            {[
              { icon: Users, value: "500+", label: mounted ? t("hero.stats.nodes") : "Nodes", color: "text-blue-500" },
              { icon: Target, value: "99.9%", label: mounted ? t("hero.stats.accuracy") : "Accuracy", color: "text-green-500" },
              { icon: TrendingUp, value: "$50M+", label: mounted ? t("hero.stats.value") : "Value", color: "text-primary" }
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2 md:gap-3 group">
                <div className={cn("h-10 w-10 md:h-12 md:w-12 rounded-xl md:rounded-2xl bg-background/50 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-500", stat.color)}>
                  <stat.icon size={22} className="md:size-6" />
                </div>
                <div className="space-y-0.5 md:space-y-1">
                  <p className="text-2xl md:text-3xl font-black tracking-tight">{stat.value}</p>
                  <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/80">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-40 hidden md:block">
        <div className="h-10 md:h-14 w-[1.5px] bg-gradient-to-b from-primary to-transparent rounded-full" />
      </div>
    </section>
  );
};
