"use client";

import { useEffect } from "react";
import { useCart } from "@/lib/cart";

export default function CartDrawer() {
  const { isOpen, close, items, subtotal, setQty, remove, clear } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, close]);

  return (
    <>
      {/* Scrim */}
      <div
        onClick={close}
        className={`fixed inset-0 z-50 bg-ink/30 backdrop-blur-[2px] transition-opacity duration-500 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!isOpen}
      />

      {/* Panel */}
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col bg-paper shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-label="Shopping cart"
        aria-hidden={!isOpen}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <p className="eyebrow">Your Selection</p>
          <button onClick={close} className="link-reveal text-sm" aria-label="Close cart">
            Close
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="font-display text-2xl">Nothing chosen yet</p>
              <p className="mt-2 max-w-[16rem] text-sm text-muted">
                Add a sample or two and they&apos;ll gather here, waiting.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-line">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 py-5">
                  <div
                    className="orb mt-1 h-12 w-12 shrink-0"
                    style={
                      {
                        "--orb-color": item.accord[0],
                        "--orb-color-2": item.accord[1],
                      } as React.CSSProperties
                    }
                    aria-hidden
                  />
                  <div className="flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="font-display text-lg leading-tight">{item.name}</p>
                      <p className="text-sm tabular-nums">${item.price * item.qty}</p>
                    </div>
                    <p className="text-xs text-muted">{item.detail}</p>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-3 border border-line px-2 py-1">
                        <button
                          onClick={() => setQty(item.id, item.qty - 1)}
                          className="text-muted hover:text-ink"
                          aria-label="Decrease quantity"
                        >
                          –
                        </button>
                        <span className="w-5 text-center text-sm tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          onClick={() => setQty(item.id, item.qty + 1)}
                          className="text-muted hover:text-ink"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => remove(item.id)}
                        className="link-reveal text-xs text-muted"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-line px-6 py-6">
            <div className="flex items-baseline justify-between">
              <p className="eyebrow">Subtotal</p>
              <p className="font-display text-2xl tabular-nums">${subtotal}</p>
            </div>
            <p className="mt-1 text-xs text-muted">
              Shipping & taxes calculated at checkout.
            </p>
            <button
              className="mt-5 w-full bg-ink py-4 text-sm uppercase tracking-[0.2em] text-paper transition-colors hover:bg-ochre-deep"
              onClick={() => alert("This is a proof of concept — checkout is not yet wired up.")}
            >
              Proceed to Checkout
            </button>
            <button
              onClick={clear}
              className="link-reveal mx-auto mt-4 block text-xs text-muted"
            >
              Empty selection
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
