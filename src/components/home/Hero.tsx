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
    const speed = 30;
    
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
    <section ref={containerRef} className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-background">
      {/* Subtle Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.03),transparent_70%)]" />
      
      <div className="container relative z-10 mx-auto px-6 text-center space-y-10">
        <div className="space-y-6">
          <h1 className="animate-reveal font-headline text-5xl font-bold tracking-tight text-foreground sm:text-7xl lg:text-8xl leading-tight">
            {t("hero.title")}
          </h1>
          
          <div className="min-h-[4rem] flex items-center justify-center">
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {displayText}
              <span className="inline-block w-[2px] h-5 bg-primary/40 ml-1 animate-pulse align-middle" />
            </p>
          </div>
        </div>
        
        <div className="animate-reveal delay-200 flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link href="/register" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-64 h-14 text-base font-bold rounded-full shadow-lg hover-lift">
              {t("hero.cta")}
              <ArrowRight className="ml-2 h-5 w-5 rtl:rotate-180" />
            </Button>
          </Link>
          <Link href="/philosophy" className="w-full sm:w-auto">
            <Button variant="ghost" size="lg" className="w-full sm:w-64 h-14 text-base font-bold rounded-full">
              {t("nav.philosophy")}
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};