
"use client";

import React, { useState } from "react";
import { generateRoleSpecificContent } from "@/ai/flows/generate-role-specific-content";
import { GlobalRole } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, Wand2 } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const AIContentTool = ({ userRole }: { userRole: GlobalRole }) => {
  const [details, setDetails] = useState("");
  const [contentType, setContentType] = useState("product description");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const output = await generateRoleSpecificContent({
        userRole: userRole as any,
        contentType,
        details
      });
      setResult(output.generatedContent);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="shadow-lg border-primary/20">
      <CardHeader className="bg-primary/5">
        <CardTitle className="flex items-center gap-2">
          <Wand2 className="h-5 w-5 text-primary" />
          AI Content Assistant
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 pt-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Content Type</label>
            <Input 
              value={contentType} 
              onChange={(e) => setContentType(e.target.value)} 
              placeholder="e.g. email, description"
            />
          </div>
          <div className="space-y-2">
             <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">My Role</label>
             <div className="p-2 border rounded-md bg-muted/50 text-sm font-medium">{userRole}</div>
          </div>
        </div>
        
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Key Details</label>
          <Textarea 
            value={details} 
            onChange={(e) => setDetails(e.target.value)} 
            placeholder="Tell the AI what you need specifically..."
            className="min-h-[100px]"
          />
        </div>

        <Button 
          onClick={handleGenerate} 
          disabled={loading || !details} 
          className="w-full"
        >
          {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
          Generate {contentType}
        </Button>

        {result && (
          <div className="mt-6 space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Result</label>
            <div className="p-4 rounded-lg bg-primary/5 border border-primary/10 whitespace-pre-wrap leading-relaxed text-sm">
              {result}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
