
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
import { User, Mail, MapPin, Briefcase, Camera, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

export default function ProfilePage() {
  const { t } = useLanguage();
  const { user, loading } = useMockAuth();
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
        <div className="animate-pulse text-primary font-headline text-xl">Loading Profile...</div>
      </div>
    );
  }

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setUpdating(true);
    setTimeout(() => {
      toast({
        title: "Success",
        description: "Profile updated successfully (Mock).",
      });
      setUpdating(false);
    }, 1000);
  };

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 bg-muted/20 py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <header className="mb-12">
              <h1 className="text-4xl font-headline font-bold text-primary">{t("profile.title")}</h1>
              <p className="text-muted-foreground mt-2">Manage your public presence in the SIDRA ecosystem.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Profile Card */}
              <Card className="lg:col-span-1 shadow-md border-primary/10 h-fit">
                <CardContent className="pt-8 text-center space-y-4">
                  <div className="relative mx-auto h-32 w-32 rounded-full bg-primary/10 flex items-center justify-center border-2 border-dashed border-primary/30 group cursor-pointer hover:border-primary transition-all">
                    <User className="h-16 w-16 text-primary" />
                    <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Camera className="text-white h-8 w-8" />
                    </div>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">{user.name}</h2>
                    <p className="text-primary font-bold uppercase tracking-wider text-xs mt-1">{user.role}</p>
                  </div>
                  <div className="pt-4 border-t space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2 justify-center">
                      <Mail className="h-4 w-4" />
                      {user.email}
                    </div>
                    {user.location && (
                      <div className="flex items-center gap-2 justify-center">
                        <MapPin className="h-4 w-4" />
                        {user.location}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Edit Form */}
              <Card className="lg:col-span-2 shadow-md border-primary/10">
                <CardHeader>
                  <CardTitle>{t("profile.edit")}</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleUpdate} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">{t("contact.name")}</Label>
                        <Input 
                          id="name" 
                          value={formData.name} 
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">{t("contact.email")}</Label>
                        <Input 
                          id="email" 
                          type="email" 
                          value={formData.email} 
                          disabled
                          className="bg-muted/50"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location">{t("profile.location")}</Label>
                      <Input 
                        id="location" 
                        value={formData.location} 
                        onChange={(e) => setFormData({...formData, location: e.target.value})}
                        placeholder="Dubai, UAE"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="bio">{t("profile.bio")}</Label>
                      <Textarea 
                        id="bio" 
                        value={formData.bio} 
                        onChange={(e) => setFormData({...formData, bio: e.target.value})}
                        placeholder="Tell the community about yourself..."
                        className="min-h-[120px]"
                      />
                    </div>

                    <Button type="submit" className="w-full bg-primary" disabled={updating}>
                      {updating && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      {t("profile.save")}
                    </Button>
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
