"use client";

import React, { useState } from "react";
import { generateRoleSpecificContent } from "@/ai/flows/generate-role-specific-content";
import { GlobalRole } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Wand2, Globe } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useLanguage } from "@/components/providers/LanguageProvider";

export const AIContentTool = ({ userRole }: { userRole: GlobalRole }) => {
  const { dir } = useLanguage();
  const [details, setDetails] = useState("");
  const [contentType, setContentType] = useState("product description");
  const [dialect, setDialect] = useState("Modern Standard");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const output = await generateRoleSpecificContent({
        userRole: userRole as any,
        contentType: `${contentType} in ${dialect} dialect`,
        details
      });
      setResult(output.generatedContent);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const dialects = [
    "Modern Standard",
    "Egyptian",
    "Gulf/Khaleeji",
    "Levantine",
    "Maghrebi",
    "Global Professional"
  ];

  return (
    <Card className="shadow-lg border-primary/20 neural-glass rounded-[2rem]">
      <CardHeader className="bg-primary/5 pt-8">
        <CardTitle className="flex items-center gap-2 font-headline">
          <Wand2 className="h-5 w-5 text-primary" />
          {dir === "rtl" ? "مساعد سدرة الذكي" : "Sidra AI Assistant"}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6 pt-8 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Content Type</label>
            <Input 
              value={contentType} 
              onChange={(e) => setContentType(e.target.value)} 
              placeholder="e.g. email, description"
              className="bg-muted/10 border-none rounded-xl"
            />
          </div>
          <div className="space-y-2">
             <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Target Dialect</label>
             <Select value={dialect} onValueChange={setDialect}>
               <SelectTrigger className="bg-muted/10 border-none rounded-xl">
                 <SelectValue />
               </SelectTrigger>
               <SelectContent className="rounded-2xl">
                 {dialects.map(d => <SelectItem key={d} value={d} className="rounded-xl">{d}</SelectItem>)}
               </SelectContent>
             </Select>
          </div>
          <div className="space-y-2">
             <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Role Context</label>
             <div className="p-2.5 border-none rounded-xl bg-primary/5 text-primary text-xs font-bold uppercase tracking-tighter text-center">{userRole}</div>
          </div>
        </div>
        
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Key Context & Details</label>
          <Textarea 
            value={details} 
            onChange={(e) => setDetails(e.target.value)} 
            placeholder="Describe the product, audience, or specific task goals..."
            className="min-h-[120px] bg-muted/10 border-none rounded-2xl resize-none leading-relaxed"
          />
        </div>

        <Button 
          onClick={handleGenerate} 
          disabled={loading || !details} 
          className="w-full h-14 bg-primary hover:bg-primary/90 rounded-2xl shadow-xl font-bold uppercase tracking-widest text-xs transition-transform hover:scale-[1.01]"
        >
          {loading ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Globe className="mr-2 h-5 w-5" />}
          {dir === "rtl" ? `توليد ${contentType}` : `Generate ${contentType}`}
        </Button>

        {result && (
          <div className="mt-8 space-y-3 animate-reveal">
            <label className="text-[10px] font-black uppercase tracking-widest text-primary/60">Generated Output (Cultural Audit Applied)</label>
            <div className="p-6 rounded-[2rem] bg-background/50 border border-primary/10 whitespace-pre-wrap leading-relaxed text-sm font-medium shadow-inner">
              {result}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};