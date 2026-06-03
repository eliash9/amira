"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { Trash2, ArrowLeft } from "lucide-react";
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
      
      const mockUser = {
        uid: "guest-user",
        displayName: "Guest Customer",
      };

      const orderData = {
        userId: mockUser.uid,
        customerName: mockUser.displayName,
        items: cart,
        totalAmount: totalPrice,
        status: "pending",
        timestamp: serverTimestamp(),
      };

      try {
        // If keys are valid, this works. If keys are dummy, it hangs. We use Promise.race to force a timeout.
        const addDocPromise = addDoc(collection(db, "orders"), orderData);
        const timeoutPromise = new Promise((_, reject) => 
          setTimeout(() => reject(new Error("Firebase connection timeout (likely using dummy keys)")), 2000)
        );
        
        const docRef = await Promise.race([addDocPromise, timeoutPromise]) as any;
        await triggerPaymentGateway(docRef.id);
      } catch (e) {
        console.warn("Firebase addDoc failed or timed out. Simulating order...", e);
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
      
      // Simulate Snap Payment Modal
      alert(`Simulating Midtrans Snap Payment...\nToken: ${data.token}\nOrder ID: ${orderId}`);
      
      clearCart();
      router.push("/merchant/dashboard"); // Redirect to merchant dashboard directly for testing
    } catch (err) {
      console.error("Payment API Error", err);
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <header className="bg-white px-4 py-4 flex items-center gap-3 shadow-sm sticky top-0 z-10">
        <Link href="/" className="p-2 -ml-2 rounded-full hover:bg-gray-100">
          <ArrowLeft className="w-6 h-6 text-gray-700" />
        </Link>
        <h1 className="text-xl font-bold text-gray-900">Your Cart</h1>
      </header>

      <div className="flex-1 p-4 pb-32">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <p className="mb-4">Your cart is empty.</p>
            <Link href="/" className="text-burgundy font-bold">
              Browse Menu
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item.cartItemId} className="bg-white p-4 rounded-2xl shadow-sm flex items-center gap-4">
                <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-cover rounded-xl" />
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800 text-sm leading-tight">{item.name}</h3>
                  {item.category !== "Pastry" && (
                    <p className="text-xs text-gray-500 mt-1">
                      {item.customizations.size} • {item.customizations.sugar} • {item.customizations.ice}
                    </p>
                  )}
                  <div className="mt-2 flex items-center justify-between">
                    <span className="font-bold text-burgundy text-sm">
                      {item.quantity} x Rp {item.price.toLocaleString("id-ID")}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => removeFromCart(item.cartItemId)}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {cart.length > 0 && (
        <div className="fixed bottom-16 w-full max-w-[480px] bg-white border-t p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
          <div className="flex justify-between items-center mb-4">
            <span className="text-gray-600 font-medium">Total</span>
            <span className="text-xl font-black text-gray-900">Rp {totalPrice.toLocaleString("id-ID")}</span>
          </div>

          <button
            onClick={handleCheckout}
            disabled={isLoading}
            className="w-full bg-burgundy hover:bg-burgundy-light text-white font-bold py-3.5 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
          >
            {isLoading ? "Processing..." : "Pay Now"}
          </button>
        </div>
      )}
    </div>
  );
}
