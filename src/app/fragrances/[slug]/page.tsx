import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fragrances, getFragrance } from "@/lib/fragrances";
import AccordOrb from "@/components/AccordOrb";
import NotesPyramid from "@/components/NotesPyramid";
import AddToCartButton from "@/components/AddToCartButton";

export function generateStaticParams() {
  return fragrances.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const f = getFragrance(slug);
  if (!f) return { title: "Not found — SILLAGE" };
  return {
    title: `${f.name} — SILLAGE`,
    description: f.description,
  };
}

export default async function FragranceDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const f = getFragrance(slug);
  if (!f) notFound();

  const others = fragrances.filter((x) => x.slug !== f.slug).slice(0, 3);

  return (
    <article>
      {/* Breadcrumb */}
      <div className="mx-auto max-w-[1400px] px-6 pt-10 md:px-10">
        <div className="flex items-center gap-3 text-xs text-muted">
          <Link href="/fragrances" className="link-reveal uppercase tracking-[0.2em]">
            The Collection
          </Link>
          <span>/</span>
          <span className="uppercase tracking-[0.2em]">{f.name}</span>
        </div>
      </div>

      {/* Hero split */}
      <div className="mx-auto grid max-w-[1400px] items-start gap-14 px-6 py-12 md:grid-cols-2 md:px-10 md:py-16">
        <div className="relative grid place-items-center md:sticky md:top-28">
          <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-bone-deep to-transparent blur-3xl" />
          <AccordOrb
            accord={f.accord}
            shadow={f.accordShadow}
            size="clamp(15rem, 34vw, 26rem)"
            drift
          />
        </div>

        <div>
          <p className="eyebrow">{f.family}</p>
          <h1 className="font-display mt-4 text-[clamp(2.8rem,6vw,4.5rem)] leading-[0.95] tracking-[-0.02em]">
            {f.name}
          </h1>
          <p className="mt-3 text-lg italic text-muted">{f.concept}</p>

          <p className="mt-8 max-w-md text-lg leading-relaxed text-ink-soft">
            {f.description}
          </p>

          {/* Meta grid */}
          <dl className="mt-10 grid grid-cols-2 gap-y-6 border-y border-line py-8 text-sm">
            <Meta term="Perfumer" desc={f.perfumer} />
            <Meta term="Released" desc={String(f.year)} />
            <Meta term="Character" desc={f.gender} />
            <Meta term="Concentration" desc="Extrait de Parfum" />
            <MeterRow label="Sillage" value={f.intensity} />
            <MeterRow label="Longevity" value={f.longevity} />
          </dl>

          {/* Buy box */}
          <div className="mt-10 flex flex-col gap-5 border border-line bg-paper/60 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="eyebrow">The Sample</p>
              <p className="mt-1 text-ink-soft">
                {f.sampleMl}ml vial · roughly 30 wears
              </p>
              <p className="mt-2 text-xs text-muted">
                Full bottle {f.bottleMl}ml · ${f.bottlePrice} — sample cost credited.
              </p>
            </div>
            <div className="flex items-center gap-5">
              <span className="font-display text-3xl tabular-nums">${f.samplePrice}</span>
              <AddToCartButton
                className="px-8"
                item={{
                  id: f.slug,
                  name: f.name,
                  detail: `${f.sampleMl}ml sample`,
                  price: f.samplePrice,
                  accord: f.accord,
                }}
              />
            </div>
          </div>

          {/* Notes */}
          <div className="mt-16">
            <p className="eyebrow mb-10">The Composition</p>
            <NotesPyramid notes={f.notes} />
          </div>
        </div>
      </div>

      {/* Related */}
      <section className="mx-auto max-w-[1400px] px-6 pt-16 md:px-10">
        <div className="flex items-end justify-between border-b border-line pb-6">
          <h2 className="font-display text-3xl md:text-4xl">Also from the house</h2>
          <Link href="/fragrances" className="link-reveal text-sm uppercase tracking-[0.2em]">
            All six
          </Link>
        </div>
        <div className="grid gap-x-12 gap-y-16 pt-14 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((o, i) => (
            <RelatedCard key={o.slug} f={o} index={i} />
          ))}
        </div>
      </section>
    </article>
  );
}

function Meta({ term, desc }: { term: string; desc: string }) {
  return (
    <div>
      <dt className="eyebrow">{term}</dt>
      <dd className="mt-1.5 text-ink-soft">{desc}</dd>
    </div>
  );
}

function MeterRow({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <dt className="eyebrow">{label}</dt>
      <dd className="mt-2 flex gap-1.5" aria-label={`${value} out of 5`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`h-1.5 w-6 rounded-full ${i < value ? "bg-ochre" : "bg-line"}`}
          />
        ))}
      </dd>
    </div>
  );
}

// Local mini-card to avoid importing the client index-num styling twice.
function RelatedCard({
  f,
  index,
}: {
  f: (typeof fragrances)[number];
  index: number;
}) {
  return (
    <Link
      href={`/fragrances/${f.slug}`}
      className="group block border-t border-line pt-6"
    >
      <div className="flex items-center justify-between">
        <span className="index-num text-sm text-muted">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="eyebrow">{f.family}</span>
      </div>
      <div className="my-8 grid place-items-center">
        <AccordOrb
          accord={f.accord}
          shadow={f.accordShadow}
          size="clamp(7rem, 16vw, 10rem)"
          className="transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <h3 className="font-display text-2xl">{f.name}</h3>
      <p className="mt-1 text-sm italic text-muted">{f.concept}</p>
    </Link>
  );
}
