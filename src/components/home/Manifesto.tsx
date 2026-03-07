"use client";

import React from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { TreeDeciduous, Shield, Zap, Cpu } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const Manifesto = () => {
  const { t } = useLanguage();

  const values = [
    { icon: TreeDeciduous, title: t("manifesto.values.resilience"), desc: t("manifesto.values.resilience_desc") },
    { icon: Cpu, title: t("manifesto.values.efficiency"), desc: t("manifesto.values.efficiency_desc") },
    { icon: Shield, title: t("manifesto.values.integrity"), desc: t("manifesto.values.integrity_desc") },
    { icon: Zap, title: t("manifesto.values.velocity"), desc: t("manifesto.values.velocity_desc") }
  ];

  return (
    <section className="py-32 bg-secondary/20 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-24 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-[0.2em]">
             <TreeDeciduous size={12} />
             Manifesto
          </div>
          <h2 className="text-4xl font-headline font-bold text-foreground sm:text-6xl leading-tight">
            {t("manifesto.title")}
          </h2>
          <p className="text-2xl text-muted-foreground leading-relaxed font-light max-w-3xl">
            {t("manifesto.content")}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, i) => (
            <Card key={i} className="border-none bg-background shadow-xl rounded-[2.5rem] hover-lift overflow-hidden group">
              <CardContent className="p-10 space-y-6">
                <div className="h-16 w-16 rounded-2xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-inner">
                  <v.icon className="h-8 w-8" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {v.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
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