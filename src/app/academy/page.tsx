"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, User, Zap, Brain, Play } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function AcademyPage() {
  const { t, dir } = useLanguage();

  const mockCourses = [
    { id: 1, title: "Ethics in Digital Governance", instructor: "Dr. Aisha Salem", duration: "6 Weeks", image: "https://picsum.photos/seed/ethics/400/300", level: "Advanced", type: "Certification" },
    { id: 2, title: "Neural Marketing Dynamics", instructor: "Omar Khattab", duration: "8 Weeks", image: "https://picsum.photos/seed/neural/400/300", level: "Expert", type: "Core Module" },
    { id: 3, title: "Sustainable Algorithm Growth", instructor: "Sarah Chen", duration: "4 Weeks", image: "https://picsum.photos/seed/growth/400/300", level: "Intermediate", type: "Technical" },
    { id: 4, title: "Marketplace Synthesis", instructor: "Leo Vance", duration: "5 Weeks", image: "https://picsum.photos/seed/market/400/300", level: "Advanced", type: "Strategic" }
  ];

  return (
    <main className="min-h-screen flex flex-col bg-muted/5" dir={dir}>
      <Navbar />
      <div className="flex-1 py-16 sm:py-24">
        <div className="container mx-auto px-6">
          <header className="text-center mb-16 max-w-3xl mx-auto space-y-6">
            <div className="flex justify-center">
              <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                <Brain className="h-8 w-8" />
              </div>
            </div>
            <h1 className="text-5xl font-headline font-bold text-primary">{t("academy.title")}</h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              {t("academy.subtitle")}
            </p>
          </header>

          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-headline font-bold flex items-center gap-3">
              <Zap className="text-primary h-6 w-6" />
              {t("academy.courses")}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {mockCourses.map((course) => (
              <Card key={course.id} className="overflow-hidden border-none bg-background shadow-lg hover:translate-y-[-8px] transition-all duration-500 rounded-[2rem]">
                <div className="relative h-48 w-full group">
                  <Image src={course.image} alt={course.title} fill className="object-cover" />
                  <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center text-primary shadow-xl">
                      <Play className="h-6 w-6 ml-1" />
                    </div>
                  </div>
                  <Badge className="absolute top-4 left-4 bg-white/90 text-primary font-bold text-[9px] uppercase tracking-widest">
                    {course.type}
                  </Badge>
                </div>
                <CardHeader className="space-y-1">
                  <div className="flex justify-between items-center text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">
                    <span>{course.level}</span>
                    <span className="text-primary">{course.duration}</span>
                  </div>
                  <CardTitle className="text-lg leading-tight mb-2">{course.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
                      <User className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <span className="text-xs font-medium text-muted-foreground">{course.instructor}</span>
                  </div>
                  <Button className="w-full bg-secondary text-primary-foreground font-bold uppercase tracking-widest text-[11px] py-6 shadow-md hover:bg-primary hover:text-white rounded-2xl">
                    <BookOpen className="h-4 w-4 mr-2" />
                    {t("academy.enroll")}
                  </Button>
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