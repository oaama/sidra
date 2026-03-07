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
import { useToast } from "@/hooks/use-toast";
import { Mail, MessageSquare, User, Network, Send, Loader2 } from "lucide-react";

export default function ContactPage() {
  const { t, dir } = useLanguage();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate sending message to neural matrix
    setTimeout(() => {
      toast({
        title: t("contact.success"),
        description: "Pulse confirmed. Frequency matching initiated.",
      });
      setLoading(false);
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <main className="min-h-screen flex flex-col bg-background" dir={dir}>
      <Navbar />
      <div className="flex-1 bg-muted/5 py-16 sm:py-24 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] -z-10" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] -z-10" />

        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto space-y-12">
            <header className="text-center space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-[0.3em]">
                <Network size={14} className="animate-pulse" />
                Global Sync Node
              </div>
              <h1 className="text-5xl md:text-6xl font-headline font-bold text-primary">{t("contact.title")}</h1>
              <p className="text-xl text-muted-foreground font-medium max-w-xl mx-auto">{t("contact.subtitle")}</p>
            </header>

            <Card className="shadow-2xl border-primary/5 neural-glass rounded-[3rem] overflow-hidden">
              <CardHeader className="text-center pb-8 pt-12">
                <CardTitle className="text-2xl font-headline font-bold">Neural Input Terminal</CardTitle>
                <CardDescription className="font-medium">All transmissions are encrypted via SIDRA protocols.</CardDescription>
              </CardHeader>
              <CardContent className="px-8 pb-12">
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label htmlFor="name" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">
                        {t("contact.name")}
                      </Label>
                      <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary/40" />
                        <Input id="name" placeholder="John Doe" required className="pl-12 h-14 bg-muted/10 border-none rounded-2xl font-medium" />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">
                        {t("contact.email")}
                      </Label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary/40" />
                        <Input id="email" type="email" placeholder="john@example.com" required className="pl-12 h-14 bg-muted/10 border-none rounded-2xl font-medium" />
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label htmlFor="message" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-2">
                      {t("contact.message")}
                    </Label>
                    <div className="relative">
                      <MessageSquare className="absolute left-4 top-6 h-5 w-5 text-primary/40" />
                      <Textarea id="message" placeholder="..." className="pl-12 min-h-[180px] bg-muted/10 border-none rounded-[2rem] resize-none leading-relaxed font-medium" required />
                    </div>
                  </div>
                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 py-8 text-xl font-bold uppercase tracking-[0.2em] rounded-[2rem] shadow-2xl hover:scale-[1.01] transition-transform" disabled={loading}>
                    {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : (
                      <span className="flex items-center gap-3">
                        {t("contact.send")}
                        <Send size={20} className={dir === "rtl" ? "rotate-180" : ""} />
                      </span>
                    )}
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