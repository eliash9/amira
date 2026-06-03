"use client";

import { useState } from "react";
import { mockProducts } from "@/data/mockProducts";
import CustomizationModal from "@/components/CustomizationModal";
import { Product } from "@/context/CartContext";
import { Search, Bell, MapPin, Heart } from "lucide-react";

export default function MenuPage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    { label: "Semua", value: "All" },
    { label: "☕ Kopi", value: "Coffee" },
    { label: "🥤 Non-Kopi", value: "Non-Coffee" },
    { label: "🥐 Pastry", value: "Pastry" },
  ];

  const filteredProducts = mockProducts.filter((p) => {
    const catMatch = activeCategory === "Semua" || p.category === categories.find(c => c.label === activeCategory)?.value;
    const searchMatch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return catMatch && searchMatch;
  });

  return (
    <div className="flex flex-col min-h-full bg-warm">

      {/* Sticky Header */}
      <div className="sticky top-0 z-10 bg-white shadow-sm">
        {/* Top Bar */}
        <div className="px-4 pt-5 pb-3 flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold text-stone-400 uppercase tracking-widest">Selamat Datang 👋</p>
            <h1 className="text-xl font-extrabold text-gray-900 leading-tight mt-0.5">
              Kenangan apa hari ini?
            </h1>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <button className="relative p-2 bg-stone-100 rounded-full">
              <Bell className="w-4.5 h-4.5 text-stone-500" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-primary rounded-full" />
            </button>
          </div>
        </div>

        {/* Location */}
        <div className="px-4 pb-3 flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
          <span className="text-xs text-stone-500 font-medium">Grand Indonesia, Jakarta Pusat</span>
        </div>

        {/* Search */}
        <div className="px-4 pb-3">
          <div className="relative">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari minuman favoritmu..."
              className="w-full bg-stone-100 rounded-xl py-2.5 pl-10 pr-4 text-sm placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="px-4 pb-3 flex gap-2 overflow-x-auto">
          {categories.map((cat) => {
            const isActive = activeCategory === cat.label;
            return (
              <button
                key={cat.label}
                onClick={() => setActiveCategory(cat.label)}
                className={`whitespace-nowrap px-4 py-1.5 rounded-full text-xs font-bold transition-all border ${
                  isActive
                    ? "bg-primary text-white border-primary shadow-sm"
                    : "bg-white text-stone-500 border-stone-200 hover:border-primary/40"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Promo Banner */}
      <div className="px-4 pt-4 pb-2">
        <div className="bg-gradient-to-r from-primary to-red-700 rounded-2xl p-4 text-white relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/10 rounded-full" />
          <div className="absolute -right-2 bottom-2 w-16 h-16 bg-white/5 rounded-full" />
          <p className="text-[10px] font-bold uppercase tracking-widest text-red-200 mb-1">Promo Spesial</p>
          <h2 className="text-base font-extrabold leading-snug">Beli 1 Gratis 1<br/>Setiap Selasa! ☕❤️</h2>
          <p className="text-[11px] text-red-100 mt-1.5 font-medium">Min. transaksi Rp 25.000 • Berlaku s/d 30 Juni</p>
        </div>
      </div>

      {/* Section Label */}
      <div className="px-4 pt-4 pb-2 flex items-center justify-between">
        <h2 className="text-sm font-extrabold text-gray-800">
          {activeCategory === "Semua" ? "Menu Pilihan" : categories.find(c => c.label === activeCategory)?.label}
        </h2>
        <span className="text-xs text-stone-400 font-medium">{filteredProducts.length} item</span>
      </div>

      {/* Product Grid */}
      <div className="px-4 pb-28 grid gap-3 grid-cols-2">
        {filteredProducts.length === 0 ? (
          <div className="col-span-2 py-16 text-center">
            <p className="text-4xl mb-3">☕</p>
            <p className="font-bold text-gray-600">Menu tidak ditemukan</p>
            <p className="text-xs text-stone-400 mt-1">Coba kata kunci lain</p>
          </div>
        ) : filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl shadow-sm overflow-hidden flex flex-col active:scale-95 transition-transform cursor-pointer border border-stone-100"
            onClick={() => setSelectedProduct(product)}
          >
            <div className="relative">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-36 object-cover"
              />
              <button className="absolute top-2 right-2 p-1.5 bg-white/80 backdrop-blur-sm rounded-full shadow">
                <Heart className="w-3.5 h-3.5 text-stone-400" />
              </button>
              {product.category === "Coffee" && (
                <span className="absolute bottom-2 left-2 bg-white/90 text-primary text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Terlaris
                </span>
              )}
            </div>
            <div className="p-3 flex flex-col flex-1 justify-between">
              <div>
                <h3 className="font-bold text-gray-900 text-sm leading-tight">{product.name}</h3>
                <p className="text-[11px] text-stone-400 line-clamp-1 mt-0.5">{product.description}</p>
              </div>
              <div className="flex items-center justify-between mt-2">
                <span className="font-extrabold text-primary text-sm">
                  Rp {product.price.toLocaleString("id-ID")}
                </span>
                <div className="bg-primary w-7 h-7 rounded-full flex items-center justify-center shadow-sm shadow-primary/30">
                  <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedProduct && (
        <CustomizationModal
          product={selectedProduct}
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </div>
  );
}
