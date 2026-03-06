
"use client";

import React from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Button } from "@/components/ui/button";
import { ArrowRight, TreePine } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export const Hero = () => {
  const { t } = useLanguage();
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-bg");

  return (
    <div className="relative overflow-hidden bg-background py-24 sm:py-32">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-8 flex justify-center">
            <div className="relative rounded-full px-3 py-1 text-sm leading-6 text-muted-foreground ring-1 ring-border hover:ring-primary transition-all">
              Announcing SIDRA Council v2.0.{" "}
              <a href="#" className="font-semibold text-primary">
                Read more <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          </div>
          <h1 className="animate-fade-in font-headline text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            {t("hero.title")}
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground animate-fade-in [animation-delay:200ms]">
            {t("hero.subtitle")}
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6 animate-fade-in [animation-delay:400ms]">
            <Button size="lg" className="bg-primary hover:bg-primary/90 px-8 py-6 text-lg rounded-full">
              {t("hero.cta")}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="link" className="text-lg font-semibold leading-6 text-foreground">
              Learn more <span aria-hidden="true">→</span>
            </Button>
          </div>
        </div>
      </div>
      
      <div className="mt-16 sm:mt-24">
        <div className="relative -mx-6 overflow-hidden rounded-3xl bg-muted lg:mx-0">
          <Image
            src={heroImage?.imageUrl || ""}
            alt={heroImage?.description || ""}
            width={1920}
            height={1080}
            className="aspect-[16/9] w-full object-cover shadow-2xl transition-transform duration-1000 hover:scale-105"
            data-ai-hint={heroImage?.imageHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
        </div>
      </div>
    </div>
  );
};
