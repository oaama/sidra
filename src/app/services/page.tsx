
"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Briefcase, GraduationCap, ShoppingBag, Users } from "lucide-react";

export default function ServicesPage() {
  const { t } = useLanguage();

  const services = [
    { icon: Briefcase, title: t("services.freelance"), desc: t("services.freelance_desc") },
    { icon: GraduationCap, title: t("services.academy"), desc: t("services.academy_desc") },
    { icon: ShoppingBag, title: t("services.market"), desc: t("services.market_desc") },
    { icon: Users, title: t("services.council"), desc: t("services.council_desc") }
  ];

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 bg-muted/20 py-16 sm:py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-headline font-bold text-primary mb-4">{t("services.title")}</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t("services.subtitle")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow border-primary/10">
                <CardHeader className="text-center">
                  <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-xl">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <CardDescription className="text-base">{service.desc}</CardDescription>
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
