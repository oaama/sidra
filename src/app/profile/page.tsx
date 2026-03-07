
"use client";

import React, { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useMockAuth } from "@/components/providers/AuthProvider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { User, Mail, MapPin, Briefcase, Camera, Loader2, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

export default function ProfilePage() {
  const { t } = useLanguage();
  const { user, loading, login } = useMockAuth();
  const { toast } = useToast();
  const router = useRouter();
  const [updating, setUpdating] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    location: "",
    email: ""
  });

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        bio: user.bio || "",
        location: user.location || "",
        email: user.email || ""
      });
    }
  }, [user]);

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-primary font-headline text-xl">Accessing Profile Data...</div>
      </div>
    );
  }

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setUpdating(true);
    
    // Simulate API call and update global mock state
    setTimeout(() => {
      login(formData.email, formData.name, user.role); // This updates localStorage and state
      
      // Also update additional mock fields in localStorage manually if needed
      const updatedUser = { ...user, ...formData };
      localStorage.setItem("sidra-user", JSON.stringify(updatedUser));
      
      toast({
        title: "Profile Synchronized",
        description: "Your neural identity has been updated across the ecosystem.",
      });
      setUpdating(false);
    }, 1000);
  };

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 bg-muted/20 py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="space-y-1">
                <h1 className="text-4xl font-headline font-bold text-primary flex items-center gap-3">
                  <User className="h-8 w-8" />
                  {t("profile.title")}
                </h1>
                <p className="text-muted-foreground font-medium">Managing your cognitive presence in the SIDRA Silicon Hub.</p>
              </div>
              <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20 py-1 px-4 text-[10px] font-bold uppercase tracking-widest">
                Linked Identity
              </Badge>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
              {/* Profile Card */}
              <Card className="lg:col-span-1 shadow-xl border-primary/10 h-fit bg-background/80 backdrop-blur-sm overflow-hidden">
                <div className="h-24 bg-primary/10 w-full" />
                <CardContent className="pt-0 text-center space-y-4 -mt-12">
                  <div className="relative mx-auto h-32 w-32 rounded-3xl bg-background border-4 border-muted flex items-center justify-center group cursor-pointer hover:border-primary transition-all shadow-xl overflow-hidden">
                    <User className="h-16 w-16 text-primary" />
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Camera className="text-white h-8 w-8" />
                    </div>
                  </div>
                  <div className="px-4 pb-6">
                    <h2 className="text-2xl font-bold font-headline">{user.name}</h2>
                    <p className="text-primary font-bold uppercase tracking-[0.2em] text-[10px] mt-1 bg-primary/5 py-1 rounded-full">{user.role}</p>
                    <p className="text-xs text-muted-foreground mt-4 leading-relaxed line-clamp-3">
                      {user.bio || "No neural bio provided yet."}
                    </p>
                  </div>
                  <div className="pt-6 border-t space-y-3 text-xs text-muted-foreground px-4 pb-8">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-muted/30 flex items-center justify-center shrink-0">
                        <Mail className="h-4 w-4" />
                      </div>
                      <span className="truncate">{user.email}</span>
                    </div>
                    {user.location && (
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg bg-muted/30 flex items-center justify-center shrink-0">
                          <MapPin className="h-4 w-4" />
                        </div>
                        <span className="truncate">{user.location}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Edit Form */}
              <Card className="lg:col-span-2 shadow-sm border-primary/5 bg-background/80 backdrop-blur-sm">
                <CardHeader className="border-b bg-muted/10">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <ShieldCheck className="h-5 w-5 text-primary" />
                    {t("profile.edit")}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-8">
                  <form onSubmit={handleUpdate} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Neural Identifier (Name)</Label>
                        <Input 
                          id="name" 
                          className="bg-muted/10 border-none h-12"
                          value={formData.name} 
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Digital Address (Email)</Label>
                        <Input 
                          id="email" 
                          type="email" 
                          value={formData.email} 
                          disabled
                          className="bg-muted/30 border-none h-12 text-muted-foreground cursor-not-allowed"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Geographic Node (Location)</Label>
                      <Input 
                        id="location" 
                        className="bg-muted/10 border-none h-12"
                        value={formData.location} 
                        onChange={(e) => setFormData({...formData, location: e.target.value})}
                        placeholder="e.g. Dubai, Global"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bio" className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Neural Manifesto (Bio)</Label>
                      <Textarea 
                        id="bio" 
                        value={formData.bio} 
                        onChange={(e) => setFormData({...formData, bio: e.target.value})}
                        placeholder="Synthesize your professional journey..."
                        className="min-h-[150px] bg-muted/10 border-none resize-none leading-relaxed"
                      />
                    </div>

                    <div className="pt-4">
                      <Button type="submit" className="w-full bg-primary h-14 text-lg font-bold uppercase tracking-widest shadow-xl hover:scale-[1.01] transition-transform" disabled={updating}>
                        {updating ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : "Synchronize Identity"}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}

// Simple Badge component since it might not be available
const Badge = ({ children, variant, className }: any) => (
  <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${className}`}>
    {children}
  </span>
);
