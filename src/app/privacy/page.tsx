"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, Clock } from "lucide-react";

export default function PrivacyPage() {
  const { t, dir } = useLanguage();

  return (
    <main className="min-h-screen flex flex-col bg-muted/5" dir={dir}>
      <Navbar />
      <div className="flex-1 py-16 sm:py-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <Card className="border-none shadow-2xl overflow-hidden bg-background">
            <CardHeader className="bg-primary/5 pb-12 pt-12 text-center border-b">
              <div className="mx-auto h-16 w-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 shadow-inner">
                <ShieldCheck size={32} />
              </div>
              <CardTitle className="text-4xl font-headline font-bold text-primary mb-3">
                {t("footer.privacy")}
              </CardTitle>
              <div className="flex items-center justify-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-widest">
                <Clock size={14} />
                {t("legal.last_updated")}: {new Date().toLocaleDateString()}
              </div>
            </CardHeader>
            <CardContent className="p-8 md:p-12 space-y-8">
              <div className="space-y-4">
                <h2 className="text-xl font-bold font-headline text-foreground">1. Neural Data Integrity</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {t("legal.privacy_content")}
                </p>
              </div>
              <div className="space-y-4">
                <h2 className="text-xl font-bold font-headline text-foreground">2. Information Flow</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We maintain strictly professional communication channels. Any data transmitted through our neural nodes is used solely for optimizing your marketing architectures and strategic growth.
                </p>
              </div>
              <div className="space-y-4">
                <h2 className="text-xl font-bold font-headline text-foreground">3. Node Security</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our security protocols are modeled after biological resilience, ensuring that your digital presence remains protected against entropy and unauthorized access.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </main>
  );
}