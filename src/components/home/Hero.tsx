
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
  const [randomDots, setRandomDots] = useState<{cx: string, cy: string, delay: string, duration: string}[]>([]);

  useEffect(() => {
    setMounted(true);
    // توليد النقاط عشوائياً فقط في المتصفح لتجنب خطأ الـ Hydration
    const dots = [...Array(15)].map((_, i) => ({
      cx: `${10 + (i * 7) % 80}%`,
      cy: `${20 + (i * 13) % 60}%`,
      delay: `${i * 0.4}s`,
      duration: `${3 + i % 3}s`
    }));
    setRandomDots(dots);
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
    }, 25);

    return () => clearInterval(typingInterval);
  }, [mounted, language, t]);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background py-20 px-4">
      {/* --- الطبقات التجميلية للخلفية --- */}
      
      {/* 1. الشبكة العصبية الكلية */}
      <div className="absolute inset-0 z-0 opacity-[0.1] dark:opacity-[0.15]" 
           style={{ backgroundImage: 'radial-gradient(circle, hsl(var(--primary)) 1.5px, transparent 1.5px)', backgroundSize: '50px 50px' }} />

      {/* 2. هالات ضوئية عملاقة */}
      <div className="absolute -top-[10%] -left-[10%] w-[80rem] h-[80rem] bg-primary/10 rounded-full blur-[150px] animate-pulse-soft" />
      <div className="absolute -bottom-[10%] -right-[10%] w-[80rem] h-[80rem] bg-secondary/15 rounded-full blur-[150px] animate-pulse-soft delay-2000" />
      
      {/* 3. المسارات الضوئية اللولبية (SVG Animated) - خلفية تماماً */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center overflow-hidden">
        <svg className="w-[150%] h-[150%] opacity-[0.6] dark:opacity-[0.7] scale-125" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="spiral-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0" />
              <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="1" />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            </linearGradient>
            <filter id="neural-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="12" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
          
          {/* مسارات لولبية متمركزة تماماً خلف النص */}
          <g className="animate-[spin_40s_linear_infinite] origin-center opacity-60">
             {/* لولب 1 */}
             <path d="M720,450 C900,100 1200,300 1400,450 S1200,800 720,450 S200,100 40,450 S200,800 720,450" fill="none" stroke="url(#spiral-grad)" strokeWidth="3" filter="url(#neural-glow)" />
             {/* لولب 2 (معكوس) */}
             <path d="M720,450 C540,800 240,600 40,450 S240,100 720,450 S1240,800 1400,450 S1240,100 720,450" fill="none" stroke="url(#spiral-grad)" strokeWidth="2.5" opacity="0.6" />
          </g>

          {/* مسارات نابضة إضافية للعمق البصري */}
          <g className="animate-[spin_60s_linear_infinite_reverse] origin-center opacity-30">
             <path d="M720,450 m-300,0 a300,300 0 1,0 600,0 a300,300 0 1,0 -600,0" fill="none" stroke="url(#spiral-grad)" strokeWidth="1.5" strokeDasharray="10 20" />
             <path d="M720,450 m-450,0 a450,450 0 1,0 900,0 a450,450 0 1,0 -900,0" fill="none" stroke="url(#spiral-grad)" strokeWidth="1" strokeDasharray="5 15" />
          </g>

          {/* نقاط بيانات سابحة */}
          {mounted && randomDots.map((dot, i) => (
            <circle 
              key={i}
              r={1.5}
              fill="hsl(var(--primary))"
              className="animate-ping"
              style={{
                cx: dot.cx,
                cy: dot.cy,
                animationDelay: dot.delay,
                animationDuration: dot.duration
              }}
            />
          ))}
        </svg>
      </div>

      {/* 4. تأثير الهالة المركزية لتركيز النظر خلف النص تماماً */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,hsl(var(--primary)_/_0.15)_0%,transparent_50%)] z-0" />

      {/* --- المحتوى الرئيسي - أمام الخلفية --- */}
      <div className="container relative z-10 mx-auto text-center space-y-16">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-primary/10 border border-primary/20 text-[10px] md:text-[12px] font-black uppercase tracking-[0.4em] text-primary animate-reveal shadow-2xl backdrop-blur-md mx-auto">
            <Zap size={16} className="animate-pulse" />
            Neural Intelligence Hub
          </div>
          
          <div className="relative inline-block">
            <h1 className={cn(
              "font-alexandria font-bold tracking-tighter leading-[0.9] text-shimmer-luxury",
              "text-[clamp(3.5rem,18vw,12rem)] relative z-10"
            )}>
              {mounted ? t("hero.title") : "SIDRA"}
            </h1>
            {/* لمعة خلف العنوان لزيادة الوضوح والجمال وتأكيد أن الخطوط وراءه */}
            <div className="absolute inset-0 bg-primary/25 blur-[120px] -z-10 rounded-full scale-150 opacity-70 animate-pulse-soft" />
          </div>
          
          <div className="min-h-[5rem] max-w-5xl mx-auto px-6">
            <p className="text-[clamp(1.2rem,3vw,1.85rem)] text-foreground/90 leading-relaxed font-bold italic">
              {displayText}
              <span className="inline-block w-[4px] h-[1.2em] bg-primary/70 mx-1 animate-pulse align-middle" />
            </p>
          </div>
        </div>
        
        <div className="animate-reveal delay-300 flex flex-col sm:flex-row items-center justify-center gap-8">
          <Link href="/register" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-96 h-20 md:h-24 text-base font-black uppercase tracking-widest rounded-3xl md:rounded-[3rem] shadow-3xl hover:scale-[1.08] active:scale-[0.95] transition-all bg-primary group overflow-hidden relative border-none">
              <span className="relative z-10 flex items-center justify-center gap-5">
                {mounted ? t("hero.cta") : "Initialize"}
                <ArrowRight className={cn("h-7 w-7 transition-transform group-hover:translate-x-3", dir === "rtl" && "rotate-180 group-hover:-translate-x-3")} />
              </span>
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_infinite]" />
            </Button>
          </Link>
          <Link href="/philosophy" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full sm:w-96 h-20 md:h-24 text-base font-black uppercase tracking-widest rounded-3xl md:rounded-[3rem] border-primary/40 backdrop-blur-2xl hover:bg-primary/10 transition-all shadow-2xl">
              {mounted ? t("nav.philosophy") : "Philosophy"}
            </Button>
          </Link>
        </div>

        {/* شبكة الإحصائيات الفاخرة */}
        <div className="animate-reveal delay-500 pt-24 flex justify-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-20 p-14 md:p-20 rounded-[5rem] neural-glass border-primary/25 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.25)] w-full max-w-6xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-secondary/15 opacity-0 group-hover:opacity-100 transition-opacity duration-1500" />
            {[
              { icon: Users, value: "500+", label: mounted ? t("hero.stats.nodes") : "Nodes", color: "text-blue-500" },
              { icon: Target, value: "99.9%", label: mounted ? t("hero.stats.accuracy") : "Accuracy", color: "text-green-500" },
              { icon: TrendingUp, value: "$50M+", label: mounted ? t("hero.stats.value") : "Value", color: "text-primary" }
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center gap-6 group/stat relative z-10">
                <div className={cn("h-20 w-20 rounded-[2rem] bg-background/90 flex items-center justify-center shadow-3xl group-hover/stat:scale-125 group-hover/stat:rotate-12 transition-all duration-1000 border border-primary/15", stat.color)}>
                  <stat.icon size={36} />
                </div>
                <div className="space-y-3">
                  <p className="text-5xl font-black tracking-tighter text-foreground">{stat.value}</p>
                  <p className="text-[12px] font-black uppercase tracking-[0.4em] text-muted-foreground/90">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
