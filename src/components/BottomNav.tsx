"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Coffee, ShoppingBag, ClipboardList, User } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function BottomNav() {
  const pathname = usePathname();
  const { totalItems } = useCart();

  const navItems = [
    { label: "Menu", href: "/", icon: Coffee },
    { label: "Cart", href: "/checkout", icon: ShoppingBag, badge: totalItems },
    { label: "Orders", href: "/orders", icon: ClipboardList },
    { label: "Profile", href: "/profile", icon: User },
  ];

  // Do not show bottom nav on merchant dashboard
  if (pathname.startsWith("/merchant")) {
    return null;
  }

  return (
    <nav className="fixed bottom-0 w-full max-w-[480px] h-16 bg-white border-t border-gray-200 flex items-center justify-around z-50">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.label}
            href={item.href}
            className={`flex flex-col items-center justify-center w-full h-full space-y-1 relative ${
              isActive ? "text-burgundy" : "text-gray-500 hover:text-gray-900"
            }`}
          >
            <div className="relative">
              <Icon className="w-6 h-6" />
              {item.badge !== undefined && item.badge > 0 && (
                <span className="absolute -top-2 -right-2 bg-burgundy text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-4 text-center">
                  {item.badge}
                </span>
              )}
            </div>
            <span className="text-[10px] font-medium">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
