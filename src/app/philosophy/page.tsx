
"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { TreeDeciduous, ShieldCheck, Globe, Lightbulb } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function PhilosophyPage() {
  const { t } = useLanguage();
  const philImage = PlaceHolderImages.find(img => img.id === "manifesto");

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 py-16 sm:py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <header className="text-center mb-16">
              <h1 className="text-5xl font-headline font-bold text-primary mb-4">{t("philosophy.title")}</h1>
              <p className="text-xl text-muted-foreground">{t("philosophy.subtitle")}</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
              <div>
                <h2 className="text-3xl font-headline font-bold mb-6 flex items-center gap-2">
                  <TreeDeciduous className="text-primary h-8 w-8" />
                  {t("philosophy.tree_metaphor")}
                </h2>
                <p className="text-lg leading-relaxed text-muted-foreground mb-4">
                  {t("philosophy.tree_desc")}
                </p>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  {t("manifesto.content")}
                </p>
              </div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[400px]">
                 <Image 
                  src={philImage?.imageUrl || ""} 
                  alt={philImage?.description || ""} 
                  fill 
                  className="object-cover"
                  data-ai-hint={philImage?.imageHint}
                />
              </div>
            </div>

            <section className="bg-primary/5 rounded-3xl p-8 sm:p-12">
              <h2 className="text-3xl font-headline font-bold text-center mb-12">{t("philosophy.pillars")}</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="mx-auto mb-4 h-16 w-16 rounded-2xl bg-primary flex items-center justify-center text-white">
                    <ShieldCheck className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{t("philosophy.p1_title")}</h3>
                  <p className="text-muted-foreground">{t("philosophy.p1_desc")}</p>
                </div>
                <div className="text-center">
                  <div className="mx-auto mb-4 h-16 w-16 rounded-2xl bg-primary flex items-center justify-center text-white">
                    <Globe className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{t("philosophy.p2_title")}</h3>
                  <p className="text-muted-foreground">{t("philosophy.p2_desc")}</p>
                </div>
                <div className="text-center">
                  <div className="mx-auto mb-4 h-16 w-16 rounded-2xl bg-primary flex items-center justify-center text-white">
                    <Lightbulb className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{t("philosophy.p3_title")}</h3>
                  <p className="text-muted-foreground">{t("philosophy.p3_desc")}</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
