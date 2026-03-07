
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
    <section ref={containerRef} className="relative min-h-[90vh] md:min-h-[95vh] flex items-center justify-center overflow-hidden bg-background py-20 px-4">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)/0.12),transparent_70%)] animate-pulse-soft" />
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://picsum.photos/seed/sidra-texture/1920/1080')] opacity-[0.04] pointer-events-none grayscale" />
      
      <div className="container relative z-10 mx-auto text-center space-y-10 md:space-y-16">
        <div className="flex justify-center">
           <div className="p-4 md:p-6 bg-primary/5 rounded-[2rem] md:rounded-[3rem] border border-primary/10 shadow-inner group hover:bg-primary/10 transition-colors duration-500">
             <TreeDeciduous className="h-10 w-10 md:h-16 md:w-16 text-primary animate-growth" />
           </div>
        </div>

        <div className="space-y-6 md:space-y-10">
          <h1 className="animate-reveal font-headline text-3xl sm:text-5xl md:text-7xl lg:text-9xl font-bold tracking-tight text-foreground leading-[1.1] md:leading-[1.05] drop-shadow-sm max-w-6xl mx-auto">
            {title}
          </h1>
          
          <div className="min-h-[4rem] md:min-h-[6rem] flex items-center justify-center">
            <p className="text-base sm:text-xl md:text-3xl text-muted-foreground max-w-4xl mx-auto leading-relaxed font-light px-4">
              {displayText}
              <span className="inline-block w-[2px] h-6 md:h-8 bg-primary/40 ml-2 animate-pulse align-middle" />
            </p>
          </div>
        </div>
        
        <div className="animate-reveal delay-300 flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-8 pt-6 md:pt-12 px-4">
          <Link href="/register" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-80 h-16 md:h-20 text-lg md:text-xl font-bold rounded-2xl md:rounded-[2.5rem] shadow-2xl hover-lift bg-primary hover:bg-primary/90 group">
              {t("hero.cta")}
              <ArrowRight className="ml-3 h-5 w-5 md:h-7 md:w-7 transition-transform group-hover:translate-x-2 rtl:rotate-180 rtl:group-hover:-translate-x-2" />
            </Button>
          </Link>
          <Link href="/philosophy" className="w-full sm:w-auto">
            <Button variant="ghost" size="lg" className="w-full sm:w-80 h-16 md:h-20 text-lg md:text-xl font-bold rounded-2xl md:rounded-[2.5rem] border border-primary/10 hover:bg-primary/5">
              {t("nav.philosophy")}
            </Button>
          </Link>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce opacity-30 hidden sm:block">
        <div className="h-8 md:h-12 w-[2px] bg-primary rounded-full shadow-[0_0_10px_hsl(var(--primary))]" />
      </div>
    </section>
  );
};
