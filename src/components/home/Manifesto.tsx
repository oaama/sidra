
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
    <section className="py-20 md:py-48 bg-secondary/30 relative overflow-hidden" dir={dir}>
      <div className="absolute top-0 right-0 w-[20rem] md:w-[40rem] h-[20rem] md:h-[40rem] bg-primary/5 rounded-full blur-[80px] md:blur-[140px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[20rem] md:w-[40rem] h-[20rem] md:h-[40rem] bg-secondary/10 rounded-full blur-[80px] md:blur-[140px] translate-y-1/2 -translate-x-1/2" />
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-32 items-center mb-20 md:mb-40">
          <div className="space-y-6 md:space-y-10 order-2 lg:order-1">
            <div className="inline-flex items-center gap-3 md:gap-4 px-4 md:px-6 py-2 md:py-2.5 rounded-full bg-primary/10 text-primary text-[10px] md:text-[12px] font-bold uppercase tracking-[0.2em] md:tracking-[0.4em] shadow-inner">
               <TreeDeciduous size={14} className="md:size-4 animate-growth" />
               {t("nav.philosophy")}
            </div>
            <h2 className="text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-headline font-bold text-foreground leading-tight">
              {t("manifesto.title")}
            </h2>
            <p className="text-lg md:text-2xl text-muted-foreground leading-relaxed font-light max-w-2xl border-l-4 border-primary/20 pl-4 md:pl-8 rtl:border-l-0 rtl:border-r-4 rtl:pr-4 md:rtl:pr-8">
              {t("manifesto.content")}
            </p>
          </div>
          
          <div className="relative h-[400px] md:h-[700px] w-full rounded-[2rem] md:rounded-[4rem] overflow-hidden shadow-2xl group border border-primary/5 order-1 lg:order-2">
            <Image 
              src={manifestoImage?.imageUrl || ""} 
              alt={manifestoImage?.description || ""} 
              fill 
              className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
              data-ai-hint={manifestoImage?.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-60" />
            <div className="absolute bottom-6 md:bottom-12 left-6 md:left-12 right-6 md:right-12 p-4 md:p-8 bg-white/10 backdrop-blur-md rounded-2xl md:rounded-3xl border border-white/20">
              <p className="text-white font-headline text-lg md:text-xl italic">"Intelligence is the resolution of uncertainty."</p>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-12">
          {values.map((v, i) => (
            <Card key={i} className="border-none bg-background shadow-xl md:shadow-2xl rounded-[2rem] md:rounded-[3.5rem] hover-lift overflow-hidden group">
              <CardContent className="p-8 md:p-14 space-y-6 md:space-y-10">
                <div className="h-16 w-16 md:h-24 md:w-24 rounded-[1.5rem] md:rounded-[2rem] bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-700 shadow-inner">
                  <v.icon className="h-8 w-8 md:h-12 md:w-12" />
                </div>
                <div className="space-y-4 md:space-y-6">
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {v.title}
                  </h3>
                  <p className="text-base md:text-lg text-muted-foreground leading-relaxed font-medium">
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
