"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import axios from "axios";

const CartContext = createContext<any>(null);

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cartCount, setCartCount] = useState(0);
  const { data: session, status } = useSession();

  const refreshCart = async () => {
    if (status !== "authenticated") {
      setCartCount(0);
      return;
    }

    try {
      const res = await axios.get("/api/cart");
      const items = Array.isArray(res.data) ? res.data : [];
      const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(totalItems);
    } catch (error) {
      console.error("Failed to refresh cart:", error);
    }
  };

  useEffect(() => {
    if (status === "authenticated") {
      refreshCart();
    } else {
      setCartCount(0);
    }
  }, [status]);

  return (
    <CartContext.Provider value={{ cartCount, refreshCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
