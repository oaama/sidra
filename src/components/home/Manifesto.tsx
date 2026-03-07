"use client";

import React from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { TreeDeciduous, Shield, Zap, Cpu, ArrowUpRight } from "lucide-react";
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
    <section className="bg-muted/30 py-24 sm:py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="mx-auto max-w-3xl lg:text-center space-y-6">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-primary">The SIDRA Agency</h2>
          <p className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl leading-tight animate-reveal">
            {t("manifesto.title")}
          </p>
          <p className="mt-6 text-xl leading-relaxed text-muted-foreground font-light animate-reveal delay-100">
            {t("manifesto.content")}
          </p>
        </div>
        
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Card key={i} className="glass-card hover-lift border-none group cursor-default animate-reveal" style={{ animationDelay: `${200 + i * 100}ms` }}>
                <CardContent className="pt-8 text-center space-y-4">
                  <div className="mx-auto h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                    <v.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground">
                    {v.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {v.desc}
                  </p>
                  <div className="pt-4 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ArrowUpRight className="h-5 w-5 text-primary" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
