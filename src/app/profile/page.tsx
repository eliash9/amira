"use client";

import { User, Settings, Heart, MapPin, Bell, LogOut, ChevronRight } from "lucide-react";

export default function ProfilePage() {
  const menuItems = [
    { icon: MapPin, label: "Saved Addresses", desc: "Manage your delivery locations" },
    { icon: Heart, label: "Favorites", desc: "Your favorite items" },
    { icon: Bell, label: "Notifications", desc: "Promos and order updates" },
    { icon: Settings, label: "Settings", desc: "App preferences and account" },
  ];

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <header className="bg-burgundy px-4 pt-12 pb-6 text-white rounded-b-3xl shadow-md relative z-10">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md border border-white/30">
            <User className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-black">Guest Customer</h1>
            <p className="text-burgundy-light font-medium text-sm mt-0.5">guest@example.com</p>
          </div>
        </div>
      </header>

      <div className="flex-1 p-4 pb-24 -mt-2">
        <div className="bg-white rounded-2xl p-2 shadow-sm border border-gray-100 mb-6">
          {menuItems.map((item, idx) => (
            <button 
              key={idx} 
              className="w-full flex items-center p-3 hover:bg-gray-50 rounded-xl transition-colors text-left"
            >
              <div className="w-10 h-10 rounded-full bg-burgundy/5 flex items-center justify-center mr-4">
                <item.icon className="w-5 h-5 text-burgundy" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">{item.label}</h3>
                <p className="text-xs text-gray-500">{item.desc}</p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-300" />
            </button>
          ))}
        </div>

        <button className="w-full bg-white border border-red-100 text-red-500 font-bold py-3.5 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 hover:bg-red-50">
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
        
        <p className="text-center text-xs text-gray-400 mt-6 font-mono">KopiMVP v0.1.0-alpha</p>
      </div>
    </div>
  );
}
