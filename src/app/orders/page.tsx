"use client";

import { Coffee, Package, Clock, CheckCircle2, ChevronRight, Bike } from "lucide-react";
import Link from "next/link";

const statusConfig = {
  processing: {
    label: "Sedang Diproses",
    color: "bg-blue-50 text-blue-600",
    icon: Clock,
    bar: "bg-blue-500",
    width: "w-1/2",
    hint: "Barista sedang meracik kopi favoritmu ☕",
  },
  ready: {
    label: "Siap Diambil",
    color: "bg-green-50 text-green-600",
    icon: Package,
    bar: "bg-green-500",
    width: "w-3/4",
    hint: "Minumanmu sudah siap! Segera ke konter ya. 🎉",
  },
  completed: {
    label: "Selesai",
    color: "bg-stone-100 text-stone-500",
    icon: CheckCircle2,
    bar: "bg-stone-400",
    width: "w-full",
    hint: "Terima kasih sudah memesan. Sampai jumpa lagi! ❤️",
  },
};

export default function OrdersPage() {
  const mockOrders = [
    {
      id: "KK-20240603-001",
      date: "Hari ini, 10:30",
      status: "processing" as const,
      outlet: "Grand Indonesia, Jakarta",
      items: [
        { name: "Kopi Kenangan Mantan", spec: "Large • Kurang Gula", qty: 1 },
        { name: "Croissant Butter", qty: 1 },
      ],
      total: 39000,
    },
    {
      id: "KK-20240602-018",
      date: "Kemarin, 14:15",
      status: "completed" as const,
      outlet: "SCBD, Jakarta Selatan",
      items: [
        { name: "Americano", spec: "Regular • Normal", qty: 2 },
      ],
      total: 30000,
    },
  ];

  return (
    <div className="flex flex-col min-h-full bg-warm">
      <header className="bg-white px-4 pt-5 pb-4 border-b border-stone-100 sticky top-0 z-10">
        <h1 className="text-xl font-extrabold text-gray-900">Pesananku</h1>
        <p className="text-xs text-stone-400 mt-0.5">Pantau status pesananmu secara real-time</p>
      </header>

      <div className="flex-1 p-4 pb-28 space-y-4">
        {mockOrders.map((order) => {
          const s = statusConfig[order.status];
          const StatusIcon = s.icon;
          return (
            <div key={order.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100">
              {/* Status Banner */}
              <div className={`px-4 py-3 flex items-center justify-between ${s.color} bg-opacity-50`}>
                <div className="flex items-center gap-2">
                  <StatusIcon className="w-4 h-4" />
                  <span className="text-xs font-extrabold uppercase tracking-wider">{s.label}</span>
                </div>
                <span className="text-xs font-mono font-bold opacity-70">{order.id}</span>
              </div>

              {/* Progress Bar */}
              <div className="h-1 bg-stone-100">
                <div className={`h-full ${s.bar} ${s.width} transition-all duration-500 rounded-r-full`} />
              </div>

              <div className="p-4">
                {/* Hint */}
                <p className="text-xs text-stone-500 italic mb-3">{s.hint}</p>

                {/* Outlet */}
                <div className="flex items-center gap-1.5 mb-3 pb-3 border-b border-stone-100">
                  <Bike className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span className="text-xs font-semibold text-stone-600">Ambil di: {order.outlet}</span>
                  <span className="ml-auto text-[10px] text-stone-400">{order.date}</span>
                </div>

                {/* Items */}
                <div className="space-y-2 mb-3">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-bold text-gray-800">
                          <span className="text-primary">{item.qty}×</span> {item.name}
                        </p>
                        {"spec" in item && item.spec && (
                          <p className="text-[11px] text-stone-400">{item.spec}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                  <span className="font-extrabold text-primary">Rp {order.total.toLocaleString("id-ID")}</span>
                  <button className="text-xs font-bold text-stone-400 flex items-center gap-0.5 hover:text-primary transition-colors">
                    Pesan lagi <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        <div className="flex justify-center pt-2">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm font-bold text-primary bg-primary-muted px-5 py-3 rounded-full"
          >
            <Coffee className="w-4 h-4" />
            Pesan Lagi
          </Link>
        </div>
      </div>
    </div>
  );
}
