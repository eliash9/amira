"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

export interface Customizations {
  size: "Regular" | "Large";
  sugar: "No Sugar" | "Less" | "Normal";
  ice: "No Ice" | "Less" | "Normal";
}

export interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  description: string;
  category: "Coffee" | "Non-Coffee" | "Pastry";
}

export interface CartItem extends Product {
  cartItemId: string; // Unique ID for the item + customizations
  customizations: Customizations;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, customizations: Customizations) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product, customizations: Customizations) => {
    setCart((prev) => {
      const cartItemId = `${product.id}-${customizations.size}-${customizations.sugar}-${customizations.ice}`;
      const existingItem = prev.find((item) => item.cartItemId === cartItemId);

      if (existingItem) {
        return prev.map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...prev,
        {
          ...product,
          cartItemId,
          customizations,
          quantity: 1,
        },
      ];
    });
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const clearCart = () => setCart([]);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  
  const totalPrice = cart.reduce((acc, item) => {
    // Add 5000 if size is Large, for example, but let's keep it simple or implement size upcharge.
    let itemPrice = item.price;
    if (item.category !== "Pastry" && customizationsHasUpcharge(item.customizations)) {
      itemPrice += 5000;
    }
    return acc + itemPrice * item.quantity;
  }, 0);

  function customizationsHasUpcharge(cust: Customizations) {
    return cust.size === "Large";
  }

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, clearCart, totalItems, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
