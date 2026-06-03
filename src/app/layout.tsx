import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import BottomNav from "@/components/BottomNav";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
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
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-gray-100 flex justify-center">
        <div className="w-full max-w-[480px] bg-white min-h-screen shadow-2xl relative flex flex-col overflow-hidden">
          <CartProvider>
            <main className="flex-1 overflow-y-auto pb-20">
              {children}
            </main>
            <BottomNav />
          </CartProvider>
        </div>
      </body>
    </html>
  );
}
