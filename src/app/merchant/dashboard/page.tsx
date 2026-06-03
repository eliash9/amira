"use client";

import { useEffect, useState } from "react";
import { db } from "@/lib/firebase";
import { collection, query, onSnapshot, orderBy, doc, updateDoc, where } from "firebase/firestore";
import { CheckCircle2, Clock, Coffee } from "lucide-react";

interface OrderItem {
  cartItemId: string;
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  customizations: {
    size: string;
    sugar: string;
    ice: string;
  };
}

interface Order {
  id: string;
  customerName: string;
  items: OrderItem[];
  status: "pending" | "processing" | "ready" | "completed";
  totalAmount: number;
  timestamp: any;
}

export default function MerchantDashboard() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    
    const setMockData = () => {
      setOrders([
        {
          id: "mock-" + Date.now(),
          customerName: "Guest Customer",
          status: "processing",
          totalAmount: 43000,
          timestamp: new Date(),
          items: [
            {
              id: "p1",
              cartItemId: "p1-Large-Less-Normal",
              name: "Kopi Kenangan Mantan",
              category: "Coffee",
              price: 19000,
              quantity: 1,
              customizations: { size: "Large", sugar: "Less", ice: "Normal" }
            },
            {
              id: "p6",
              cartItemId: "p6-Regular-Normal-Normal",
              name: "Croissant Butter",
              category: "Pastry",
              price: 15000,
              quantity: 1,
              customizations: { size: "Regular", sugar: "Normal", ice: "Normal" }
            }
          ]
        }
      ]);
      setLoading(false);
    };

    try {
      const q = query(
        collection(db, "orders"),
        where("status", "in", ["processing", "ready"]),
        orderBy("timestamp", "asc")
      );

      const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          clearTimeout(timeoutId);
          // Only use real data if it actually exists (which it won't with dummy keys)
          if (!snapshot.empty) {
            const fetchedOrders = snapshot.docs.map((doc) => ({
              id: doc.id,
              ...doc.data(),
            })) as Order[];
            setOrders(fetchedOrders);
            setLoading(false);
          } else if (snapshot.metadata.fromCache) {
             // If from cache and empty (due to offline), fallback to mock
             setMockData();
          } else {
            setOrders([]);
            setLoading(false);
          }
        },
        (error) => {
          console.error("Firestore listener error:", error);
          clearTimeout(timeoutId);
          setMockData();
        }
      );

      // Timeout fallback for dummy keys
      timeoutId = setTimeout(() => {
        setMockData();
      }, 1500);

      return () => {
        unsubscribe();
        clearTimeout(timeoutId);
      };
    } catch (e) {
      console.warn("Firebase not configured properly.", e);
      setMockData();
    }
  }, []);

  const updateOrderStatus = async (orderId: string, newStatus: "ready" | "completed") => {
    try {
      // Optimistic update for mock
      if (orderId.startsWith("mock-")) {
        setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o).filter(o => o.status !== "completed"));
        return;
      }
      
      const orderRef = doc(db, "orders", orderId);
      await updateDoc(orderRef, { status: newStatus });
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-full max-w-2xl bg-white min-h-screen shadow-2xl relative flex flex-col">
        <header className="bg-burgundy text-white px-6 py-5 shadow-md">
          <div className="flex items-center gap-3 mb-1">
            <Coffee className="w-6 h-6" />
            <h1 className="text-2xl font-black">Merchant Dashboard</h1>
          </div>
          <p className="text-burgundy-light text-sm font-medium">Real-time Order Tracker</p>
        </header>

        <main className="flex-1 p-6 overflow-y-auto">
          {loading ? (
            <div className="flex items-center justify-center h-40">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-burgundy"></div>
            </div>
          ) : orders.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-gray-400">
              <CheckCircle2 className="w-16 h-16 mb-4 text-gray-300" />
              <p className="text-lg font-medium">No active orders</p>
              <p className="text-sm">Time to clean the espresso machine!</p>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <div key={order.id} className="bg-white border rounded-2xl p-5 shadow-sm">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h2 className="font-bold text-lg text-gray-900">{order.customerName}</h2>
                      <p className="text-xs text-gray-500 font-mono">ID: {order.id}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                      order.status === "ready" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                    }`}>
                      {order.status.toUpperCase()}
                    </span>
                  </div>

                  <div className="space-y-3 mb-6 bg-gray-50 p-4 rounded-xl">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-gray-800 text-sm">
                            {item.quantity}x {item.name}
                          </p>
                          {item.category !== "Pastry" && (
                            <p className="text-xs text-gray-500 mt-0.5">
                              {item.customizations.size} | {item.customizations.sugar} Sugar | {item.customizations.ice} Ice
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    {order.status === "processing" && (
                      <button
                        onClick={() => updateOrderStatus(order.id, "ready")}
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 text-sm"
                      >
                        <Clock className="w-4 h-4" />
                        Mark as Ready
                      </button>
                    )}
                    {order.status === "ready" && (
                      <button
                        onClick={() => updateOrderStatus(order.id, "completed")}
                        className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2 text-sm"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        Complete Order
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
