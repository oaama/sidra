"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, Clock } from "lucide-react";

export default function TermsPage() {
  const { t, dir } = useLanguage();

  return (
    <main className="min-h-screen flex flex-col bg-muted/5" dir={dir}>
      <Navbar />
      <div className="flex-1 py-16 sm:py-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <Card className="border-none shadow-2xl overflow-hidden bg-background">
            <CardHeader className="bg-primary/5 pb-12 pt-12 text-center border-b">
              <div className="mx-auto h-16 w-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 shadow-inner">
                <FileText size={32} />
              </div>
              <CardTitle className="text-4xl font-headline font-bold text-primary mb-3">
                {t("footer.terms")}
              </CardTitle>
              <div className="flex items-center justify-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-widest">
                <Clock size={14} />
                {t("legal.last_updated")}: {new Date().toLocaleDateString()}
              </div>
            </CardHeader>
            <CardContent className="p-8 md:p-12 space-y-8">
              <div className="space-y-4">
                <h2 className="text-xl font-bold font-headline text-foreground">1. Engagement Protocols</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {t("legal.terms_content")}
                </p>
              </div>
              <div className="space-y-4">
                <h2 className="text-xl font-bold font-headline text-foreground">2. Architectural Property</h2>
                <p className="text-muted-foreground leading-relaxed">
                  All AI-generated assets, strategic blueprints, and neural methodologies developed within SIDRA remain the intellectual property of the agency unless explicitly transferred via a confirmed acquisition pulse.
                </p>
              </div>
              <div className="space-y-4">
                <h2 className="text-xl font-bold font-headline text-foreground">3. Algorithmic Responsibility</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We strive for 99.9% neural accuracy. However, market dynamics are recursive and subject to external variables. Engagement with our agency acknowledges the adaptive nature of AI-driven marketing.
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