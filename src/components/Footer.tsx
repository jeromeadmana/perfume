import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-line bg-bone-deep">
      <div className="mx-auto max-w-[1400px] px-6 py-16 md:px-10">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <p
              className="font-display text-3xl"
              style={{ fontVariationSettings: '"SOFT" 40, "opsz" 144' }}
            >
              SILLAGE
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
              A sampling house. We believe a fragrance should be lived with for
              a week before it is bought for life.
            </p>
          </div>

          <FooterCol
            title="Explore"
            links={[
              { label: "All Fragrances", href: "/fragrances" },
              { label: "Sample Sets", href: "/#sets" },
              { label: "The Method", href: "/#method" },
            ]}
          />
          <FooterCol
            title="House"
            links={[
              { label: "Our Story", href: "/#story" },
              { label: "The Perfumers", href: "/#story" },
              { label: "Journal", href: "/#story" },
            ]}
          />
          <FooterCol
            title="Care"
            links={[
              { label: "Shipping", href: "/#method" },
              { label: "Returns", href: "/#method" },
              { label: "Contact", href: "/#method" },
            ]}
          />
        </div>

        <div className="rule mt-14" />
        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-muted md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Sillage Atelier. A concept demonstration.</p>
          <p className="eyebrow">Composed in small batches</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <p className="eyebrow mb-4">{title}</p>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link href={l.href} className="link-reveal text-sm text-ink-soft">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
