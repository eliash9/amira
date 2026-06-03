import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import BottomNav from "@/components/BottomNav";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Kopi Kenangan MVP",
  description: "Simplified Kopi Kenangan MVP (Mobile-First PWA)",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#600000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${jakarta.variable} h-full`}
    >
      <body className="min-h-full bg-stone-100 flex justify-center">
        <div className="w-full max-w-[480px] bg-stone-50 min-h-screen shadow-2xl relative flex flex-col overflow-hidden">
          <CartProvider>
            <main className="flex-1 overflow-y-auto pb-16">
              {children}
            </main>
            <BottomNav />
          </CartProvider>
        </div>
      </body>
    </html>
  );
}
