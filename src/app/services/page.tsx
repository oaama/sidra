"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Search, MessageSquare, Zap, Network, ShieldCheck, FileText, Cpu } from "lucide-react";

export default function ServicesPage() {
  const { t, dir } = useLanguage();

  const services = [
    { icon: ShieldCheck, title: t("services.audit"), desc: t("services.audit_desc") },
    { icon: Network, title: t("services.hub"), desc: t("services.hub_desc") },
    { icon: FileText, title: t("services.sponsor"), desc: t("services.sponsor_desc") },
    { icon: Cpu, title: t("services.chatbot"), desc: t("services.chatbot_desc") }
  ];

  return (
    <main className="min-h-screen flex flex-col" dir={dir}>
      <Navbar />
      <div className="flex-1 bg-muted/20 py-16 sm:py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <div className="inline-block p-2 px-4 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest mb-4">
              {dir === "rtl" ? "قدراتنا التقنية" : "Our Technical Capabilities"}
            </div>
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary mb-4">{t("services.title")}</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-medium">{t("services.subtitle")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow border-primary/10 bg-background/80 backdrop-blur-sm rounded-[2rem] group hover:-translate-y-2 duration-500 overflow-hidden">
                <CardHeader className="text-center pt-10">
                  <div className="mx-auto mb-6 h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-inner">
                    <service.icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-2xl font-headline font-bold leading-tight">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center px-8 pb-10">
                  <CardDescription className="text-sm leading-relaxed text-muted-foreground font-medium">{service.desc}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}