import { useState, useMemo } from "react";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export function AlphabetFilter({ items, viewAllLabel }: { items: string[]; viewAllLabel: string }) {
  const [letter, setLetter] = useState<string | null>(null);
  const available = useMemo(() => new Set(items.map((i) => i[0].toUpperCase())), [items]);
  const filtered = letter ? items.filter((i) => i[0].toUpperCase() === letter) : items;

  return (
    <div className="grid gap-12 md:grid-cols-[280px_1fr]">
      <div className="md:sticky md:top-4 md:self-start">
        <h3 className="mb-2 font-bold">Narrow your search</h3>
        <div className="border-t border-border pt-6">
          <p className="mb-4 font-bold">By name A-Z</p>
          <div className="grid grid-cols-5 gap-2">
            {LETTERS.map((l) => {
              const has = available.has(l);
              return (
                <button
                  key={l}
                  disabled={!has}
                  onClick={() => setLetter(letter === l ? null : l)}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border text-sm font-medium ${
                    !has ? "cursor-not-allowed border-border text-muted-foreground" :
                    letter === l ? "border-brand-blue bg-brand-blue text-white" :
                    "border-brand-blue text-brand-blue hover:bg-brand-blue/10"
                  }`}
                >
                  {l}
                </button>
              );
            })}
            <button
              onClick={() => setLetter(null)}
              className="col-span-2 rounded-full bg-foreground px-3 py-2 text-xs font-medium text-background hover:bg-foreground/90"
            >
              {viewAllLabel}
            </button>
          </div>
        </div>
      </div>
      <div>
        <h3 className="mb-2 font-bold">{letter ? `Showing "${letter}"` : viewAllLabel}</h3>
        <ul className="divide-y divide-border border-t border-border">
          {filtered.map((item) => (
            <li key={item} className="py-5 text-lg">{item}</li>
          ))}
          {filtered.length === 0 && <li className="py-5 text-muted-foreground">No items.</li>}
        </ul>
      </div>
    </div>
  );
}
