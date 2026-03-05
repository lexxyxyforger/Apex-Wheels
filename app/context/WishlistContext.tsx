"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { Car, getCarBySlug } from "@/app/data/cars";

interface WishlistContextType {
  wishlist: string[]; // Array of car slugs
  addToWishlist: (slug: string) => void;
  removeFromWishlist: (slug: string) => void;
  toggleWishlist: (slug: string) => void;
  isInWishlist: (slug: string) => boolean;
  getWishlistCars: () => Car[];
  clearWishlist: () => void;
  wishlistCount: number;
}

const WishlistContext = createContext<WishlistContextType>({
  wishlist: [],
  addToWishlist: () => {},
  removeFromWishlist: () => {},
  toggleWishlist: () => {},
  isInWishlist: () => false,
  getWishlistCars: () => [],
  clearWishlist: () => {},
  wishlistCount: 0,
});

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlist, setWishlist] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];
    const saved = localStorage.getItem("apex-wishlist");
    return saved ? JSON.parse(saved) : [];
  });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem("apex-wishlist");
    if (saved) {
      setWishlist(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem("apex-wishlist", JSON.stringify(wishlist));
    }
  }, [wishlist, mounted]);

  const addToWishlist = (slug: string) => {
    setWishlist((prev) => {
      if (prev.includes(slug)) return prev;
      return [...prev, slug];
    });
  };

  const removeFromWishlist = (slug: string) => {
    setWishlist((prev) => prev.filter((s) => s !== slug));
  };

  const toggleWishlist = (slug: string) => {
    setWishlist((prev) => {
      if (prev.includes(slug)) {
        return prev.filter((s) => s !== slug);
      }
      return [...prev, slug];
    });
  };

  const isInWishlist = (slug: string) => {
    return wishlist.includes(slug);
  };

  const getWishlistCars = (): Car[] => {
    return wishlist
      .map((slug) => getCarBySlug(slug))
      .filter((car): car is Car => car !== undefined);
  };

  const clearWishlist = () => {
    setWishlist([]);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist,
        getWishlistCars,
        clearWishlist,
        wishlistCount: wishlist.length,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  return useContext(WishlistContext);
}
