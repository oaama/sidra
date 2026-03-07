"use client";

import React from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { TreeDeciduous, Shield, Zap, Cpu } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export const Manifesto = () => {
  const { t, dir } = useLanguage();
  const manifestoImage = PlaceHolderImages.find(img => img.id === "manifesto");

  const values = [
    { icon: TreeDeciduous, title: t("manifesto.values.resilience"), desc: t("manifesto.values.resilience_desc") },
    { icon: Cpu, title: t("manifesto.values.efficiency"), desc: t("manifesto.values.efficiency_desc") },
    { icon: Shield, title: t("manifesto.values.integrity"), desc: t("manifesto.values.integrity_desc") },
    { icon: Zap, title: t("manifesto.values.velocity"), desc: t("manifesto.values.velocity_desc") }
  ];

  return (
    <section className="py-16 md:py-32 bg-secondary/30 relative overflow-hidden" dir={dir}>
      <div className="absolute top-0 right-0 w-[20rem] md:w-[40rem] h-[20rem] md:h-[40rem] bg-primary/5 rounded-full blur-[80px] md:blur-[140px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[20rem] md:w-[40rem] h-[20rem] md:h-[40rem] bg-secondary/10 rounded-full blur-[80px] md:blur-[140px] translate-y-1/2 -translate-x-1/2" />
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24 items-center mb-16 md:mb-24">
          <div className="space-y-6 md:space-y-8 order-2 lg:order-1">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 text-primary text-[clamp(9px,1vw,11px)] font-bold uppercase tracking-[0.3em] shadow-inner">
               <TreeDeciduous size={14} className="animate-growth" />
               {t("nav.philosophy")}
            </div>
            <h2 className="text-[clamp(1.8rem,5vw,5rem)] font-headline font-bold text-foreground leading-tight">
              {t("manifesto.title")}
            </h2>
            <p className="text-[clamp(1rem,1.8vw,1.4rem)] text-muted-foreground leading-relaxed font-light max-w-2xl border-l-4 border-primary/20 pl-6 md:pl-8 rtl:border-l-0 rtl:border-r-4 rtl:pr-6 md:rtl:pr-8">
              {t("manifesto.content")}
            </p>
          </div>
          
          <div className="relative h-[300px] md:h-[550px] w-full rounded-[2rem] md:rounded-[3.5rem] overflow-hidden shadow-2xl group border border-primary/5 order-1 lg:order-2">
            <Image 
              src={manifestoImage?.imageUrl || ""} 
              alt={manifestoImage?.description || ""} 
              fill 
              className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
              data-ai-hint={manifestoImage?.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-60" />
            <div className="absolute bottom-6 md:bottom-10 left-6 md:left-10 right-6 md:right-10 p-5 md:p-8 bg-white/10 backdrop-blur-md rounded-2xl md:rounded-3xl border border-white/20">
              <p className="text-white font-headline text-sm md:text-lg italic leading-relaxed">"Intelligence is the resolution of uncertainty."</p>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {values.map((v, i) => (
            <Card key={i} className="border-none bg-background shadow-xl rounded-[2rem] md:rounded-[3rem] hover-lift overflow-hidden group">
              <CardContent className="p-8 md:p-10 space-y-6 md:space-y-8">
                <div className="h-16 w-16 md:h-20 md:w-20 rounded-[1.5rem] md:rounded-[1.8rem] bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-700 shadow-inner">
                  <v.icon className="h-8 w-8 md:h-10 md:w-10" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-[clamp(1.2rem,1.5vw,1.8rem)] font-bold text-foreground group-hover:text-primary transition-colors">
                    {v.title}
                  </h3>
                  <p className="text-[clamp(0.85rem,1vw,1rem)] text-muted-foreground leading-relaxed font-medium">
                    {v.desc}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
