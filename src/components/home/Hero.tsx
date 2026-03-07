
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

  // وضوح نقطة المركز (رفعناها للأعلى قليلاً لتكون خلف التكست)
  const centerX = 720;
  const centerY = 350; // كانت 450

  useEffect(() => {
    setMounted(true);
    // توليد النقاط عشوائياً فقط في المتصفح لتجنب خطأ الـ Hydration
    const dots = [...Array(15)].map((_, i) => ({
      cx: `${10 + (i * 7) % 80}%`,
      cy: `${10 + (i * 13) % 60}%`,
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
    <section ref={containerRef} className="relative min-h-[110vh] flex items-center justify-center overflow-hidden bg-background py-12 md:py-20 px-4">
      {/* --- الطبقات التجميلية للخلفية --- */}
      
      {/* 1. الشبكة العصبية الكلية */}
      <div className="absolute inset-0 z-0 opacity-[0.08] dark:opacity-[0.12]" 
           style={{ backgroundImage: 'radial-gradient(circle, hsl(var(--primary)) 1.5px, transparent 1.5px)', backgroundSize: '40px 40px' }} />

      {/* 2. هالات ضوئية عملاقة */}
      <div className="absolute top-[5%] -left-[10%] w-[60rem] h-[60rem] bg-primary/10 rounded-full blur-[150px] animate-pulse-soft" />
      <div className="absolute bottom-[10%] -right-[10%] w-[60rem] h-[60rem] bg-secondary/15 rounded-full blur-[150px] animate-pulse-soft delay-2000" />
      
      {/* 3. المسارات الضوئية اللولبية (SVG Animated) */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-start justify-center overflow-hidden pt-20">
        <svg className="w-[180%] h-[180%] md:w-[140%] md:h-[140%] opacity-[0.7] dark:opacity-[0.8] scale-110" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="spiral-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0" />
              <stop offset="50%" stopColor="hsl(var(--primary))" stopOpacity="1" />
              <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0" />
            </linearGradient>
            <filter id="neural-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="15" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
          
          {/* هالة ضوئية مركزية تماماً خلف النص */}
          <circle cx={centerX} cy={centerY} r="250" fill="hsl(var(--primary))" opacity="0.15" filter="url(#neural-glow)" className="animate-pulse" />

          {/* مسارات لولبية متمركزة خلف النص */}
          <g className="animate-[spin_45s_linear_infinite] origin-[720px_350px] opacity-70">
             {/* لولب 1 */}
             <path d={`M${centerX},${centerY} C900,50 1200,200 1400,350 S1200,700 ${centerX},${centerY} S200,50 40,350 S200,700 ${centerX},${centerY}`} 
                   fill="none" stroke="url(#spiral-grad)" strokeWidth="4" filter="url(#neural-glow)" />
             {/* لولب 2 */}
             <path d={`M${centerX},${centerY} C540,700 240,500 40,350 S240,-50 ${centerX},${centerY} S1240,700 1400,350 S1240,-50 ${centerX},${centerY}`} 
                   fill="none" stroke="url(#spiral-grad)" strokeWidth="3" opacity="0.6" />
          </g>

          {/* مسارات نابضة إضافية للعمق البصري */}
          <g className="animate-[spin_70s_linear_infinite_reverse] origin-[720px_350px] opacity-40">
             <circle cx={centerX} cy={centerY} r="320" fill="none" stroke="url(#spiral-grad)" strokeWidth="1.5" strokeDasharray="15 30" />
             <circle cx={centerX} cy={centerY} r="480" fill="none" stroke="url(#spiral-grad)" strokeWidth="1" strokeDasharray="10 20" />
          </g>

          {/* نقاط بيانات سابحة */}
          {mounted && randomDots.map((dot, i) => (
            <circle 
              key={i}
              r={2}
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

      {/* --- المحتوى الرئيسي --- */}
      <div className="container relative z-10 mx-auto text-center space-y-12 md:space-y-20">
        <div className="space-y-6 md:space-y-10">
          <div className="inline-flex items-center gap-2 md:gap-3 px-4 md:px-8 py-2 md:py-3 rounded-full bg-primary/10 border border-primary/20 text-[9px] md:text-[12px] font-black uppercase tracking-[0.3em] md:tracking-[0.5em] text-primary animate-reveal shadow-xl backdrop-blur-md mx-auto">
            <Zap size={14} className="animate-pulse" />
            Neural Intelligence Hub
          </div>
          
          <div className="relative inline-block px-4">
            <h1 className={cn(
              "font-alexandria font-bold tracking-tighter leading-[0.85] text-shimmer-luxury",
              "text-[clamp(3rem,16vw,11rem)] relative z-10"
            )}>
              {mounted ? t("hero.title") : "SIDRA"}
            </h1>
            {/* لمعة خلف العنوان لزيادة الوضوح */}
            <div className="absolute inset-0 bg-primary/20 blur-[100px] -z-10 rounded-full scale-125 opacity-60 animate-pulse-soft" />
          </div>
          
          <div className="min-h-[4rem] md:min-h-[6rem] max-w-5xl mx-auto px-6">
            <p className="text-[clamp(1rem,2.5vw,1.7rem)] text-foreground/90 leading-relaxed font-bold italic">
              {displayText}
              <span className="inline-block w-[3px] md:w-[5px] h-[1.1em] bg-primary/70 mx-1 animate-pulse align-middle" />
            </p>
          </div>
        </div>
        
        <div className="animate-reveal delay-300 flex flex-col sm:flex-row items-center justify-center gap-6 md:gap-10 px-6">
          <Link href="/register" className="w-full sm:w-auto">
            <Button size="lg" className="w-full sm:w-80 md:w-96 h-16 md:h-24 text-sm md:text-base font-black uppercase tracking-widest rounded-2xl md:rounded-[3rem] shadow-2xl hover:scale-[1.05] active:scale-[0.98] transition-all bg-primary group overflow-hidden relative border-none">
              <span className="relative z-10 flex items-center justify-center gap-4">
                {mounted ? t("hero.cta") : "Initialize"}
                <ArrowRight className={cn("h-6 w-6 transition-transform group-hover:translate-x-2", dir === "rtl" && "rotate-180 group-hover:-translate-x-2")} />
              </span>
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_infinite]" />
            </Button>
          </Link>
          <Link href="/philosophy" className="w-full sm:w-auto">
            <Button variant="outline" size="lg" className="w-full sm:w-80 md:w-96 h-16 md:h-24 text-sm md:text-base font-black uppercase tracking-widest rounded-2xl md:rounded-[3rem] border-primary/30 backdrop-blur-2xl hover:bg-primary/5 transition-all shadow-xl">
              {mounted ? t("nav.philosophy") : "Philosophy"}
            </Button>
          </Link>
        </div>

        {/* شبكة الإحصائيات الفاخرة - ريسبونسف بالكامل */}
        <div className="animate-reveal delay-500 pt-16 md:pt-32 flex justify-center px-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-16 p-8 md:p-20 rounded-[3rem] md:rounded-[5rem] neural-glass border-primary/20 shadow-3xl w-full max-w-6xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            {[
              { icon: Users, value: "500+", label: mounted ? t("hero.stats.nodes") : "Nodes", color: "text-blue-500" },
              { icon: Target, value: "99.9%", label: mounted ? t("hero.stats.accuracy") : "Accuracy", color: "text-green-500" },
              { icon: TrendingUp, value: "$50M+", label: mounted ? t("hero.stats.value") : "Value", color: "text-primary" }
            ].map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center gap-4 md:gap-6 group/stat relative z-10">
                <div className={cn("h-14 w-14 md:h-20 md:w-20 rounded-[1.5rem] md:rounded-[2.5rem] bg-background/90 flex items-center justify-center shadow-xl group-hover/stat:scale-110 group-hover/stat:rotate-6 transition-all duration-700 border border-primary/10", stat.color)}>
                  <stat.icon className="size-8 md:size-10" />
                </div>
                <div className="space-y-1 md:space-y-3">
                  <p className="text-3xl md:text-5xl font-black tracking-tighter text-foreground">{stat.value}</p>
                  <p className="text-[10px] md:text-[12px] font-black uppercase tracking-[0.3em] text-muted-foreground/80">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
