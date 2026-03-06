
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { Briefcase, DollarSign, MapPin, FileText, Loader2 } from "lucide-react";

export default function PostJobPage() {
  const { t, dir } = useLanguage();
  const { toast } = useToast();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      toast({
        title: "Success",
        description: "Your job has been posted (Mock).",
      });
      router.push("/freelance");
    }, 1500);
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
                    <Input placeholder="e.g. Senior React Developer" required />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <DollarSign size={16} className="text-primary" />
                        {t("freelance.budget")}
                      </Label>
                      <Input placeholder="$1,000 - $5,000" required />
                    </div>
                    <div className="space-y-2">
                      <Label className="flex items-center gap-2">
                        <MapPin size={16} className="text-primary" />
                        {t("freelance.location")}
                      </Label>
                      <Input placeholder="Remote / City" required />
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
