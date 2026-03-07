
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
import { Brain, Send, User, Cpu, Loader2, Globe } from "lucide-react";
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
  }, []);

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

  const dialects = ["Modern Standard", "Egyptian", "Gulf/Khaleeji", "Levantine", "Maghrebi", "Global Professional"];
  const tones = ["Friendly", "Expert", "Persuasive", "Concise", "Formal"];

  return (
    <main className="min-h-screen flex flex-col bg-background" dir={dir}>
      <Navbar />
      <div className="flex-1 py-12 px-4 sm:px-6">
        <div className="container mx-auto max-w-5xl">
          <header className="text-center mb-12 space-y-4">
            <div className="mx-auto h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-inner border border-primary/5">
              <Brain className="h-8 w-8 animate-pulse" />
            </div>
            <h1 className="text-3xl md:text-5xl font-headline font-bold text-primary">
              {mounted ? t("chatbot.title") : "Sidra Neural Chatbot"}
            </h1>
            <p className="text-sm md:text-base text-muted-foreground font-medium">
              {mounted ? t("chatbot.subtitle") : ""}
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <Card className="lg:col-span-1 neural-glass rounded-[2rem] h-fit">
              <CardHeader className="pb-4">
                <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-primary/60 flex items-center gap-2">
                  <Globe size={14} />
                  Neural Config
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">Dialect</label>
                  <Select value={dialect} onValueChange={setDialect}>
                    <SelectTrigger className="bg-muted/10 border-none rounded-xl text-xs h-10">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl">
                      {dialects.map(d => <SelectItem key={d} value={d} className="text-xs">{d}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">Tone</label>
                  <Select value={tone} onValueChange={setTone}>
                    <SelectTrigger className="bg-muted/10 border-none rounded-xl text-xs h-10">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl">
                      {tones.map(t => <SelectItem key={t} value={t} className="text-xs">{t}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="p-4 bg-primary/5 rounded-2xl border border-primary/10">
                  <p className="text-[9px] font-bold text-primary leading-relaxed">AI cultural adaptation logic active.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="lg:col-span-3 neural-glass rounded-[2.5rem] overflow-hidden flex flex-col h-[550px] shadow-2xl">
              <ScrollArea className="flex-1 p-6">
                <div className="space-y-6">
                  {messages.map((m) => (
                    <div key={m.id} className={cn("flex gap-3", m.sender === "user" ? "flex-row-reverse" : "")}>
                      <div className={cn(
                        "h-9 w-9 rounded-xl flex items-center justify-center shrink-0 border",
                        m.sender === "user" ? "bg-primary text-white" : "bg-background text-primary"
                      )}>
                        {m.sender === "user" ? <User size={16} /> : <Cpu size={16} />}
                      </div>
                      <div className={cn(
                        "p-4 rounded-[1.5rem] max-w-[85%] text-xs leading-relaxed font-medium shadow-sm",
                        m.sender === "user" ? "bg-primary text-white" : "bg-background/80 backdrop-blur-md border border-primary/5"
                      )}>
                        {m.text}
                        {mounted && (
                          <div className={cn(
                            "text-[8px] mt-2 font-bold opacity-60 uppercase tracking-tighter",
                            m.sender === "user" ? "text-right rtl:text-left" : "text-left rtl:text-right"
                          )}>
                            {m.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  {loading && (
                    <div className="flex gap-3">
                      <div className="h-9 w-9 rounded-xl bg-background border flex items-center justify-center text-primary shrink-0 animate-pulse">
                        <Cpu size={16} />
                      </div>
                      <div className="p-4 rounded-xl bg-muted/20 border border-primary/5">
                        <Loader2 className="h-4 w-4 animate-spin text-primary" />
                      </div>
                    </div>
                  )}
                  <div ref={scrollRef} />
                </div>
              </ScrollArea>

              <div className="p-6 bg-background/50 border-t border-primary/10">
                <div className="flex gap-3 items-center">
                  <Input 
                    placeholder={mounted ? t("chatbot.placeholder") : "..."} 
                    className="flex-1 h-12 bg-muted/10 border-none rounded-xl px-4 text-xs"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  />
                  <Button 
                    size="icon" 
                    className="h-12 w-12 rounded-xl bg-primary shadow-lg hover:scale-[1.05] transition-transform"
                    onClick={handleSend}
                    disabled={loading || !input.trim()}
                  >
                    <Send size={18} className={dir === "rtl" ? "rotate-180" : ""} />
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
