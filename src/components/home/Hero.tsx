"use client";

import React, { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export const Hero = () => {
  const { t, language } = useLanguage();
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
    if (!isInView) {
      setDisplayText("");
      return;
    }

    setDisplayText("");
    let i = 0;
    const speed = 35;
    
    const typingInterval = setInterval(() => {
      if (i < subtitle.length) {
        setDisplayText(subtitle.substring(0, i + 1));
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, speed);

    return () => clearInterval(typingInterval);
  }, [subtitle, language, isInView]);

  return (
    <section ref={containerRef} className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-background">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.04),transparent_70%)]" />
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://picsum.photos/seed/texture/1920/1080')] opacity-[0.02] pointer-events-none" />
      
      <div className="container relative z-10 mx-auto px-6 text-center space-y-12">
        <div className="space-y-8">
          <h1 className="animate-reveal font-headline text-5xl font-bold tracking-tight text-foreground sm:text-7xl lg:text-8xl leading-tight">
            {t("hero.title")}
          </h1>
          
          <div className="min-h-[5rem] flex items-center justify-center">
            <p className="text-xl sm:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-medium">
              {displayText}
              <span className="inline-block w-[2px] h-6 bg-primary/50 ml-1 animate-pulse align-middle" />
            </p>
          </div>
        </div>
        
        <div className="animate-reveal delay-200 flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
          <Link href="/register" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-72 h-16 text-lg font-bold rounded-[2rem] shadow-2xl hover-lift bg-primary hover:bg-primary/90">
              {t("hero.cta")}
              <ArrowRight className="ml-3 h-6 w-6 rtl:rotate-180 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <Link href="/philosophy" className="w-full sm:w-auto">
            <Button variant="ghost" size="lg" className="w-full sm:w-72 h-16 text-lg font-bold rounded-[2rem] border border-primary/10 hover:bg-primary/5">
              {t("nav.philosophy")}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};