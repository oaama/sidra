
"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, User, Zap, Brain, Play, Star, Clock } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function AcademyPage() {
  const { t, dir } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const mockCourses = [
    { id: 1, title: "Ethics in Digital Governance", instructor: "Dr. Aisha Salem", duration: "6 Weeks", image: "https://picsum.photos/seed/ethics/600/400", level: "Advanced", type: "Certification", rating: 4.9 },
    { id: 2, title: "Neural Marketing Dynamics", instructor: "Omar Khattab", duration: "8 Weeks", image: "https://picsum.photos/seed/neural/600/400", level: "Expert", type: "Core Module", rating: 5.0 },
    { id: 3, title: "Sustainable Algorithm Growth", instructor: "Sarah Chen", duration: "4 Weeks", image: "https://picsum.photos/seed/growth/600/400", level: "Intermediate", type: "Technical", rating: 4.8 },
    { id: 4, title: "Marketplace Synthesis", instructor: "Leo Vance", duration: "5 Weeks", image: "https://picsum.photos/seed/market/600/400", level: "Advanced", type: "Strategic", rating: 4.7 }
  ];

  if (!mounted) return null;

  return (
    <main className="min-h-screen flex flex-col bg-background" dir={dir}>
      <Navbar />
      <div className="flex-1 py-16 sm:py-32 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10 animate-pulse-soft" />
        
        <div className="container mx-auto px-6">
          <header className="text-center mb-24 max-w-4xl mx-auto space-y-8 animate-reveal">
            <div className="flex justify-center">
              <div className="p-4 bg-primary/10 rounded-[2rem] text-primary shadow-inner border border-primary/5">
                <Brain className="h-10 w-10 animate-pulse" />
              </div>
            </div>
            <h1 className="text-[clamp(2.5rem,6vw,5.5rem)] font-headline font-bold text-primary leading-none tracking-tighter">
              {t("academy.title")}
            </h1>
            <p className="text-[clamp(1rem,2vw,1.35rem)] text-muted-foreground leading-relaxed font-medium italic">
              {t("academy.subtitle")}
            </p>
          </header>

          <div className="flex items-center justify-between mb-12 animate-reveal delay-100">
            <h2 className="text-2xl font-headline font-bold flex items-center gap-4">
              <Zap className="text-primary h-6 w-6" />
              {t("academy.courses")}
            </h2>
            <Button variant="ghost" className="text-xs font-black uppercase tracking-widest text-primary">View All Pulses</Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 animate-reveal delay-200">
            {mockCourses.map((course) => (
              <Card key={course.id} className="overflow-hidden border-none bg-background shadow-2xl hover:translate-y-[-12px] transition-all duration-700 rounded-[3rem] group">
                <div className="relative h-56 w-full overflow-hidden">
                  <Image 
                    src={course.image} 
                    alt={course.title} 
                    fill 
                    className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                    data-ai-hint="education technology"
                  />
                  <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <div className="h-14 w-14 rounded-full bg-white flex items-center justify-center text-primary shadow-2xl scale-50 group-hover:scale-100 transition-transform duration-500">
                      <Play className="h-7 w-7 ml-1" />
                    </div>
                  </div>
                  <Badge className="absolute top-6 left-6 bg-white/95 text-primary font-black text-[9px] uppercase tracking-widest py-1.5 px-4 shadow-lg rounded-full">
                    {course.type}
                  </Badge>
                </div>
                <CardHeader className="space-y-3 p-8 pb-4">
                  <div className="flex justify-between items-center text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                    <span className="flex items-center gap-2"><Star size={12} className="text-yellow-500 fill-yellow-500" /> {course.rating}</span>
                    <span className="text-primary flex items-center gap-1.5"><Clock size={12} /> {course.duration}</span>
                  </div>
                  <CardTitle className="text-xl leading-tight group-hover:text-primary transition-colors font-bold">{course.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0">
                  <div className="flex items-center gap-3 mb-8">
                    <div className="h-10 w-10 rounded-xl bg-muted/50 flex items-center justify-center border border-border/50 shadow-inner">
                      <User className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black uppercase text-muted-foreground/60 tracking-widest">Instructor</span>
                      <span className="text-xs font-bold text-foreground">{course.instructor}</span>
                    </div>
                  </div>
                  <Button className="w-full bg-secondary text-primary-foreground font-black uppercase tracking-widest text-[11px] h-14 shadow-lg hover:bg-primary hover:text-white rounded-2xl transition-all">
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
