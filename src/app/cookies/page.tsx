"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cookie, Clock } from "lucide-react";

export default function CookiesPage() {
  const { t, dir } = useLanguage();

  return (
    <main className="min-h-screen flex flex-col bg-muted/5" dir={dir}>
      <Navbar />
      <div className="flex-1 py-16 sm:py-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <Card className="border-none shadow-2xl overflow-hidden bg-background">
            <CardHeader className="bg-primary/5 pb-12 pt-12 text-center border-b">
              <div className="mx-auto h-16 w-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 shadow-inner">
                <Cookie size={32} />
              </div>
              <CardTitle className="text-4xl font-headline font-bold text-primary mb-3">
                {t("footer.cookies")}
              </CardTitle>
              <div className="flex items-center justify-center gap-2 text-xs font-bold text-muted-foreground uppercase tracking-widest">
                <Clock size={14} />
                {t("legal.last_updated")}: {new Date().toLocaleDateString()}
              </div>
            </CardHeader>
            <CardContent className="p-8 md:p-12 space-y-8">
              <div className="space-y-4">
                <h2 className="text-xl font-bold font-headline text-foreground">1. Neural Buffers</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {t("legal.cookies_content")}
                </p>
              </div>
              <div className="space-y-4">
                <h2 className="text-xl font-bold font-headline text-foreground">2. Functional Memory</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Our cookie buffers store your interface preferences, language selection, and neural link state to ensure high-velocity access to our architectures upon each return pulse.
                </p>
              </div>
              <div className="space-y-4">
                <h2 className="text-xl font-bold font-headline text-foreground">3. Opt-out Protocol</h2>
                <p className="text-muted-foreground leading-relaxed">
                  You may flush your browser's cookie buffer at any time through your terminal settings. Note that this may result in a slower neural synchronization and reset your localized interface preferences.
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