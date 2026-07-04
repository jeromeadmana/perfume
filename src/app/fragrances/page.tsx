import type { Metadata } from "next";
import { fragrances } from "@/lib/fragrances";
import FragranceCard from "@/components/FragranceCard";

export const metadata: Metadata = {
  title: "The Collection — SILLAGE",
  description: "All six compositions from the house of Sillage, offered as samples.",
};

export default function FragrancesPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-6 md:px-10">
      <header className="pb-14 pt-16 md:pt-24">
        <p className="eyebrow">The Collection</p>
        <h1 className="font-display mt-4 text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.95] tracking-[-0.02em]">
          Six compositions,
          <br />
          <span className="text-ochre-deep italic">told in vials.</span>
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">
          Each is available first as a 2ml sample. Choose freely — the cost of
          any sample is credited toward its full bottle.
        </p>
      </header>

      <div className="grid gap-x-12 gap-y-16 pb-8 sm:grid-cols-2 lg:grid-cols-3">
        {fragrances.map((f, i) => (
          <FragranceCard key={f.slug} fragrance={f} index={i} />
        ))}
      </div>
    </div>
  );
}
