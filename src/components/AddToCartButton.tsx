"use client";

import { useState } from "react";
import { useCart, type CartItem } from "@/lib/cart";

type Props = {
  item: Omit<CartItem, "qty">;
  className?: string;
  label?: string;
};

export default function AddToCartButton({
  item,
  className = "",
  label = "Add Sample",
}: Props) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      onClick={() => {
        add(item);
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1400);
      }}
      className={`bg-ink py-4 text-sm uppercase tracking-[0.2em] text-paper transition-colors hover:bg-ochre-deep ${className}`}
    >
      {added ? "Added ✦" : label}
    </button>
  );
}
