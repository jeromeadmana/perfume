import Link from "next/link";
import { fragrances, sampleSets, getFragrance } from "@/lib/fragrances";
import FragranceCard from "@/components/FragranceCard";
import AccordOrb from "@/components/AccordOrb";
import AddToCartButton from "@/components/AddToCartButton";

export default function Home() {
  const featured = fragrances.slice(0, 3);

  return (
    <div>
      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-6 pb-24 pt-16 md:grid-cols-[1.1fr_0.9fr] md:px-10 md:pb-32 md:pt-24">
          <div className="rise">
            <p className="eyebrow">Est. Nº 2019 · A Sampling House</p>
            <h1 className="font-display mt-6 text-[clamp(3rem,9vw,7rem)] leading-[0.92] tracking-[-0.02em]">
              Wear it
              <br />
              before you
              <br />
              <span className="text-ochre-deep italic">own</span> it.
            </h1>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-ink-soft">
              Six compositions, offered first as small vials. Live with a
              fragrance for a week — through mornings, weather and skin — then
              decide whether it earns a place on your shelf.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link
                href="/fragrances"
                className="bg-ink px-8 py-4 text-sm uppercase tracking-[0.2em] text-paper transition-colors hover:bg-ochre-deep"
              >
                Explore the House
              </Link>
              <Link href="#sets" className="link-reveal text-sm uppercase tracking-[0.2em]">
                Sample Sets
              </Link>
            </div>
          </div>

          <div className="relative grid place-items-center">
            <div className="absolute inset-0 -z-10 rounded-full bg-gradient-to-br from-bone-deep to-transparent blur-3xl" />
            <AccordOrb
              accord={["#b98a4e", "#5c3517"]}
              shadow="rgba(50,25,8,0.5)"
              size="clamp(16rem, 40vw, 30rem)"
              drift
            />
          </div>
        </div>
        <div className="mx-auto max-w-[1400px] px-6 md:px-10">
          <div className="rule" />
          <dl className="grid grid-cols-2 gap-y-6 py-6 text-sm md:grid-cols-4">
            <Stat term="The House" desc="Six compositions" />
            <Stat term="The Vial" desc="2ml · roughly 30 wears" />
            <Stat term="The Credit" desc="Sample cost, redeemed on a bottle" />
            <Stat term="Shipping" desc="Complimentary over $30" />
          </dl>
        </div>
      </section>

      {/* ── Philosophy ─────────────────────────────────────── */}
      <section id="method" className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-36">
        <div className="grid gap-12 md:grid-cols-[0.4fr_0.6fr]">
          <p className="eyebrow">The Method</p>
          <div>
            <p className="font-display text-[clamp(1.8rem,3.5vw,3rem)] leading-[1.15] tracking-[-0.01em]">
              A scent behaves differently on every person. It is shaped by heat,
              by mood, by the hour of the day. So we ask only that you{" "}
              <span className="text-ochre-deep italic">try it first</span> —
              quietly, and on your own terms.
            </p>
            <div className="mt-16 grid gap-10 sm:grid-cols-3">
              <Step n="01" title="Choose" body="Order a vial of anything that intrigues you, or a curated set of three." />
              <Step n="02" title="Live with it" body="Wear it across a week. Notice how it opens, settles and fades on your skin." />
              <Step n="03" title="Commit" body="Love it? The sample's cost is credited toward the full bottle." />
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured fragrances ────────────────────────────── */}
      <section className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="flex items-end justify-between border-b border-line pb-6">
          <div>
            <p className="eyebrow">The Collection</p>
            <h2 className="font-display mt-3 text-4xl md:text-5xl">Recently Composed</h2>
          </div>
          <Link href="/fragrances" className="link-reveal hidden text-sm uppercase tracking-[0.2em] md:inline-block">
            View all six
          </Link>
        </div>
        <div className="grid gap-x-12 gap-y-16 pt-14 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((f, i) => (
            <FragranceCard key={f.slug} fragrance={f} index={i} />
          ))}
        </div>
        <div className="mt-14 text-center md:hidden">
          <Link href="/fragrances" className="link-reveal text-sm uppercase tracking-[0.2em]">
            View all six
          </Link>
        </div>
      </section>

      {/* ── Sample sets ────────────────────────────────────── */}
      <section id="sets" className="mx-auto max-w-[1400px] px-6 py-24 md:px-10 md:py-36">
        <div className="text-center">
          <p className="eyebrow">Curated</p>
          <h2 className="font-display mt-3 text-4xl md:text-5xl">Sample Sets</h2>
          <p className="mx-auto mt-4 max-w-md text-ink-soft">
            Themed trios and the full library, boxed as small vials — a considered
            way in.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {sampleSets.map((set) => {
            const orbs = set.fragranceSlugs
              .map((s) => getFragrance(s))
              .filter((f): f is NonNullable<typeof f> => Boolean(f))
              .slice(0, 6);
            return (
              <div
                key={set.slug}
                className="flex flex-col border border-line bg-paper/60 p-8"
              >
                <div className="flex -space-x-3">
                  {orbs.map((f) => (
                    <AccordOrb
                      key={f.slug}
                      accord={f.accord}
                      shadow={f.accordShadow}
                      size="2.75rem"
                      className="ring-2 ring-paper"
                    />
                  ))}
                </div>
                <h3 className="font-display mt-6 text-3xl">{set.name}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-soft">
                  {set.description}
                </p>
                <div className="mt-8 flex items-center justify-between">
                  <span className="font-display text-2xl tabular-nums">${set.price}</span>
                  <AddToCartButton
                    className="px-6"
                    label="Add Set"
                    item={{
                      id: `set-${set.slug}`,
                      name: set.name,
                      detail: `${set.fragranceSlugs.length} × 2ml vials`,
                      price: set.price,
                      accord: orbs[0].accord,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Story band ─────────────────────────────────────── */}
      <section id="story" className="bg-ink text-bone">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-6 py-24 md:grid-cols-2 md:px-10 md:py-36">
          <div>
            <p className="eyebrow" style={{ color: "var(--ochre)" }}>
              The House
            </p>
            <p className="font-display mt-6 text-[clamp(1.8rem,3.2vw,2.8rem)] leading-[1.2]">
              We work with three independent perfumers and no marketing brief.
              Each composition is made in small batches, aged, and released only
              when it&apos;s ready — never to a calendar.
            </p>
            <p className="mt-8 max-w-md leading-relaxed text-bone/70">
              Sillage is a demonstration of a simple idea: that discovery should
              come before purchase, and that a fragrance is a decision worth
              taking slowly.
            </p>
          </div>
          <div className="grid place-items-center">
            <AccordOrb
              accord={["#d8cdb6", "#9a8a68"]}
              shadow="rgba(0,0,0,0.4)"
              size="clamp(12rem, 28vw, 22rem)"
              drift
            />
          </div>
        </div>
      </section>
    </div>
  );
}

function Stat({ term, desc }: { term: string; desc: string }) {
  return (
    <div>
      <dt className="eyebrow">{term}</dt>
      <dd className="mt-1.5 text-ink-soft">{desc}</dd>
    </div>
  );
}

function Step({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div className="border-t border-line pt-5">
      <span className="index-num text-2xl text-ochre-deep">{n}</span>
      <h4 className="font-display mt-3 text-2xl">{title}</h4>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{body}</p>
    </div>
  );
}
