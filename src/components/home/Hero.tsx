
"use client";

import React, { useState, useEffect, useRef } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";

export const Hero = () => {
  const { t, language } = useLanguage();
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-bg");
  const subtitle = t("hero.subtitle");
  
  const [displayText, setDisplayText] = useState("");
  const [isInView, setIsInView] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // استخدام Intersection Observer لمراقبة ظهور القسم
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // تحديث الحالة عند الدخول أو الخروج من نطاق الرؤية
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.2 } // تشغيل التأثير عندما يظهر 20% من القسم
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // إذا لم يكن القسم في نطاق الرؤية، قم بتصفير النص ليكون جاهزاً للإعادة
    if (!isInView) {
      setDisplayText("");
      return;
    }

    // إعادة ضبط وبدء تأثير الكتابة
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
    <div ref={containerRef} className="relative overflow-hidden bg-background pt-24 pb-16 sm:pt-32 sm:pb-24">
      {/* Decorative Blur - Dynamic Background Pulse */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-primary/5 blur-[120px] rounded-full -z-10 animate-pulse-soft" />
      
      <div className="container mx-auto px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center space-y-12">
          
          {/* Main Title with Staggered Entrance and Float */}
          <div className="space-y-6">
            <h1 className="animate-reveal delay-100 font-headline text-5xl font-bold tracking-tight text-foreground sm:text-7xl lg:text-8xl leading-[1.05] animate-float">
              {t("hero.title")}
            </h1>
            
            <div className="min-h-[5rem] flex items-center justify-center">
              <p className="text-xl sm:text-2xl leading-relaxed text-muted-foreground max-w-2xl mx-auto font-medium relative">
                {displayText}
                <span className="inline-block w-0.5 h-6 bg-primary ml-1 animate-pulse align-middle" aria-hidden="true" />
              </p>
            </div>
          </div>
          
          {/* CTA Buttons with Lift Effect */}
          <div className="animate-reveal delay-300 mt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link href="/register" className="w-full sm:w-auto">
              <Button size="lg" className="w-full bg-primary hover:bg-primary/90 px-12 py-8 text-xl rounded-3xl shadow-2xl hover-lift group">
                {t("hero.cta")}
                <ArrowRight className="ml-3 h-6 w-6 transition-transform group-hover:translate-x-2 rtl:group-hover:-translate-x-2" />
              </Button>
            </Link>
            <Link href="/philosophy" className="w-full sm:w-auto">
              <Button variant="ghost" size="lg" className="w-full text-xl font-bold rounded-3xl px-12 py-8 hover:bg-primary/5">
                {t("nav.philosophy")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
      
      {/* Hero Image Section with Enhanced Shadows and Floating Stats */}
      <div className="mt-20 sm:mt-32 container mx-auto px-6 max-w-7xl">
        <div className="animate-reveal delay-400 relative overflow-hidden rounded-[3rem] bg-muted shadow-[0_40px_100px_-20px_rgba(0,0,0,0.2)] border border-primary/10">
          <Image
            src={heroImage?.imageUrl || ""}
            alt={heroImage?.description || ""}
            width={1920}
            height={1080}
            className="aspect-[21/9] w-full object-cover transition-transform duration-1000 hover:scale-105"
            data-ai-hint={heroImage?.imageHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
          
          {/* Floating Stats with individual animation delays */}
          <div className="absolute bottom-12 left-0 right-0 flex flex-wrap justify-center gap-6 md:gap-12 px-6">
            {[
              { label: "Neural Speed", val: "2.4ms", delay: "animate-float" },
              { label: "Global Nodes", val: "1.2k+", delay: "animate-float-delayed" },
              { label: "Accuracy", val: "99.9%", delay: "animate-float" }
            ].map((stat, i) => (
              <div key={i} className={`${stat.delay} glass-card px-8 py-5 rounded-3xl shadow-2xl border-white/30`}>
                <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-2">{stat.label}</p>
                <p className="text-3xl font-bold text-foreground tabular-nums">{stat.val}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
