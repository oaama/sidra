
"use client";

import React, { useState, useRef, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Brain, Send, User, Cpu, Loader2, Sparkles, Globe } from "lucide-react";
import { sidraChatbot } from "@/ai/flows/sidra-chatbot-flow";
import { cn } from "@/lib/utils";

type Message = {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
};

export default function ChatbotPage() {
  const { t, dir } = useLanguage();
  const [mounted, setMounted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [dialect, setDialect] = useState("Modern Standard");
  const [tone, setTone] = useState("Expert");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
    setMessages([
      { id: "1", text: t("chatbot.system_msg"), sender: "bot", timestamp: new Date() }
    ]);
  }, [t]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text: input,
      sender: "user",
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const output = await sidraChatbot({
        message: input,
        dialect,
        tone
      });

      const botMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: output.response,
        sender: "bot",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMsg]);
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

  const tones = ["Friendly", "Expert", "Persuasive", "Concise", "Formal"];

  return (
    <main className="min-h-screen flex flex-col bg-background" dir={dir}>
      <Navbar />
      <div className="flex-1 py-12 px-4 sm:px-6">
        <div className="container mx-auto max-w-5xl">
          <header className="text-center mb-12 space-y-4">
            <div className="mx-auto h-20 w-20 rounded-[2rem] bg-primary/10 flex items-center justify-center text-primary shadow-inner border border-primary/5">
              <Brain className="h-10 w-10 animate-pulse" />
            </div>
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-primary">
              {mounted ? t("chatbot.title") : "Sidra Neural Chatbot"}
            </h1>
            <p className="text-lg text-muted-foreground font-medium">
              {mounted ? t("chatbot.subtitle") : ""}
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Config */}
            <Card className="lg:col-span-1 neural-glass border-primary/10 rounded-[2rem] h-fit">
              <CardHeader className="pb-4">
                <CardTitle className="text-xs font-black uppercase tracking-[0.2em] text-primary/60 flex items-center gap-2">
                  <Globe size={14} />
                  Neural Config
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    {mounted ? t("chatbot.dialect_label") : "Dialect"}
                  </label>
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
                  <label className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    {mounted ? t("chatbot.role_label") : "Tone"}
                  </label>
                  <Select value={tone} onValueChange={setTone}>
                    <SelectTrigger className="bg-muted/10 border-none rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl">
                      {tones.map(t => <SelectItem key={t} value={t} className="rounded-xl">{t}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="pt-4 p-4 bg-primary/5 rounded-2xl border border-primary/10">
                  <p className="text-[9px] font-bold text-primary leading-relaxed">
                    AI cultural adaptation logic active. Responses will be synthesized using localized datasets.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Chat Area */}
            <Card className="lg:col-span-3 neural-glass border-primary/10 rounded-[3rem] overflow-hidden flex flex-col h-[600px] shadow-2xl">
              <ScrollArea className="flex-1 p-6 md:p-8">
                <div className="space-y-6">
                  {messages.map((m) => (
                    <div key={m.id} className={cn(
                      "flex gap-4",
                      m.sender === "user" ? "flex-row-reverse" : ""
                    )}>
                      <div className={cn(
                        "h-10 w-10 rounded-2xl flex items-center justify-center shrink-0 shadow-md border",
                        m.sender === "user" ? "bg-primary text-white border-primary/20" : "bg-background text-primary border-border"
                      )}>
                        {m.sender === "user" ? <User size={18} /> : <Cpu size={18} />}
                      </div>
                      <div className={cn(
                        "p-4 md:p-6 rounded-[2rem] max-w-[85%] text-sm leading-relaxed font-medium shadow-sm",
                        m.sender === "user" ? "bg-primary text-white" : "bg-background/80 backdrop-blur-md border border-primary/5"
                      )}>
                        {m.text}
                        <div className={cn(
                          "text-[9px] mt-2 font-bold opacity-60 uppercase tracking-tighter",
                          m.sender === "user" ? "text-right rtl:text-left" : "text-left rtl:text-right"
                        )}>
                          {mounted ? m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : "--:--"}
                        </div>
                      </div>
                    </div>
                  ))}
                  {loading && (
                    <div className="flex gap-4">
                      <div className="h-10 w-10 rounded-2xl bg-background border border-border flex items-center justify-center text-primary shrink-0 animate-pulse">
                        <Cpu size={18} />
                      </div>
                      <div className="p-4 rounded-2xl bg-muted/20 border border-primary/5">
                        <Loader2 className="h-5 w-5 animate-spin text-primary" />
                      </div>
                    </div>
                  )}
                  <div ref={scrollRef} />
                </div>
              </ScrollArea>

              <div className="p-6 md:p-8 bg-background/50 border-t border-primary/10">
                <div className="flex gap-4 items-center">
                  <Input 
                    placeholder={mounted ? t("chatbot.placeholder") : "..."} 
                    className="flex-1 h-14 bg-muted/10 border-none rounded-2xl px-6 font-medium"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  />
                  <Button 
                    size="icon" 
                    className="h-14 w-14 rounded-2xl bg-primary shadow-xl hover:scale-105 transition-transform"
                    onClick={handleSend}
                    disabled={loading || !input.trim()}
                  >
                    <Send className={cn("h-6 w-6", dir === "rtl" ? "rotate-180" : "")} />
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
