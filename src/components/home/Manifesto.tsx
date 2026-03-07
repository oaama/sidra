"use client";

import React from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { TreeDeciduous, Shield, Zap, Cpu, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export const Manifesto = () => {
  const { t } = useLanguage();

  const values = [
    { icon: TreeDeciduous, title: "Resilience", desc: "Rooted in biological intelligence to withstand digital entropy." },
    { icon: Cpu, title: "Efficiency", desc: "Algorithmic precision optimized for maximum neural throughput." },
    { icon: Shield, title: "Integrity", desc: "Absolute transparency in data ethics and decentralized governance." },
    { icon: Zap, title: "Velocity", desc: "Real-time synthesis of market signals for immediate brand growth." }
  ];

  return (
    <section className="bg-muted/30 py-24 sm:py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="mx-auto max-w-3xl lg:text-center space-y-6">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-primary">The Silicon Sidra</h2>
          <p className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl leading-tight">
            {t("manifesto.title")}
          </p>
          <p className="mt-6 text-xl leading-relaxed text-muted-foreground font-light">
            {t("manifesto.content")}
          </p>
        </div>
        
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Card key={i} className="glass-card hover-lift border-none group cursor-default">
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
