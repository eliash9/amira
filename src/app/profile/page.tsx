"use client";

import {
  Settings,
  Heart,
  MapPin,
  Bell,
  LogOut,
  ChevronRight,
  Star,
  Gift,
  HelpCircle,
  Shield,
} from "lucide-react";

export default function ProfilePage() {
  const points = 1240;

  const menuGroups = [
    {
      title: "Akun",
      items: [
        { icon: MapPin, label: "Alamat Tersimpan", desc: "Kelola lokasi pengambilan & pengiriman" },
        { icon: Heart, label: "Menu Favorit", desc: "Kamu punya 3 menu favorit" },
        { icon: Bell, label: "Notifikasi", desc: "Promo & update status pesanan" },
      ],
    },
    {
      title: "Lainnya",
      items: [
        { icon: Gift, label: "Referral & Hadiah", desc: "Ajak teman, dapatkan bonus poin" },
        { icon: HelpCircle, label: "Bantuan", desc: "FAQ & hubungi CS kami" },
        { icon: Shield, label: "Keamanan & Privasi", desc: "Atur data & keamanan akunmu" },
        { icon: Settings, label: "Pengaturan", desc: "Preferensi aplikasi" },
      ],
    },
  ];

  return (
    <div className="flex flex-col min-h-full bg-warm pb-28">
      {/* Hero Profile */}
      <div className="bg-gradient-to-b from-primary to-primary-dark px-4 pt-10 pb-20 text-white relative overflow-hidden">
        <div className="absolute -right-8 -top-8 w-40 h-40 bg-white/5 rounded-full" />
        <div className="absolute right-10 top-16 w-20 h-20 bg-white/5 rounded-full" />
        <p className="text-red-200 text-xs font-bold uppercase tracking-widest mb-4">Profilku</p>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center border-2 border-white/30 text-2xl">
            ☕
          </div>
          <div>
            <h1 className="text-xl font-extrabold">Guest Customer</h1>
            <p className="text-red-200 text-xs mt-0.5">guest@example.com</p>
            <div className="flex items-center gap-1 mt-1.5 bg-white/15 px-2.5 py-1 rounded-full w-fit">
              <Star className="w-3 h-3 text-yellow-300 fill-yellow-300" />
              <span className="text-xs font-bold text-white">Member Reguler</span>
            </div>
          </div>
        </div>
      </div>

      {/* Points Card — Overlapping */}
      <div className="px-4 -mt-10 mb-4">
        <div className="bg-white rounded-2xl p-4 shadow-lg border border-stone-100 flex items-center justify-between">
          <div>
            <p className="text-xs text-stone-400 font-semibold">Kenangan Points</p>
            <p className="text-2xl font-extrabold text-primary mt-0.5">{points.toLocaleString("id-ID")}</p>
            <p className="text-[11px] text-stone-400 mt-0.5">Kumpulkan lebih banyak, tukar hadiah!</p>
          </div>
          <div className="text-right">
            <div className="w-14 h-14 bg-primary-muted rounded-full flex items-center justify-center">
              <Star className="w-7 h-7 text-primary fill-primary/20" />
            </div>
          </div>
        </div>
      </div>

      {/* Menu Groups */}
      <div className="px-4 space-y-4">
        {menuGroups.map((group) => (
          <div key={group.title}>
            <p className="text-[10px] font-extrabold text-stone-400 uppercase tracking-widest mb-2 px-1">
              {group.title}
            </p>
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-100">
              {group.items.map((item, idx) => (
                <button
                  key={idx}
                  className={`w-full flex items-center p-4 hover:bg-stone-50 transition-colors text-left ${
                    idx < group.items.length - 1 ? "border-b border-stone-100" : ""
                  }`}
                >
                  <div className="w-9 h-9 rounded-xl bg-primary-muted flex items-center justify-center mr-3 shrink-0">
                    <item.icon className="w-4.5 h-4.5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-gray-800 text-sm">{item.label}</p>
                    <p className="text-[11px] text-stone-400 mt-0.5 truncate">{item.desc}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-stone-300 shrink-0" />
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Sign Out */}
        <button className="w-full bg-white border border-red-100 text-red-500 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-red-50 transition-colors shadow-sm text-sm">
          <LogOut className="w-4.5 h-4.5" />
          Keluar dari Akun
        </button>

        <p className="text-center text-[11px] text-stone-300 font-mono">
          KopiMVP v0.1.0 · Dibuat dengan ❤️
        </p>
      </div>
    </div>
  );
}
