
"use client";

import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, ShoppingBag, Tag } from "lucide-react";
import Image from "next/image";

export default function MarketplacePage() {
  const { t } = useLanguage();

  const mockProducts = [
    { id: 1, name: "Tradition Blend Coffee", price: "$25", category: "Food & Beverage", image: "https://picsum.photos/seed/coffee/400/300" },
    { id: 2, name: "Handcrafted Leather Bag", price: "$120", category: "Fashion", image: "https://picsum.photos/seed/bag/400/300" },
    { id: 3, name: "Digital Marketing Audit", price: "$200", category: "Services", image: "https://picsum.photos/seed/audit/400/300" },
    { id: 4, name: "Organic Honey (Sidra)", price: "$45", category: "Health", image: "https://picsum.photos/seed/honey/400/300" }
  ];

  return (
    <main className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 bg-muted/20 py-16 sm:py-24">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-headline font-bold text-primary mb-4">{t("marketplace.title")}</h1>
            <p className="text-lg text-muted-foreground">{t("marketplace.subtitle")}</p>
          </div>

          <div className="max-w-md mx-auto mb-16">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input placeholder={t("marketplace.search")} className="pl-10 h-12 shadow-sm" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {mockProducts.map((product) => (
              <Card key={product.id} className="overflow-hidden hover:shadow-xl transition-all border-primary/10">
                <div className="relative h-48 w-full">
                  <Image src={product.image} alt={product.name} fill className="object-cover" />
                </div>
                <CardHeader className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{product.name}</CardTitle>
                      <CardDescription className="flex items-center gap-1 mt-1">
                        <Tag className="h-3 w-3" />
                        {product.category}
                      </CardDescription>
                    </div>
                    <span className="font-bold text-primary">{product.price}</span>
                  </div>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <button className="w-full bg-primary text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors">
                    <ShoppingBag className="h-4 w-4" />
                    View Details
                  </button>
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
