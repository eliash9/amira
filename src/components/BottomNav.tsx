"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UtensilsCrossed, ShoppingBag, ClipboardList, UserCircle2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function BottomNav() {
  const pathname = usePathname();
  const { totalItems } = useCart();

  const navItems = [
    { label: "Menu", href: "/", icon: UtensilsCrossed },
    { label: "Keranjang", href: "/checkout", icon: ShoppingBag, badge: totalItems },
    { label: "Pesanan", href: "/orders", icon: ClipboardList },
    { label: "Profil", href: "/profile", icon: UserCircle2 },
  ];

  if (pathname.startsWith("/merchant")) return null;

  return (
    <nav className="fixed bottom-0 w-full max-w-[480px] bg-white border-t border-stone-200 flex items-stretch z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.label}
            href={item.href}
            className={`flex flex-col items-center justify-center w-full pt-2 pb-3 space-y-1 relative transition-colors ${
              isActive ? "text-primary" : "text-stone-400 hover:text-stone-600"
            }`}
          >
            {/* Active indicator bar at top */}
            {isActive && (
              <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-primary rounded-full" />
            )}
            <div className="relative">
              <Icon className={`w-5 h-5 ${isActive ? "stroke-[2.5]" : "stroke-[1.8]"}`} />
              {item.badge !== undefined && item.badge > 0 && (
                <span className="absolute -top-2 -right-2.5 bg-primary text-white text-[9px] font-bold px-1 py-px rounded-full min-w-4 text-center leading-tight">
                  {item.badge}
                </span>
              )}
            </div>
            <span className={`text-[10px] font-semibold tracking-wide ${isActive ? "text-primary" : ""}`}>
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
