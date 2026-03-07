
"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useRouter } from "next/navigation";
import { GlobalRole } from "@/lib/types";
import { useMockAuth } from "@/components/providers/AuthProvider";
import { Loader2, Sparkles, UserPlus, Fingerprint, Network } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useMockAuth();
  const { toast } = useToast();
  
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: GlobalRole.FREELANCER,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // محاكاة عملية التسجيل العصبية
    setTimeout(() => {
      register(formData.name, formData.email, formData.role);
      toast({
        title: "Neural Sync Established",
        description: "Your digital identity is now part of the SIDRA matrix.",
      });
      router.push("/dashboard");
      setLoading(false);
    }, 1500);
  };

  if (!mounted) return null;

  return (
    <main className="min-h-screen flex flex-col bg-background selection:bg-primary/20 overflow-hidden">
      <Navbar />
      <div className="flex-1 flex items-center justify-center p-6 relative">
        {/* Animated Background Orbs */}
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] animate-pulse-soft" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] animate-pulse-soft delay-700" />
        
        <div className="container max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          
          {/* Visual Side */}
          <div className="hidden lg:flex flex-col space-y-8 animate-reveal">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-[0.3em] w-fit">
              <Network size={14} className="animate-pulse" />
              Global Node Initialization
            </div>
            <h1 className="text-6xl xl:text-7xl font-headline font-bold text-foreground leading-[0.9] tracking-tighter">
              Become part of the <span className="text-primary">Neural Matrix.</span>
            </h1>
            <p className="text-xl text-muted-foreground font-medium max-w-lg leading-relaxed">
              Synthesize your skills with our high-velocity AI architecture. Join 500+ nodes already optimized for the future.
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
               <div className="p-6 rounded-3xl bg-muted/20 border border-primary/5 space-y-2">
                 <p className="text-2xl font-black text-primary">99.9%</p>
                 <p className="text-[9px] font-bold uppercase tracking-widest opacity-60">Sync Accuracy</p>
               </div>
               <div className="p-6 rounded-3xl bg-muted/20 border border-primary/5 space-y-2">
                 <p className="text-2xl font-black text-primary">REAL-TIME</p>
                 <p className="text-[9px] font-bold uppercase tracking-widest opacity-60">Collaboration</p>
               </div>
            </div>
          </div>

          {/* Form Side */}
          <Card className={cn(
            "w-full max-w-lg shadow-2xl border-primary/5 neural-glass rounded-[3rem] overflow-hidden transition-all duration-700 mx-auto",
            "animate-reveal delay-100"
          )}>
            <CardHeader className="text-center space-y-2 pt-10 pb-6">
              <div className="mx-auto bg-primary/10 h-14 w-14 rounded-2xl flex items-center justify-center mb-2 shadow-inner border border-primary/5">
                <Fingerprint className="h-7 w-7 text-primary animate-pulse" />
              </div>
              <CardTitle className="text-3xl font-headline font-bold text-primary tracking-tight">
                Initialize Identity
              </CardTitle>
              <CardDescription className="text-muted-foreground font-medium">
                Create your neural identifier to synchronize.
              </CardDescription>
            </CardHeader>
            <CardContent className="px-8 pb-10">
              <form onSubmit={handleRegister} className="space-y-5">
                <div className="grid grid-cols-1 gap-5">
                  <div className="space-y-1.5 animate-reveal delay-200">
                    <Label htmlFor="name" className="text-[9px] font-black uppercase tracking-widest text-muted-foreground ml-1">
                      Full Identifier
                    </Label>
                    <Input 
                      id="name" 
                      placeholder="e.g. Alex Rivera" 
                      required 
                      className="h-12 bg-muted/10 border-none rounded-xl font-medium focus:ring-2 focus:ring-primary/20 transition-all"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1.5 animate-reveal delay-300">
                    <Label htmlFor="email" className="text-[9px] font-black uppercase tracking-widest text-muted-foreground ml-1">
                      Digital Address
                    </Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="name@sidra.com" 
                      required 
                      className="h-12 bg-muted/10 border-none rounded-xl font-medium focus:ring-2 focus:ring-primary/20 transition-all"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1.5 animate-reveal delay-400">
                    <Label htmlFor="password" className="text-[9px] font-black uppercase tracking-widest text-muted-foreground ml-1">
                      Access Key
                    </Label>
                    <Input 
                      id="password" 
                      type="password" 
                      required 
                      className="h-12 bg-muted/10 border-none rounded-xl font-medium focus:ring-2 focus:ring-primary/20 transition-all"
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                    />
                  </div>
                  <div className="space-y-1.5 animate-reveal delay-500">
                    <Label htmlFor="role" className="text-[9px] font-black uppercase tracking-widest text-muted-foreground ml-1">
                      Primary Neural Function (Role)
                    </Label>
                    <Select 
                      value={formData.role} 
                      onValueChange={(value) => setFormData({...formData, role: value as GlobalRole})}
                    >
                      <SelectTrigger className="h-12 bg-muted/10 border-none rounded-xl font-medium focus:ring-2 focus:ring-primary/20 transition-all">
                        <SelectValue placeholder="Select a role" />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl border-primary/10">
                        {Object.values(GlobalRole).map((role) => (
                          <SelectItem key={role} value={role} className="rounded-xl font-medium text-xs py-2.5">
                            {role.replace('_', ' ')}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="pt-4 animate-reveal delay-[600ms]">
                  <Button 
                    type="submit" 
                    className="w-full h-14 bg-primary hover:bg-primary/90 text-white rounded-2xl text-base font-bold uppercase tracking-[0.2em] shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all relative group overflow-hidden"
                    disabled={loading}
                  >
                    {loading ? (
                      <Loader2 className="h-5 w-5 animate-spin" />
                    ) : (
                      <span className="flex items-center justify-center gap-3">
                        Initialize Sync
                        <UserPlus className="h-5 w-5 group-hover:rotate-6 transition-transform" />
                      </span>
                    )}
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shine_1.5s_infinite]" />
                  </Button>
                </div>

                <div className="text-center animate-reveal delay-[700ms]">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                    Already linked? <button onClick={() => router.push('/login')} className="text-primary hover:underline">Access Mainframe</button>
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
