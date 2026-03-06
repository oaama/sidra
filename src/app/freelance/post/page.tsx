
"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { Briefcase, DollarSign, MapPin, FileText, Loader2 } from "lucide-react";

export default function PostJobPage() {
  const { t, dir } = useLanguage();
  const { toast } = useToast();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ title: "", budget: "", location: "", description: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call and save to local storage
    setTimeout(() => {
      const existingJobs = JSON.parse(localStorage.getItem("sidra-jobs") || "[]");
      const newJob = {
        ...formData,
        id: Date.now(),
        posted: "Just now",
        type: formData.location || "Remote"
      };
      localStorage.setItem("sidra-jobs", JSON.stringify([newJob, ...existingJobs]));
      
      toast({
        title: "Success",
        description: "Your job has been posted successfully.",
      });
      router.push("/freelance");
      setLoading(false);
    }, 1200);
  };

  return (
    <main className="min-h-screen flex flex-col" dir={dir}>
      <Navbar />
      <div className="flex-1 bg-muted/20 py-12">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto">
            <Card className="shadow-xl border-primary/10">
              <CardHeader className="text-center bg-primary/5 pb-8">
                <CardTitle className="text-3xl font-headline font-bold text-primary">{t("freelance.post_job")}</CardTitle>
                <CardDescription>{t("freelance.subtitle")}</CardDescription>
              </CardHeader>
              <CardContent className="pt-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <Briefcase size={16} className="text-primary" />
                      {t("freelance.job_title")}
                    </Label>
                    <Input 
                      placeholder="e.g. Senior React Developer" 
                      required 
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <DollarSign size={16} className="text-primary" />
                        {t("freelance.budget")}
                      </Label>
                      <Input 
                        placeholder="$1,000 - $5,000" 
                        required 
                        value={formData.budget}
                        onChange={(e) => setFormData({...formData, budget: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <MapPin size={16} className="text-primary" />
                        {t("freelance.location")}
                      </Label>
                      <Input 
                        placeholder="Remote / City" 
                        required 
                        value={formData.location}
                        onChange={(e) => setFormData({...formData, location: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <FileText size={16} className="text-primary" />
                      {t("freelance.description")}
                    </Label>
                    <Textarea 
                      placeholder="Describe the project requirements..." 
                      className="min-h-[200px]"
                      required
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                    />
                  </div>

                  <Button type="submit" className="w-full bg-primary py-6 text-lg" disabled={loading}>
                    {loading ? <Loader2 className="animate-spin h-5 w-5" /> : t("freelance.submit_job")}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
