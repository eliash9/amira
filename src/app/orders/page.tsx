"use client";

import { Coffee, Package, Clock, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function OrdersPage() {
  // Using mock data for demonstration since Firebase is unconfigured
  const mockOrders = [
    {
      id: "mock-order-1",
      date: "Today, 10:30 AM",
      status: "processing",
      items: [
        { name: "Kopi Kenangan Mantan", qty: 1 },
        { name: "Croissant Butter", qty: 1 },
      ],
      total: 34000
    },
    {
      id: "mock-order-2",
      date: "Yesterday, 14:15 PM",
      status: "completed",
      items: [
        { name: "Americano", qty: 2 },
      ],
      total: 30000
    }
  ];

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <header className="bg-white px-4 py-6 shadow-sm sticky top-0 z-10">
        <h1 className="text-2xl font-black text-gray-900">My Orders</h1>
      </header>

      <div className="flex-1 p-4 pb-24 overflow-y-auto space-y-4">
        {mockOrders.map((order) => (
          <div key={order.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <div className="flex justify-between items-start mb-3 pb-3 border-b border-gray-100">
              <div>
                <p className="text-xs text-gray-500 mb-1">{order.date}</p>
                <p className="font-mono text-xs text-gray-400">ID: {order.id}</p>
              </div>
              <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                order.status === 'processing' 
                  ? 'bg-blue-50 text-blue-600' 
                  : 'bg-green-50 text-green-600'
              }`}>
                {order.status === 'processing' ? <Clock className="w-3.5 h-3.5" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                {order.status.toUpperCase()}
              </div>
            </div>
            
            <div className="space-y-2 mb-4">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-sm">
                  <span className="text-gray-700"><span className="font-medium">{item.qty}x</span> {item.name}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-gray-100">
              <span className="text-gray-500 text-sm font-medium">Total</span>
              <span className="font-bold text-burgundy">Rp {order.total.toLocaleString("id-ID")}</span>
            </div>
          </div>
        ))}
        
        <div className="pt-4 flex justify-center">
          <Link href="/" className="text-burgundy font-semibold text-sm flex items-center gap-2 px-4 py-2 bg-burgundy/10 rounded-full hover:bg-burgundy/20 transition-colors">
            <Coffee className="w-4 h-4" />
            Order More Coffee
          </Link>
        </div>
      </div>
    </div>
  );
}
