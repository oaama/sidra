
"use client";

import React from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { TreeDeciduous, Heart, Shield, Zap } from "lucide-react";

export const Manifesto = () => {
  const { t } = useLanguage();

  const values = [
    { icon: TreeDeciduous, title: "Resilience", desc: "Built to last across generations." },
    { icon: Heart, title: "Compassion", desc: "A platform focused on human growth." },
    { icon: Shield, title: "Integrity", desc: "Transparent, secure, and decentralized." },
    { icon: Zap, title: "Innovation", desc: "Leading the future of professional work." }
  ];

  return (
    <section className="bg-muted/30 py-24 sm:py-32">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-primary">Our Core</h2>
          <p className="mt-2 font-headline text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {t("manifesto.title")}
          </p>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            {t("manifesto.content")}
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
            {values.map((v) => (
              <div key={v.title} className="flex flex-col items-center text-center">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white shadow-lg">
                  <v.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <dt className="text-xl font-bold leading-7 text-foreground">
                  {v.title}
                </dt>
                <dd className="mt-1 flex flex-auto flex-col text-base leading-7 text-muted-foreground">
                  <p className="flex-auto">{v.desc}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};
