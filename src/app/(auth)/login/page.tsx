
"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import { useMockAuth } from "@/components/providers/AuthProvider";
import { Loader2, ShieldCheck, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { GlobalRole } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useMockAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // محاكاة تسجيل الدخول
    setTimeout(() => {
      // التحقق من بيانات المدير الخاصة
      if (email === "admin@sidra.com" && password === "admin123") {
        login(email, "System Administrator", GlobalRole.ADMIN);
        toast({
          title: "Admin Access Granted",
          description: "Welcome to the central command board.",
        });
        router.push("/admin");
      } else {
        login(email);
        toast({
          title: "Welcome back!",
          description: "Successfully logged in.",
        });
        router.push("/dashboard");
      }
      setLoading(false);
    }, 1000);
  };

  if (!mounted) return null;

  return (
    <main className="min-h-screen flex flex-col bg-background selection:bg-primary/20">
      <Navbar />
      <div className="flex-1 flex items-center justify-center p-6 relative overflow-hidden">
        {/* Animated Background Orbs */}
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-primary/5 rounded-full blur-[100px] animate-pulse-soft" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-secondary/10 rounded-full blur-[100px] animate-pulse-soft delay-500" />

        <Card className={cn(
          "w-full max-w-md shadow-2xl border-primary/5 neural-glass rounded-[2.5rem] overflow-hidden transition-all duration-700 hover:shadow-primary/5",
          "animate-reveal"
        )}>
          <CardHeader className="text-center space-y-2 pt-12 pb-8">
            <div className="mx-auto bg-primary/10 h-16 w-16 rounded-2xl flex items-center justify-center mb-4 shadow-inner border border-primary/5 animate-float">
              <ShieldCheck className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="text-3xl md:text-4xl font-headline font-bold text-primary tracking-tight">
              Neural Access
            </CardTitle>
            <CardDescription className="text-muted-foreground font-medium px-6">
              Enter your digital identifier to synchronize with SIDRA.
            </CardDescription>
          </CardHeader>
          <CardContent className="px-8 pb-12">
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2 animate-reveal delay-100">
                <Label htmlFor="email" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">
                  Digital Address
                </Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="name@sidra.com" 
                  required 
                  className="h-14 bg-muted/10 border-none rounded-2xl font-medium focus:ring-2 focus:ring-primary/20 transition-all"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="space-y-2 animate-reveal delay-200">
                <Label htmlFor="password" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">
                  Access Key
                </Label>
                <Input 
                  id="password" 
                  type="password" 
                  required 
                  className="h-14 bg-muted/10 border-none rounded-2xl font-medium focus:ring-2 focus:ring-primary/20 transition-all"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              
              <div className="pt-4 animate-reveal delay-300">
                <Button 
                  type="submit" 
                  className="w-full h-16 bg-primary hover:bg-primary/90 text-white rounded-2xl text-lg font-bold uppercase tracking-[0.2em] shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all relative group overflow-hidden"
                  disabled={loading}
                >
                  {loading ? (
                    <Loader2 className="h-6 w-6 animate-spin" />
                  ) : (
                    <span className="flex items-center justify-center gap-3">
                      Log In
                      <Sparkles className="h-5 w-5 group-hover:rotate-12 transition-transform" />
                    </span>
                  )}
                  {/* Luxury Shine Effect */}
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_infinite]" />
                </Button>
              </div>

              <div className="text-center animate-reveal delay-400">
                <button type="button" className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest hover:text-primary transition-colors">
                  Lost Neural Link?
                </button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
