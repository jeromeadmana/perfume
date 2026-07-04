import type { Fragrance } from "@/lib/fragrances";

const TIERS: { key: keyof Fragrance["notes"]; label: string }[] = [
  { key: "top", label: "Top" },
  { key: "heart", label: "Heart" },
  { key: "base", label: "Base" },
];

export default function NotesPyramid({ notes }: { notes: Fragrance["notes"] }) {
  return (
    <div className="space-y-8">
      {TIERS.map(({ key, label }) => (
        <div key={key} className="grid grid-cols-[5rem_1fr] items-start gap-6">
          <p className="eyebrow pt-1">{label}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {notes[key].map((note) => (
              <li key={note} className="font-display text-xl text-ink-soft">
                {note}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
