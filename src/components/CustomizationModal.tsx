"use client";

import { useState } from "react";
import { Product, Customizations, useCart } from "@/context/CartContext";
import { X } from "lucide-react";

interface CustomizationModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export default function CustomizationModal({
  product,
  isOpen,
  onClose,
}: CustomizationModalProps) {
  const { addToCart } = useCart();
  const [size, setSize] = useState<Customizations["size"]>("Regular");
  const [sugar, setSugar] = useState<Customizations["sugar"]>("Normal");
  const [ice, setIce] = useState<Customizations["ice"]>("Normal");

  if (!isOpen) return null;

  const handleAddToCart = () => {
    addToCart(product, { size, sugar, ice });
    onClose();
  };

  const isPastry = product.category === "Pastry";

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-[480px] rounded-t-2xl sm:rounded-2xl p-6 relative max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom-full sm:slide-in-from-bottom-0 sm:zoom-in-95">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-gray-100 rounded-full text-gray-500 hover:text-gray-800"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-xl font-bold text-gray-900 mb-2">Customize Order</h2>
        <div className="flex items-center gap-4 mb-6 pb-4 border-b">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-20 h-20 object-cover rounded-lg"
          />
          <div>
            <h3 className="font-semibold text-gray-800">{product.name}</h3>
            <p className="text-burgundy font-medium">Rp {product.price.toLocaleString("id-ID")}</p>
          </div>
        </div>

        {!isPastry ? (
          <div className="space-y-6">
            {/* Size */}
            <div>
              <h4 className="font-semibold text-sm mb-3 text-gray-700">Size</h4>
              <div className="flex gap-3">
                {["Regular", "Large"].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setSize(opt as any)}
                    className={`flex-1 py-2 px-4 rounded-xl text-sm font-medium transition-colors border ${
                      size === opt
                        ? "bg-burgundy text-white border-burgundy"
                        : "bg-white text-gray-700 border-gray-200 hover:border-burgundy"
                    }`}
                  >
                    {opt} {opt === "Large" && <span className="text-[10px] block">+Rp 5.000</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* Sugar */}
            <div>
              <h4 className="font-semibold text-sm mb-3 text-gray-700">Sugar Level</h4>
              <div className="flex gap-3">
                {["No Sugar", "Less", "Normal"].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setSugar(opt as any)}
                    className={`flex-1 py-2 px-4 rounded-xl text-sm font-medium transition-colors border ${
                      sugar === opt
                        ? "bg-burgundy text-white border-burgundy"
                        : "bg-white text-gray-700 border-gray-200 hover:border-burgundy"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Ice */}
            <div>
              <h4 className="font-semibold text-sm mb-3 text-gray-700">Ice Level</h4>
              <div className="flex gap-3">
                {["No Ice", "Less", "Normal"].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setIce(opt as any)}
                    className={`flex-1 py-2 px-4 rounded-xl text-sm font-medium transition-colors border ${
                      ice === opt
                        ? "bg-burgundy text-white border-burgundy"
                        : "bg-white text-gray-700 border-gray-200 hover:border-burgundy"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <p className="text-gray-500 text-sm mb-6">No customizations available for pastries.</p>
        )}

        <button
          onClick={handleAddToCart}
          className="w-full mt-8 bg-burgundy hover:bg-burgundy-light text-white font-bold py-3.5 rounded-xl transition-all active:scale-[0.98] shadow-lg shadow-burgundy/20"
        >
          Add to Cart - Rp {(product.price + (size === "Large" && !isPastry ? 5000 : 0)).toLocaleString("id-ID")}
        </button>
      </div>
    </div>
  );
}
