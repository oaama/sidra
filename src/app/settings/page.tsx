
"use client";

import React, { useEffect } from "react";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useMockAuth } from "@/components/providers/AuthProvider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { Bell, Shield, Globe } from "lucide-react";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
  const { user, loading } = useMockAuth();
  const { t, dir } = useLanguage();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return <div className="min-h-screen flex items-center justify-center">Loading Settings...</div>;
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-muted/20 text-foreground" dir={dir}>
        <DashboardSidebar />
        <SidebarInset className="flex flex-col min-w-0">
          <DashboardHeader title={t("settings.title")} user={user} />
          
          <main className="p-4 md:p-8 max-w-4xl mx-auto w-full space-y-6">
            <h1 className="text-3xl font-headline font-bold text-primary">{t("settings.title")}</h1>

            <div className="space-y-6">
              {/* Preferences */}
              <Card className="shadow-sm border-primary/10">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Globe className="h-5 w-5 text-primary" />
                    {t("settings.language")}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                    <Label className="flex flex-col gap-1">
                      <span>{t("settings.language")}</span>
                      <span className="text-xs text-muted-foreground font-normal">Choose your preferred interface language.</span>
                    </Label>
                    <Button variant="outline" size="sm">Change</Button>
                  </div>
                </CardContent>
              </Card>

              {/* Notifications */}
              <Card className="shadow-sm border-primary/10">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Bell className="h-5 w-5 text-primary" />
                    {t("settings.notifications")}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    "Email updates about projects",
                    "Desktop notifications for tasks",
                    "Newsletter and ecosystem news"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between py-2">
                      <Label htmlFor={`notif-${i}`}>{item}</Label>
                      <Switch id={`notif-${i}`} defaultChecked />
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Security */}
              <Card className="shadow-sm border-primary/10">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    {t("settings.security")}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between py-2">
                    <Label>Two-Factor Authentication</Label>
                    <Switch />
                  </div>
                  <Button variant="outline" className="w-full">Update Password</Button>
                </CardContent>
              </Card>

              <div className="flex justify-end gap-4">
                <Button variant="ghost">Cancel</Button>
                <Button className="bg-primary px-8">Save Changes</Button>
              </div>
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
