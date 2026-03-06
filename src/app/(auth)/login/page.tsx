
"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useRouter } from "next/navigation";
import { useMockAuth } from "@/components/providers/AuthProvider";
import { Loader2, ShieldCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { GlobalRole } from "@/lib/types";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useMockAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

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

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center p-6 bg-muted/20">
        <Card className="w-full max-w-md shadow-xl border-primary/10">
          <CardHeader className="text-center space-y-1">
            <div className="mx-auto bg-primary/10 h-12 w-12 rounded-full flex items-center justify-center mb-2">
              <ShieldCheck className="h-6 w-6 text-primary" />
            </div>
            <CardTitle className="text-3xl font-headline">Welcome Back</CardTitle>
            <CardDescription>Enter your credentials to access your SIDRA account.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="name@example.com" 
                  required 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input 
                  id="password" 
                  type="password" 
                  required 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={loading}>
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Log In
              </Button>
            </form>
            
            <div className="mt-6 p-3 bg-secondary/10 rounded-lg border border-secondary/20 text-[10px] text-center text-muted-foreground">
              <p className="font-bold mb-1">💡 Admin Demo Credentials:</p>
              <p>Email: admin@sidra.com | Pass: admin123</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
