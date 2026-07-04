"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";

export default function Header() {
  const { count, open } = useCart();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-500 ${
        scrolled ? "bg-bone/85 backdrop-blur-md border-b border-line" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 md:px-10">
        <nav className="hidden w-1/3 items-center gap-8 md:flex">
          <Link href="/fragrances" className="eyebrow link-reveal">
            Fragrances
          </Link>
          <Link href="/#sets" className="eyebrow link-reveal">
            Sample Sets
          </Link>
          <Link href="/#method" className="eyebrow link-reveal">
            The Method
          </Link>
        </nav>

        <Link
          href="/"
          className="font-display text-2xl leading-none tracking-tight md:w-1/3 md:text-center"
          style={{ fontVariationSettings: '"SOFT" 40, "opsz" 144' }}
        >
          SILLAGE
        </Link>

        <div className="flex w-1/3 items-center justify-end gap-6">
          <button
            onClick={open}
            className="eyebrow link-reveal flex items-center gap-2"
            aria-label={`Open cart, ${count} items`}
          >
            <span>Cart</span>
            <span className="grid h-6 min-w-6 place-items-center rounded-full border border-ink px-1 text-[0.7rem] leading-none">
              {count}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
