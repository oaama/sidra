
"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Cpu, Network, Zap, Brain, Activity, Quote } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function PhilosophyPage() {
  const { t, dir } = useLanguage();
  const philImage = PlaceHolderImages.find(img => img.id === "manifesto");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <main className="min-h-screen flex flex-col" dir={dir}>
      <Navbar />
      <div className="flex-1 py-16 sm:py-24 bg-muted/5">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <header className="text-center mb-16 space-y-4">
              <div className="inline-block p-2 px-4 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest mb-4 animate-reveal">
                {mounted ? "The Neural Matrix" : ""}
              </div>
              <h1 className="text-5xl md:text-6xl font-headline font-bold text-primary mb-4 leading-tight animate-reveal delay-100">
                {mounted ? t("philosophy.title") : ""}
              </h1>
              <p className="text-xl text-muted-foreground italic font-light max-w-2xl mx-auto animate-reveal delay-200">
                {mounted ? `"${t("philosophy.subtitle")}"` : ""}
              </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-24">
              <div className="space-y-6">
                <div className="flex items-center gap-3 text-primary animate-reveal delay-300">
                  <Activity className="h-6 w-6" />
                  <h2 className="text-2xl font-headline font-bold">
                    {mounted ? t("philosophy.tree_metaphor") : ""}
                  </h2>
                </div>
                <p className="text-lg leading-relaxed text-muted-foreground animate-reveal delay-400">
                  {mounted ? t("philosophy.tree_desc") : ""}
                </p>
                <div className="p-6 bg-primary/5 border-l-4 border-primary rounded-r-xl animate-reveal delay-500 shadow-sm">
                  <Quote className="h-8 w-8 text-primary/20 mb-2" />
                  <p className="text-sm italic text-foreground/80 leading-relaxed">
                    {mounted ? t("manifesto.content") : ""}
                  </p>
                </div>
              </div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[500px] border border-primary/10 animate-reveal delay-300">
                 <Image 
                  src={philImage?.imageUrl || "https://picsum.photos/seed/phil/800/1000"} 
                  alt={philImage?.description || "Philosophy"} 
                  fill 
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  data-ai-hint="nature forest"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
              </div>
            </div>

            <section className="mb-24">
              <div className="text-center mb-16 animate-reveal">
                <h2 className="text-3xl font-headline font-bold mb-4">{mounted ? t("philosophy.pillars") : ""}</h2>
                <p className="text-muted-foreground">Synthesizing Intuition and Algorithm</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="p-8 rounded-3xl bg-background border border-primary/10 shadow-sm hover:shadow-xl transition-all group animate-reveal delay-100">
                  <div className="mb-6 h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Cpu className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{mounted ? t("philosophy.p1_title") : ""}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{mounted ? t("philosophy.p1_desc") : ""}</p>
                </div>

                <div className="p-8 rounded-3xl bg-background border border-primary/10 shadow-sm hover:shadow-xl transition-all group animate-reveal delay-200">
                  <div className="mb-6 h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Network className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{mounted ? t("philosophy.p2_title") : ""}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{mounted ? t("philosophy.p2_desc") : ""}</p>
                </div>

                <div className="p-8 rounded-3xl bg-background border border-primary/10 shadow-sm hover:shadow-xl transition-all group animate-reveal delay-300">
                  <div className="mb-6 h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Brain className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{mounted ? t("philosophy.p3_title") : ""}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{mounted ? t("philosophy.p3_desc") : ""}</p>
                </div>
              </div>
            </section>

            <section className="text-center py-16 border-t border-primary/5 animate-reveal delay-400">
              <div className="max-w-2xl mx-auto space-y-6">
                 <Zap className="h-12 w-12 text-primary mx-auto opacity-50 animate-bounce" />
                 <p className="text-xl font-headline text-muted-foreground leading-relaxed">
                   "Information is the resolution of uncertainty. Marketing is the architecture of desire. SIDRA is the algorithm that unites them."
                 </p>
                 <div className="text-sm font-bold uppercase tracking-widest text-primary/60">— SIDRA Neural Matrix —</div>
              </div>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
