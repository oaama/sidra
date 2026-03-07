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
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-20 space-y-4">
          <h2 className="text-xs font-bold uppercase tracking-widest text-primary">Manifesto</h2>
          <p className="text-4xl font-headline font-bold text-foreground sm:text-5xl">
            {t("manifesto.title")}
          </p>
          <p className="text-xl text-muted-foreground leading-relaxed font-light">
            {t("manifesto.content")}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <Card key={i} className="border-none bg-background shadow-sm hover-lift overflow-hidden group">
              <CardContent className="p-8 space-y-4">
                <div className="h-12 w-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                  <v.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-foreground">
                  {v.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {v.desc}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};