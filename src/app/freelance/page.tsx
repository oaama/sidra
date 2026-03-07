
"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, DollarSign, Calendar, Briefcase, Filter, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export default function FreelancePage() {
  const { t, dir } = useLanguage();
  const [jobs, setJobs] = useState<any[]>([]);

  useEffect(() => {
    const savedJobs = localStorage.getItem("sidra-jobs");
    if (savedJobs) {
      setJobs(JSON.parse(savedJobs));
    } else {
      const defaultJobs = [
        { id: 1, title: "Neural Visual Specialist", budget: "$3,000 - $5,000", type: "Remote", posted: "2 days ago", description: "Expertise in Generative AI visuals for high-end fashion campaigns." },
        { id: 2, title: "Arabic Calligraphy AI Node", budget: "$500 - $1,500", type: "On-site (Dubai)", posted: "5 hours ago", description: "Tuning custom Arabic typography models for traditional-modern fusion." },
        { id: 3, title: "Ethical Compliance Auditor", budget: "$100/hr", type: "Remote", posted: "1 day ago", description: "Audit algorithmic bias in public-facing marketing pulses." }
      ];
      setJobs(defaultJobs);
      localStorage.setItem("sidra-jobs", JSON.stringify(defaultJobs));
    }
  }, []);

  return (
    <main className="min-h-screen flex flex-col bg-background" dir={dir}>
      <Navbar />
      <div className="flex-1 py-16 sm:py-24">
        <div className="container mx-auto px-6">
          <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-8 bg-primary/5 p-8 rounded-3xl border border-primary/10">
            <div className="space-y-2">
              <Badge className="bg-primary text-white text-[9px] font-bold uppercase tracking-[0.2em] mb-2">Neural Network</Badge>
              <h1 className="text-4xl font-headline font-bold text-primary">{t("freelance.title")}</h1>
              <p className="text-lg text-muted-foreground">{t("freelance.subtitle")}</p>
            </div>
            <Link href="/freelance/post">
              <Button size="lg" className="bg-primary hover:bg-secondary hover:text-primary-foreground text-base px-10 py-8 rounded-2xl shadow-xl hover:scale-105 transition-all">
                {t("freelance.post_job")}
              </Button>
            </Link>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Sidebar Filters */}
            <aside className="lg:col-span-3 space-y-8">
              <div className="space-y-4">
                <h3 className="font-headline font-bold text-lg flex items-center gap-2">
                  <Filter size={18} className="text-primary" />
                  Filters
                </h3>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search skills..." className="pl-10 h-10 border-none bg-muted/20" />
                </div>
              </div>
              <div className="space-y-4 pt-4 border-t">
                <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Allocation Range</h4>
                <div className="flex flex-col gap-2">
                  <Button variant="ghost" size="sm" className="justify-start text-xs hover:bg-primary/5 hover:text-primary">Hourly ($10 - $50)</Button>
                  <Button variant="ghost" size="sm" className="justify-start text-xs hover:bg-primary/5 hover:text-primary">Fixed ($500 - $5k)</Button>
                  <Button variant="ghost" size="sm" className="justify-start text-xs hover:bg-primary/5 hover:text-primary">Enterprise ($5k+)</Button>
                </div>
              </div>
            </aside>

            {/* Job List */}
            <div className="lg:col-span-9 space-y-6">
              {jobs.length === 0 ? (
                <Card className="border-dashed py-24 bg-muted/5">
                  <CardContent className="flex flex-col items-center justify-center text-muted-foreground italic">
                    <Briefcase className="h-12 w-12 opacity-20 mb-4" />
                    No active neural nodes requested yet.
                  </CardContent>
                </Card>
              ) : (
                jobs.map((job) => (
                  <Card key={job.id} className="hover:border-primary/30 transition-all shadow-sm bg-background/50 backdrop-blur-sm group overflow-hidden">
                    <CardHeader className="p-8">
                      <div className="flex flex-col md:flex-row justify-between items-start gap-4">
                        <div className="space-y-3 flex-1">
                          <div className="flex items-center gap-2">
                            <CardTitle className="text-2xl group-hover:text-primary transition-colors">{job.title}</CardTitle>
                          </div>
                          <div className="flex flex-wrap gap-4 text-xs font-bold text-muted-foreground uppercase tracking-widest">
                            <span className="flex items-center gap-2 bg-muted/30 px-3 py-1 rounded-full">
                              <DollarSign className="h-3 w-3 text-primary" />
                              {job.budget}
                            </span>
                            <span className="flex items-center gap-2 bg-muted/30 px-3 py-1 rounded-full">
                              <MapPin className="h-3 w-3 text-primary" />
                              {job.type}
                            </span>
                            <span className="flex items-center gap-2 bg-muted/30 px-3 py-1 rounded-full">
                              <Calendar className="h-3 w-3 text-primary" />
                              {job.posted}
                            </span>
                          </div>
                          <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2 pt-2">
                            {job.description}
                          </p>
                        </div>
                        <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-xl px-8 py-6 font-bold uppercase tracking-widest text-[10px]">
                          {t("freelance.apply")}
                        </Button>
                      </div>
                    </CardHeader>
                  </Card>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
