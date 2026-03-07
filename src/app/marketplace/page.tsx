"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, ShoppingBag, Sparkles } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function MarketplacePage() {
  const { t, dir } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", label: t("marketplace.categories.all") },
    { id: "visuals", label: t("marketplace.categories.visuals") },
    { id: "copy", label: t("marketplace.categories.copy") },
    { id: "strategy", label: t("marketplace.categories.strategy") }
  ];

  const mockProducts = [
    { id: 1, name: "Neural Visual Blend", price: "$45", category: "visuals", image: "https://picsum.photos/seed/ai-visual/400/300", description: "Hyper-realistic brand imagery synthesis." },
    { id: 2, name: "Post-Human Strategy", price: "$120", category: "strategy", image: "https://picsum.photos/seed/strategy/400/300", description: "Market analysis derived from 1PB of neural data." },
    { id: 3, name: "Linguistic Optimizer", price: "$30", category: "copy", image: "https://picsum.photos/seed/copywriting/400/300", description: "Persuasive copy tuned for subconscious engagement." },
    { id: 4, name: "Omnichannel Core", price: "$85", category: "strategy", image: "https://picsum.photos/seed/omnichannel/400/300", description: "Unified ecosystem for global brand presence." },
    { id: 5, name: "Shadow Visuals", price: "$60", category: "visuals", image: "https://picsum.photos/seed/shadow/400/300", description: "Cinematic depth for digital marketing pulses." },
    { id: 6, name: "Semantic Generator", price: "$25", category: "copy", image: "https://picsum.photos/seed/semantic/400/300", description: "Context-aware content for massive distribution." }
  ];

  const filteredProducts = activeCategory === "all" 
    ? mockProducts 
    : mockProducts.filter(p => p.category === activeCategory);

  return (
    <main className="min-h-screen flex flex-col bg-background" dir={dir}>
      <Navbar />
      <div className="flex-1 py-16 sm:py-24">
        <div className="container mx-auto px-6">
          <header className="text-center mb-16 space-y-4">
            <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 px-4 py-1 text-[10px] font-bold uppercase tracking-widest">
              High-Fidelity Assets
            </Badge>
            <h1 className="text-5xl font-headline font-bold text-primary">{t("marketplace.title")}</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">{t("marketplace.subtitle")}</p>
          </header>

          <div className="flex flex-col md:flex-row gap-8 mb-16 items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <Button 
                  key={cat.id} 
                  variant={activeCategory === cat.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveCategory(cat.id)}
                  className="rounded-full text-[11px] font-bold uppercase tracking-tighter px-6"
                >
                  {cat.label}
                </Button>
              ))}
            </div>
            <div className="relative w-full md:max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder={t("marketplace.search")} className="pl-10 h-10 bg-muted/20 border-none shadow-inner rounded-xl" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="overflow-hidden border-none bg-background/50 backdrop-blur-sm group hover:shadow-2xl transition-all duration-500 rounded-[2.5rem]">
                <div className="relative h-56 w-full overflow-hidden">
                  <Image 
                    src={product.image} 
                    alt={product.name} 
                    fill 
                    className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700" 
                  />
                  <div className="absolute top-4 right-4 bg-primary/90 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    {product.price}
                  </div>
                </div>
                <CardHeader className="p-6">
                  <div className="flex items-center gap-2 mb-2 text-primary">
                    <Sparkles className="h-4 w-4" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em]">{product.category}</span>
                  </div>
                  <CardTitle className="text-xl mb-2 group-hover:text-primary transition-colors">{product.name}</CardTitle>
                  <CardDescription className="text-sm line-clamp-2 leading-relaxed">
                    {product.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="p-6 pt-0">
                  <Button className="w-full bg-primary hover:bg-secondary hover:text-primary-foreground group-hover:scale-[1.02] transition-transform rounded-2xl py-6">
                    <ShoppingBag className="mr-2 h-4 w-4" />
                    {t("marketplace.buy")}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}