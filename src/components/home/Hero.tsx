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
    const speed = 25;
    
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
    <section ref={containerRef} className="relative min-h-[85vh] md:min-h-[90vh] flex items-center justify-center overflow-hidden bg-background py-12 md:py-24 px-4 sm:px-6">
      {/* Background Mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,hsl(var(--primary)/0.05),transparent_70%)] animate-pulse-soft" />
      
      {/* Ambient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-48 md:w-96 h-48 md:h-96 bg-primary/5 rounded-full blur-[80px] md:blur-[120px] -z-10 animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-48 md:w-96 h-48 md:h-96 bg-primary/3 rounded-full blur-[80px] md:blur-[120px] -z-10 animate-float delay-300" />
      
      <div className="container relative z-10 mx-auto text-center space-y-8 md:space-y-12">
        <div className="space-y-4 md:space-y-6">
          <div className="animate-reveal">
            <h1 className={cn(
              "font-alexandria font-bold tracking-tight leading-[0.9]",
              "text-[clamp(2.5rem,12vw,9rem)] lg:text-[clamp(5rem,14vw,10.5rem)]", 
              "text-shimmer-luxury px-2"
            )}>
              {mounted ? title : "SIDRA"}
            </h1>
          </div>
          
          <div className="min-h-[4rem] flex items-center justify-center max-w-4xl mx-auto px-2">
            <p className="text-sm sm:text-lg md:text-xl lg:text-2xl text-muted-foreground/80 leading-relaxed font-light tracking-wide max-w-3xl">
              {displayText}
              <span className="inline-block w-[1.5px] h-5 md:h-7 bg-primary/30 mx-1 animate-pulse align-middle" />
            </p>
          </div>
        </div>
        
        <div className="animate-reveal delay-300 flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 pt-4">
          <Link href="/register" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-64 h-14 md:h-16 text-base md:text-lg font-bold rounded-2xl md:rounded-3xl shadow-xl hover-lift bg-primary hover:bg-primary/90 group">
              <span className="flex items-center gap-3">
                {mounted ? t("hero.cta") : "Initialize"}
                <ArrowRight className="h-5 w-5 md:h-6 md:h-6 transition-transform group-hover:translate-x-2 rtl:rotate-180 rtl:group-hover:-translate-x-2" />
              </span>
            </Button>
          </Link>
          <Link href="/philosophy" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full sm:w-64 h-14 md:h-16 text-base md:text-lg font-bold rounded-2xl md:rounded-3xl border-primary/20 bg-background/50 backdrop-blur-xl hover:bg-primary/5 transition-all">
              {mounted ? t("nav.philosophy") : "Philosophy"}
            </Button>
          </Link>
        </div>

        {/* Vital Statistics */}
        <div className="animate-reveal delay-300 pt-8 md:pt-16 flex justify-center w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 p-6 md:p-10 rounded-3xl md:rounded-[3rem] neural-glass border-primary/10 shadow-2xl w-full max-w-4xl">
            {[
              { icon: Users, value: "500+", label: mounted ? t("hero.stats.nodes") : "Nodes", color: "text-blue-500" },
              { icon: Target, value: "99.9%", label: mounted ? t("hero.stats.accuracy") : "Accuracy", color: "text-green-500" },
              { icon: TrendingUp, value: "$50M+", label: mounted ? t("hero.stats.value") : "Value", color: "text-primary" }
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2 group">
                <div className={cn("h-10 w-10 md:h-12 md:w-12 rounded-xl md:rounded-2xl bg-background/50 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-300", stat.color)}>
                  <stat.icon size={20} className="md:size-6" />
                </div>
                <div className="space-y-0.5">
                  <p className="text-xl md:text-3xl font-black tracking-tighter">{stat.value}</p>
                  <p className="text-[8px] md:text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};