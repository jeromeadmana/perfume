import Link from "next/link";
import type { Fragrance } from "@/lib/fragrances";
import AccordOrb from "./AccordOrb";

export default function FragranceCard({
  fragrance,
  index,
}: {
  fragrance: Fragrance;
  index: number;
}) {
  return (
    <Link
      href={`/fragrances/${fragrance.slug}`}
      className="group relative block border-t border-line pt-6"
    >
      <div className="flex items-start justify-between">
        <span className="index-num text-sm text-muted">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="eyebrow">{fragrance.family}</span>
      </div>

      <div className="my-8 grid place-items-center overflow-hidden">
        <AccordOrb
          accord={fragrance.accord}
          shadow={fragrance.accordShadow}
          size="clamp(8rem, 20vw, 12rem)"
          className="transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>

      <h3 className="font-display text-3xl leading-tight">{fragrance.name}</h3>
      <p className="mt-1 text-sm italic text-muted">{fragrance.concept}</p>

      <div className="mt-5 flex items-center justify-between">
        <span className="text-sm text-ink-soft">
          Sample · {fragrance.sampleMl}ml
        </span>
        <span className="font-display text-xl tabular-nums">
          ${fragrance.samplePrice}
        </span>
      </div>

      <span className="link-reveal mt-4 inline-block text-xs uppercase tracking-[0.2em] text-ink">
        Discover
      </span>
    </Link>
  );
}
