"use client";

import React from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Link from "next/link";

export const Hero = () => {
  const { t } = useLanguage();
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-bg");

  return (
    <div className="relative overflow-hidden bg-background pt-24 pb-16 sm:pt-32 sm:pb-24">
      {/* Decorative Blur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-primary/5 blur-3xl rounded-full -z-10" />
      
      <div className="container mx-auto px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center space-y-8">
          <div className="animate-reveal flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-bold bg-primary/10 text-primary ring-1 ring-primary/20 backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              <span>Announcing SIDRA Core v2.0</span>
            </div>
          </div>
          
          <h1 className="animate-reveal delay-100 font-headline text-5xl font-bold tracking-tight text-foreground sm:text-7xl leading-[1.1]">
            {t("hero.title")}
          </h1>
          
          <p className="animate-reveal delay-200 mt-6 text-xl leading-8 text-muted-foreground max-w-2xl mx-auto font-medium">
            {t("hero.subtitle")}
          </p>
          
          <div className="animate-reveal delay-300 mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register">
              <Button size="lg" className="bg-primary hover:bg-primary/90 px-10 py-7 text-lg rounded-2xl shadow-xl hover-lift">
                {t("hero.cta")}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/philosophy">
              <Button variant="ghost" size="lg" className="text-lg font-bold rounded-2xl px-10 py-7">
                {t("nav.philosophy")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
      
      <div className="mt-16 sm:mt-24 container mx-auto px-6">
        <div className="animate-reveal delay-400 relative overflow-hidden rounded-[2.5rem] bg-muted shadow-2xl border border-primary/5">
          <Image
            src={heroImage?.imageUrl || ""}
            alt={heroImage?.description || ""}
            width={1920}
            height={1080}
            className="aspect-[21/9] w-full object-cover transition-transform duration-1000 hover:scale-105"
            data-ai-hint={heroImage?.imageHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
          
          {/* Floating Stats */}
          <div className="absolute bottom-8 left-8 right-8 flex flex-wrap justify-center gap-8 md:gap-16">
            {[
              { label: "Neural Speed", val: "2.4ms" },
              { label: "Global Nodes", val: "1.2k+" },
              { label: "Accuracy", val: "99.9%" }
            ].map((stat, i) => (
              <div key={i} className="glass-card px-6 py-4 rounded-2xl shadow-lg">
                <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground">{stat.val}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
