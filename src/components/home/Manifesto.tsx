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
    <section className="py-40 bg-secondary/30 relative overflow-hidden" dir={dir}>
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-32">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-primary/10 text-primary text-[11px] font-bold uppercase tracking-[0.3em] shadow-inner">
               <TreeDeciduous size={14} className="animate-growth" />
               {t("nav.philosophy")}
            </div>
            <h2 className="text-5xl font-headline font-bold text-foreground sm:text-7xl leading-tight">
              {t("manifesto.title")}
            </h2>
            <p className="text-2xl text-muted-foreground leading-relaxed font-light max-w-2xl">
              {t("manifesto.content")}
            </p>
          </div>
          
          <div className="relative h-[600px] w-full rounded-[3rem] overflow-hidden shadow-2xl group border border-primary/5">
            <Image 
              src={manifestoImage?.imageUrl || ""} 
              alt={manifestoImage?.description || ""} 
              fill 
              className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100"
              data-ai-hint={manifestoImage?.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent opacity-60" />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {values.map((v, i) => (
            <Card key={i} className="border-none bg-background/80 backdrop-blur-md shadow-xl rounded-[3rem] hover-lift overflow-hidden group">
              <CardContent className="p-12 space-y-8">
                <div className="h-20 w-20 rounded-3xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-700 shadow-inner">
                  <v.icon className="h-10 w-10" />
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {v.title}
                  </h3>
                  <p className="text-base text-muted-foreground leading-relaxed font-medium">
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
