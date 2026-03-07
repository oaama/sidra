"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { TreeDeciduous, Zap, Target, Eye, Quote, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AboutPage() {
  const { t, dir } = useLanguage();

  const values = [
    { icon: Target, title: t("about.mission_title"), content: t("about.mission_content") },
    { icon: Eye, title: t("about.vision_title"), content: t("about.vision_content") },
    { icon: Zap, title: "Our Velocity", content: "We operate at the intersection of data integrity and creative speed." }
  ];

  return (
    <main className="min-h-screen flex flex-col" dir={dir}>
      <Navbar />
      
      <div className="flex-1">
        {/* Hero Section */}
        <section className="relative py-24 sm:py-32 overflow-hidden bg-muted/30">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-primary/5 blur-[120px] rounded-full -z-10 animate-pulse-soft" />
          <div className="container mx-auto px-6 text-center space-y-8">
            <h1 className="text-5xl md:text-7xl font-headline font-bold text-primary animate-reveal">
              {t("about.title")}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-reveal delay-100">
              {t("about.subtitle")}
            </p>
          </div>
        </section>

        {/* Narrative Section */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest">
                  <TreeDeciduous size={14} />
                  Rooted Wisdom
                </div>
                <h2 className="text-4xl font-headline font-bold">{t("about.story_title")}</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {t("about.story_content")}
                </p>
                <div className="p-8 bg-muted/20 rounded-[2.5rem] border border-primary/5 relative">
                  <Quote className="absolute top-4 left-4 text-primary/10 h-12 w-12" />
                  <p className="italic text-foreground font-medium relative z-10">
                    "Intelligence is the resolution of uncertainty. Branding is the architecture of trust. We unify both through the SIDRA Matrix."
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 gap-6">
                {values.map((v, i) => (
                  <Card key={i} className="border-none shadow-xl bg-background hover:scale-[1.02] transition-transform duration-500 overflow-hidden group">
                    <CardContent className="p-8 flex gap-6">
                      <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                        <v.icon size={24} />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-bold text-xl">{v.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {v.content}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-6 text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-headline font-bold max-w-3xl mx-auto">
              Ready to Synchronize Your Brand?
            </h2>
            <p className="text-xl opacity-80 max-w-2xl mx-auto">
              Join the global network of SIDRA nodes and accelerate your strategic growth today.
            </p>
            <div className="pt-4">
              <Link href="/register">
                <Button size="lg" className="bg-white text-primary hover:bg-secondary hover:text-primary-foreground px-12 py-8 rounded-3xl text-xl font-bold group shadow-2xl">
                  {t("hero.cta")}
                  <ArrowRight className="ml-2 h-6 w-6 transition-transform group-hover:translate-x-2 rtl:group-hover:-translate-x-2" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}