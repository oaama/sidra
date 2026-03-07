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
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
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
    if (!isInView || !subtitle) {
      setDisplayText("");
      return;
    }

    setDisplayText("");
    let i = 0;
    const speed = 35;
    
    const typingInterval = setInterval(() => {
      if (subtitle && i < subtitle.length) {
        setDisplayText(subtitle.substring(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, speed);

    return () => clearInterval(typingInterval);
  }, [subtitle, language, isInView]);

  return (
    <section ref={containerRef} className="relative min-h-[95vh] flex items-center justify-center overflow-hidden bg-background py-20 px-4 md:px-8">
      {/* Background decoration - Neural Mesh Feel */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.08),transparent_80%)] animate-pulse-soft" />
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://picsum.photos/seed/sidra-texture/1920/1080')] opacity-[0.03] pointer-events-none grayscale contrast-125" />
      
      {/* Ambient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px] -z-10 animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/3 rounded-full blur-[120px] -z-10 animate-float delay-300" />
      
      <div className="container relative z-10 mx-auto text-center space-y-12 md:space-y-16">
        <div className="space-y-6 md:space-y-10">
          <div className="animate-reveal">
            <h1 className={cn(
              "font-alexandria font-bold tracking-tighter leading-tight max-w-none mx-auto whitespace-nowrap px-4",
              "text-3xl sm:text-5xl md:text-6xl lg:text-[5rem] xl:text-[6rem]", 
              "text-shimmer-luxury animate-float"
            )}>
              {title}
            </h1>
          </div>
          
          <div className="min-h-[5rem] md:min-h-[7rem] flex items-center justify-center max-w-4xl mx-auto pt-4 px-4">
            <p className="text-lg sm:text-xl md:text-3xl text-muted-foreground/80 leading-relaxed font-light tracking-wide">
              {displayText}
              <span className="inline-block w-[3px] h-8 md:h-10 bg-primary/30 mx-2 animate-pulse align-middle" />
            </p>
          </div>
        </div>
        
        <div className="animate-reveal delay-300 flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-10 pt-10 px-4">
          <Link href="/register" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-80 h-18 md:h-22 text-xl md:text-2xl font-bold rounded-3xl md:rounded-[3rem] shadow-2xl hover-lift bg-primary hover:bg-primary/90 group relative overflow-hidden">
              <span className="relative z-10 flex items-center justify-center gap-4">
                {t("hero.cta")}
                <ArrowRight className="h-6 w-6 md:h-8 md:w-8 transition-transform group-hover:translate-x-3 rtl:rotate-180 rtl:group-hover:-translate-x-3" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_infinite]" />
            </Button>
          </Link>
          <Link href="/philosophy" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full sm:w-80 h-18 md:h-22 text-xl md:text-2xl font-bold rounded-3xl md:rounded-[3rem] border-primary/20 bg-background/50 backdrop-blur-xl hover:bg-primary/5 hover:border-primary/40 transition-all">
              {t("nav.philosophy")}
            </Button>
          </Link>
        </div>

        {/* Dynamic Social Proof Statistics */}
        <div className="animate-reveal delay-300 pt-16 flex justify-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12 p-6 md:p-10 rounded-[2.5rem] neural-glass border-primary/20 shadow-2xl w-full max-w-5xl">
            {[
              { icon: Users, value: "500+", label: t("hero.stats.nodes"), color: "text-blue-500" },
              { icon: Target, value: "99.9%", label: t("hero.stats.accuracy"), color: "text-green-500" },
              { icon: TrendingUp, value: "$50M+", label: t("hero.stats.value"), color: "text-primary" }
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center gap-3 group">
                <div className={cn("h-12 w-12 rounded-2xl bg-background/50 flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform duration-500", stat.color)}>
                  <stat.icon size={24} />
                </div>
                <div className="space-y-1">
                  <p className="text-3xl md:text-4xl font-black tracking-tight">{stat.value}</p>
                  <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground/80">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-40 hidden sm:block">
        <div className="h-10 md:h-14 w-[2px] bg-gradient-to-b from-primary to-transparent rounded-full shadow-[0_0_12px_hsl(var(--primary))]" />
      </div>
    </section>
  );
};
