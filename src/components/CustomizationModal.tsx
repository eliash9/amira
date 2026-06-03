"use client";

import { useState } from "react";
import { Product, Customizations, useCart } from "@/context/CartContext";
import { X, Minus, Plus } from "lucide-react";

interface CustomizationModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export default function CustomizationModal({ product, isOpen, onClose }: CustomizationModalProps) {
  const { addToCart } = useCart();
  const [size, setSize] = useState<Customizations["size"]>("Regular");
  const [sugar, setSugar] = useState<Customizations["sugar"]>("Normal");
  const [ice, setIce] = useState<Customizations["ice"]>("Normal");
  const [qty, setQty] = useState(1);

  if (!isOpen) return null;

  const isPastry = product.category === "Pastry";
  const upcharge = size === "Large" && !isPastry ? 5000 : 0;
  const totalPrice = (product.price + upcharge) * qty;

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) {
      addToCart(product, { size, sugar, ice });
    }
    onClose();
  };

  const OptionButton = ({ value, selected, onClick, children }: any) => (
    <button
      onClick={onClick}
      className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all border-2 ${
        selected
          ? "bg-primary text-white border-primary shadow-sm"
          : "bg-white text-stone-600 border-stone-200 hover:border-primary/40"
      }`}
    >
      {children}
    </button>
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-white w-full max-w-[480px] rounded-t-3xl relative max-h-[92vh] overflow-y-auto">
        
        {/* Product Image Header */}
        <div className="relative h-48">
          <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur rounded-full shadow-md"
          >
            <X className="w-4 h-4 text-gray-700" />
          </button>
          <div className="absolute bottom-4 left-4 right-4">
            <h2 className="text-white font-extrabold text-xl leading-tight drop-shadow">{product.name}</h2>
            <p className="text-white/80 text-xs mt-1 drop-shadow">{product.description}</p>
          </div>
        </div>

        <div className="p-5 space-y-5">
          {!isPastry ? (
            <>
              {/* Size */}
              <div>
                <h4 className="text-xs font-extrabold text-stone-500 uppercase tracking-widest mb-2.5">Ukuran</h4>
                <div className="flex gap-2">
                  <OptionButton value="Regular" selected={size === "Regular"} onClick={() => setSize("Regular")}>
                    Regular<br/><span className="font-medium">355ml</span>
                  </OptionButton>
                  <OptionButton value="Large" selected={size === "Large"} onClick={() => setSize("Large")}>
                    Large<br/><span className="font-medium">+Rp 5.000</span>
                  </OptionButton>
                </div>
              </div>

              {/* Sugar */}
              <div>
                <h4 className="text-xs font-extrabold text-stone-500 uppercase tracking-widest mb-2.5">Tingkat Gula</h4>
                <div className="flex gap-2">
                  {(["No Sugar", "Less", "Normal"] as const).map((opt) => (
                    <OptionButton key={opt} selected={sugar === opt} onClick={() => setSugar(opt)}>
                      {opt === "No Sugar" ? "Tanpa Gula" : opt === "Less" ? "Kurang" : "Normal"}
                    </OptionButton>
                  ))}
                </div>
              </div>

              {/* Ice */}
              <div>
                <h4 className="text-xs font-extrabold text-stone-500 uppercase tracking-widest mb-2.5">Tingkat Es</h4>
                <div className="flex gap-2">
                  {(["No Ice", "Less", "Normal"] as const).map((opt) => (
                    <OptionButton key={opt} selected={ice === opt} onClick={() => setIce(opt)}>
                      {opt === "No Ice" ? "Tanpa Es" : opt === "Less" ? "Kurang" : "Normal"}
                    </OptionButton>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-center">
              <p className="text-2xl mb-1">🥐</p>
              <p className="text-sm font-bold text-amber-800">Nikmati kelembutannya!</p>
              <p className="text-xs text-amber-600 mt-0.5">Tidak ada kustomisasi untuk pastry</p>
            </div>
          )}

          {/* Quantity + Add to Cart */}
          <div className="border-t border-stone-100 pt-4">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-extrabold text-stone-500 uppercase tracking-widest">Jumlah</span>
              <div className="flex items-center gap-3 bg-stone-100 rounded-full px-1 py-1">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-7 h-7 bg-white rounded-full flex items-center justify-center shadow-sm disabled:opacity-40"
                  disabled={qty === 1}
                >
                  <Minus className="w-3 h-3 text-gray-700" />
                </button>
                <span className="w-5 text-center font-bold text-gray-900 text-sm">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="w-7 h-7 bg-primary rounded-full flex items-center justify-center shadow-sm shadow-primary/30"
                >
                  <Plus className="w-3 h-3 text-white" />
                </button>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              className="w-full bg-primary hover:bg-primary-dark text-white font-extrabold py-4 rounded-2xl transition-all active:scale-[0.98] shadow-lg shadow-primary/25 flex items-center justify-between px-5"
            >
              <span>Tambah ke Keranjang</span>
              <span className="bg-white/20 px-3 py-1 rounded-xl text-sm">
                Rp {totalPrice.toLocaleString("id-ID")}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
