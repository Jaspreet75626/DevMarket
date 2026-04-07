// ─── useProducts Hook ──────────────────────────────────────────────────────────
// Centralizes all filtering, sorting, and search logic.
// Separating this from the component keeps UI code clean.

import { useState, useMemo, useCallback } from "react";
import { products } from "../data/products";

export function useProducts() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");

  // Derived state: apply all filters & sort in one pass
  const filtered = useMemo(() => {
    let result = [...products];

    // 1. Category filter
    if (category !== "all") {
      result = result.filter((p) => p.category === category);
    }

    // 2. Search filter (name, tagline, tags)
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    // 3. Sort
    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        result.sort((a, b) => b.since - a.since);
        break;
      default: // "featured" — badge items first
        result.sort((a, b) => (b.badge ? 1 : 0) - (a.badge ? 1 : 0));
    }

    return result;
  }, [search, category, sort]);

  return {
    products: filtered,
    totalCount: products.length,
    search, setSearch,
    category, setCategory,
    sort, setSort,
  };
}

// ─── useWishlist Hook ──────────────────────────────────────────────────────────
// Persists favourited products to localStorage so they survive page refreshes.

import { useState, useEffect } from "react";

export function useWishlist() {
  const [wishlist, setWishlist] = useState(() => {
    try {
      const stored = localStorage.getItem("devmarket_wishlist");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Keep localStorage in sync whenever wishlist changes
  useEffect(() => {
    localStorage.setItem("devmarket_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const toggle = useCallback((id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }, []);

  const isWishlisted = useCallback(
    (id) => wishlist.includes(id),
    [wishlist]
  );

  return { wishlist, toggle, isWishlisted, count: wishlist.length };
}

// ─── useModal Hook ─────────────────────────────────────────────────────────────
// Manages open/close state and the currently displayed product.

export function useModal() {
  const [selected, setSelected] = useState(null);

  const open = useCallback((product) => setSelected(product), []);
  const close = useCallback(() => setSelected(null), []);

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [close]);

  return { selected, open, close };
}
