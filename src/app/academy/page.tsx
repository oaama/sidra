
"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { GraduationCap, BookOpen, Clock, User } from "lucide-react";
import Image from "next/image";

export default function AcademyPage() {
  const { t } = useLanguage();

  const mockCourses = [
    { id: 1, title: "Ethics in Digital Governance", instructor: "Dr. Aisha Salem", duration: "6 Weeks", image: "https://picsum.photos/seed/ethics/400/300" },
    { id: 2, title: "Modern Entrepreneurship", instructor: "Omar Khattab", duration: "8 Weeks", image: "https://picsum.photos/seed/biz/400/300" },
    { id: 3, title: "Art of Tradition in Design", instructor: "Sarah Chen", duration: "4 Weeks", image: "https://picsum.photos/seed/design/400/300" }
  ];

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 bg-muted/20 py-16 sm:py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-4xl font-headline font-bold text-primary mb-4">{t("academy.title")}</h1>
            <p className="text-lg text-muted-foreground">{t("academy.subtitle")}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {mockCourses.map((course) => (
              <Card key={course.id} className="overflow-hidden hover:shadow-xl transition-all border-primary/10 bg-background">
                <div className="relative h-48 w-full">
                  <Image src={course.image} alt={course.title} fill className="object-cover" />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{course.title}</CardTitle>
                  <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      {course.instructor}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {course.duration}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <button className="w-full bg-secondary text-secondary-foreground py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-secondary/80 transition-colors font-bold">
                    <BookOpen className="h-4 w-4" />
                    {t("academy.enroll")}
                  </button>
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
