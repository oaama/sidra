"use client";

import React, { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Button } from "@/components/ui/button";
import { ArrowRight, TreeDeciduous } from "lucide-react";
import Link from "next/link";

export const Hero = () => {
  const { t, language, dir } = useLanguage();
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
    if (!isInView) {
      setDisplayText("");
      return;
    }

    setDisplayText("");
    let i = 0;
    const speed = 40;
    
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
    <section ref={containerRef} className="relative min-h-[95vh] flex items-center justify-center overflow-hidden bg-background">
      {/* عناصر زخرفية خلفية */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.08),transparent_70%)] animate-pulse-soft" />
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://picsum.photos/seed/sidra-texture/1920/1080')] opacity-[0.03] pointer-events-none grayscale" />
      
      <div className="container relative z-10 mx-auto px-6 text-center space-y-16">
        <div className="flex justify-center">
           <div className="p-4 bg-primary/5 rounded-[2.5rem] border border-primary/10 shadow-inner group">
             <TreeDeciduous className="h-12 w-12 text-primary animate-growth" />
           </div>
        </div>

        <div className="space-y-8">
          <h1 className="animate-reveal font-headline text-5xl font-bold tracking-tight text-foreground sm:text-7xl lg:text-9xl leading-[1.05] drop-shadow-sm">
            {title}
          </h1>
          
          <div className="min-h-[6rem] flex items-center justify-center">
            <p className="text-xl sm:text-3xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light">
              {displayText}
              <span className="inline-block w-[2px] h-8 bg-primary/40 ml-2 animate-pulse align-middle" />
            </p>
          </div>
        </div>
        
        <div className="animate-reveal delay-200 flex flex-col sm:flex-row items-center justify-center gap-8 pt-10">
          <Link href="/register" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-80 h-20 text-xl font-bold rounded-[2.5rem] shadow-2xl hover-lift bg-primary hover:bg-primary/90 group">
              {t("hero.cta")}
              <ArrowRight className="ml-3 h-7 w-7 transition-transform group-hover:translate-x-2 rtl:rotate-180 rtl:group-hover:-translate-x-2" />
            </Button>
          </Link>
          <Link href="/philosophy" className="w-full sm:w-auto">
            <Button variant="ghost" size="lg" className="w-full sm:w-80 h-20 text-xl font-bold rounded-[2.5rem] border border-primary/10 hover:bg-primary/5">
              {t("nav.philosophy")}
            </Button>
          </Link>
        </div>
      </div>

      {/* لمسة فنية سفلية */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
        <div className="h-10 w-[2px] bg-primary rounded-full" />
      </div>
    </section>
  );
};
