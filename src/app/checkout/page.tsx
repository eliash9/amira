"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { Trash2, ArrowLeft, ShoppingBag, Tag } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { cart, removeFromCart, totalPrice, clearCart } = useCart();
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleCheckout = async () => {
    if (cart.length === 0) return;
    try {
      setIsLoading(true);
      const mockUser = { uid: "guest-user", displayName: "Guest Customer" };
      const orderData = {
        userId: mockUser.uid,
        customerName: mockUser.displayName,
        items: cart,
        totalAmount: totalPrice,
        status: "pending",
        timestamp: serverTimestamp(),
      };

      try {
        const addDocPromise = addDoc(collection(db, "orders"), orderData);
        const timeoutPromise = new Promise((_, reject) =>
          setTimeout(() => reject(new Error("timeout")), 2000)
        );
        const docRef = await Promise.race([addDocPromise, timeoutPromise]) as any;
        await triggerPaymentGateway(docRef.id);
      } catch (e) {
        await triggerPaymentGateway("mock-order-" + Date.now());
      }
    } catch (error) {
      console.error("Checkout error", error);
    } finally {
      setIsLoading(false);
    }
  };

  const triggerPaymentGateway = async (orderId: string) => {
    try {
      const res = await fetch("/api/payment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, amount: totalPrice }),
      });
      const data = await res.json();
      alert(`Simulasi Midtrans Snap...\nToken: ${data.token}\nOrder ID: ${orderId}`);
      clearCart();
      router.push("/merchant/dashboard");
    } catch (err) {
      console.error("Payment API Error", err);
    }
  };

  const deliveryFee = 0;
  const platformFee = 1000;
  const grandTotal = totalPrice + deliveryFee + platformFee;

  return (
    <div className="flex flex-col min-h-full bg-warm">
      {/* Header */}
      <header className="bg-white px-4 py-4 flex items-center gap-3 border-b border-stone-100 sticky top-0 z-10">
        <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-stone-100 transition-colors">
          <ArrowLeft className="w-5 h-5 text-gray-700" />
        </Link>
        <div>
          <h1 className="text-base font-extrabold text-gray-900">Keranjangmu</h1>
          {cart.length > 0 && (
            <p className="text-xs text-stone-400">{cart.length} item dipilih</p>
          )}
        </div>
      </header>

      <div className="flex-1 p-4 pb-44">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center px-6">
            <div className="w-24 h-24 bg-primary-muted rounded-full flex items-center justify-center mb-4">
              <ShoppingBag className="w-10 h-10 text-primary opacity-50" />
            </div>
            <h2 className="text-lg font-extrabold text-gray-800 mb-2">Keranjangmu masih kosong</h2>
            <p className="text-sm text-stone-400 mb-6 leading-relaxed">
              Waktunya pilih kopi favoritmu!<br/>Buat harimu lebih bermakna. ☕
            </p>
            <Link
              href="/"
              className="bg-primary text-white font-bold px-6 py-3 rounded-2xl shadow-lg shadow-primary/25 text-sm"
            >
              Lihat Menu
            </Link>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="space-y-3 mb-4">
              {cart.map((item) => (
                <div key={item.cartItemId} className="bg-white p-3.5 rounded-2xl flex items-center gap-3 shadow-sm border border-stone-100">
                  <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-cover rounded-xl shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 text-sm leading-tight truncate">{item.name}</h3>
                    {item.category !== "Pastry" && (
                      <div className="flex flex-wrap gap-1 mt-1">
                        {[item.customizations.size, item.customizations.sugar, item.customizations.ice].map((c, i) => (
                          <span key={i} className="text-[10px] font-semibold bg-stone-100 text-stone-500 px-1.5 py-0.5 rounded-md">
                            {c}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="flex items-center justify-between mt-2">
                      <span className="font-extrabold text-primary text-sm">
                        {item.quantity}x · Rp {(item.price * item.quantity).toLocaleString("id-ID")}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.cartItemId)}
                    className="p-2 text-stone-300 hover:text-red-400 hover:bg-red-50 rounded-full transition-colors shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Promo Code */}
            <div className="bg-white rounded-2xl p-3.5 border border-stone-100 flex items-center gap-3 mb-4 shadow-sm">
              <Tag className="w-4 h-4 text-primary shrink-0" />
              <input
                placeholder="Punya kode promo? Masukkan di sini"
                className="flex-1 text-sm placeholder:text-stone-400 focus:outline-none bg-transparent"
              />
              <button className="text-xs font-bold text-primary">Pakai</button>
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-stone-100 space-y-2.5">
              <h3 className="font-extrabold text-sm text-gray-900 mb-3">Ringkasan Pesanan</h3>
              <div className="flex justify-between text-sm">
                <span className="text-stone-500">Subtotal</span>
                <span className="font-semibold text-gray-800">Rp {totalPrice.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-stone-500">Biaya platform</span>
                <span className="font-semibold text-gray-800">Rp {platformFee.toLocaleString("id-ID")}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-stone-500">Biaya pengiriman</span>
                <span className="font-semibold text-green-600">Gratis</span>
              </div>
              <div className="border-t border-stone-100 pt-2.5 flex justify-between">
                <span className="font-extrabold text-gray-900">Total</span>
                <span className="font-extrabold text-primary text-lg">Rp {grandTotal.toLocaleString("id-ID")}</span>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Bottom Action */}
      {cart.length > 0 && (
        <div className="fixed bottom-16 w-full max-w-[480px] bg-white px-4 py-4 border-t border-stone-100 shadow-[0_-8px_20px_rgba(0,0,0,0.06)]">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-xs text-stone-400 font-medium">Total Pembayaran</p>
              <p className="text-xl font-extrabold text-primary">Rp {grandTotal.toLocaleString("id-ID")}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-stone-400">Pick-up di</p>
              <p className="text-xs font-bold text-gray-800">Grand Indonesia</p>
            </div>
          </div>
          <button
            onClick={handleCheckout}
            disabled={isLoading}
            className="w-full bg-primary hover:bg-primary-dark text-white font-extrabold py-3.5 rounded-2xl transition-all active:scale-[0.98] shadow-lg shadow-primary/25 text-sm"
          >
            {isLoading ? "Memproses..." : "Bayar Sekarang 🔒"}
          </button>
        </div>
      )}
    </div>
  );
}
