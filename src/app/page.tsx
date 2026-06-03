"use client";

import { useState } from "react";
import { mockProducts } from "@/data/mockProducts";
import CustomizationModal from "@/components/CustomizationModal";
import { Product } from "@/context/CartContext";
import { Search } from "lucide-react";

export default function MenuPage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categories = ["All", "Coffee", "Non-Coffee", "Pastry"];
  
  const filteredProducts = activeCategory === "All" 
    ? mockProducts 
    : mockProducts.filter((p) => p.category === activeCategory);

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Sticky Top Section containing Header & Categories */}
      <div className="sticky top-0 z-10 bg-white shadow-sm border-b">
        {/* Header */}
        <header className="px-4 pt-6 pb-4">
          <h1 className="text-2xl font-black text-gray-900 mb-4">
            Welcome to <span className="text-burgundy">KopiMVP</span>
          </h1>
          <div className="relative">
            <input 
              type="text" 
              placeholder="Search for coffee, pastry..." 
              className="w-full bg-gray-100 rounded-full py-3 px-12 text-sm focus:outline-none focus:ring-2 focus:ring-burgundy/20"
            />
            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-3" />
          </div>
        </header>

        {/* Categories */}
        <div className="px-4 pb-4 overflow-x-auto no-scrollbar flex gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`whitespace-nowrap px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                activeCategory === cat
                  ? "bg-burgundy text-white shadow-md shadow-burgundy/20"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Product List */}
      <div className="flex-1 p-4 grid gap-4 grid-cols-2 pb-24">
        {filteredProducts.map((product) => (
          <div 
            key={product.id} 
            className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col active:scale-95 transition-transform"
            onClick={() => setSelectedProduct(product)}
          >
            <img 
              src={product.imageUrl} 
              alt={product.name}
              className="w-full h-32 object-cover"
            />
            <div className="p-3 flex flex-col flex-1 justify-between">
              <div>
                <h3 className="font-bold text-gray-800 text-sm leading-tight mb-1">{product.name}</h3>
                <p className="text-xs text-gray-500 line-clamp-2 mb-2">{product.description}</p>
              </div>
              <div className="flex items-center justify-between mt-auto">
                <span className="font-bold text-burgundy text-sm">
                  Rp {product.price.toLocaleString("id-ID")}
                </span>
                <button className="bg-burgundy/10 text-burgundy p-1.5 rounded-full hover:bg-burgundy hover:text-white transition-colors">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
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
