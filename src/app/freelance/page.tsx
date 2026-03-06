
"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Briefcase, MapPin, DollarSign, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FreelancePage() {
  const { t } = useLanguage();

  const mockJobs = [
    { id: 1, title: "Frontend Developer (React)", budget: "$3,000 - $5,000", type: "Remote", posted: "2 days ago" },
    { id: 2, title: "Arabic Calligraphy Specialist", budget: "$500 - $1,500", type: "On-site (Dubai)", posted: "5 hours ago" },
    { id: 3, title: "Sustainable Farming Consultant", budget: "$100/hr", type: "Remote", posted: "1 day ago" }
  ];

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 bg-muted/20 py-16 sm:py-24">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
            <div>
              <h1 className="text-4xl font-headline font-bold text-primary mb-2">{t("freelance.title")}</h1>
              <p className="text-lg text-muted-foreground">{t("freelance.subtitle")}</p>
            </div>
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6 rounded-xl">
              {t("freelance.post_job")}
            </Button>
          </div>

          <div className="space-y-6">
            {mockJobs.map((job) => (
              <Card key={job.id} className="hover:border-primary/40 transition-colors shadow-sm bg-background">
                <CardHeader className="flex flex-row items-start justify-between p-6">
                  <div>
                    <CardTitle className="text-2xl mb-2">{job.title}</CardTitle>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4 text-primary" />
                        {job.budget}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4 text-primary" />
                        {job.type}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4 text-primary" />
                        {job.posted}
                      </span>
                    </div>
                  </div>
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                    Apply Now
                  </Button>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
