import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { doctors } from "@/data/ent";

export const Route = createFileRoute("/ent/doctors/")({
  component: DoctorsListPage,
});

function DoctorsListPage() {
  const [letter, setLetter] = useState<string | null>(null);
  
  const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  
  // Extract first name (skip "Dr." prefix and get the actual person's name)
  const getFirstName = (fullName: string) => {
    const parts = fullName.split(" ");
    // Skip "Dr." and return the next word (the person's actual first name)
    const nameIndex = parts[0].toLowerCase().includes("dr") ? 1 : 0;
    return parts[nameIndex] || parts[0];
  };
  
  const lettersAvailable = useMemo(() => 
    new Set(doctors.map((d) => getFirstName(d.name)[0].toUpperCase())),
    []
  );
  
  const filtered = useMemo(() => 
    doctors.filter((d) => {
      if (letter && getFirstName(d.name)[0].toUpperCase() !== letter) return false;
      return true;
    }),
    [letter]
  );
  
  return (
    <div>
      <h2 className="font-serif text-5xl font-bold text-dark-teal">Doctors</h2>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-foreground">
        Oasis ENT Center has experienced ENT specialists providing comprehensive care in Addis Ababa, Ethiopia. Our staff is skilled in dozens of specialties and works together to ensure quality care and successful recovery.
      </p>
      <p className="mt-4 text-lg font-medium text-primary-blue">Find our doctors:</p>

      <div className="mt-12 grid gap-12 md:grid-cols-[320px_1fr]">
        <aside className="card-medical h-fit">
          <h3 className="font-serif text-xl font-bold text-dark-teal">Filter by name</h3>
          <div className="mt-6 border-t border-soft-aqua pt-6">
            <p className="mb-4 font-semibold text-primary-blue">By first name</p>
            <div className="grid grid-cols-5 gap-2">
              {LETTERS.map((l) => {
                const has = lettersAvailable.has(l);
                return (
                  <button key={l} disabled={!has} onClick={() => setLetter(letter === l ? null : l)}
                    className={`flex h-9 w-9 items-center justify-center rounded-full border text-sm font-medium ${
                      !has ? "cursor-not-allowed border-border text-muted-foreground" :
                      letter === l ? "border-brand-blue bg-brand-blue text-white" :
                      "border-brand-blue text-brand-blue hover:bg-brand-blue/10"
                    }`}>{l}</button>
                );
              })}
            </div>
            <button 
              onClick={() => setLetter(null)} 
              className="mt-8 w-full rounded-lg bg-medical px-5 py-2.5 text-sm font-semibold text-primary-blue transition-colors hover:bg-soft-aqua"
            >
              Show all doctors
            </button>
          </div>
        </aside>
        <div>
          <p className="font-semibold text-dark-teal">Displaying {filtered.length} out of {doctors.length} doctors</p>
          <ul className="mt-6 space-y-6">
            {filtered.map((d) => (
              <li key={d.id} className="card-medical">
                <div className="flex gap-6">
                  <img src={d.photo} alt={d.name} className="h-32 w-32 shrink-0 rounded-xl object-cover shadow-soft" loading="lazy" />
                  <div>
                    <Link to="/ent/doctors/$doctorId" params={{ doctorId: d.id }} className="font-serif text-2xl font-bold text-primary-blue transition-colors hover:text-dark-teal">{d.name}</Link>
                    <p className="mt-2 font-medium text-foreground">{d.title}</p>
                    {d.secondaryTitle && <p className="text-muted-foreground">{d.secondaryTitle}</p>}
                    <p className="mt-2 flex items-center gap-1 text-sm text-muted-foreground">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary-blue"></span>
                      {d.location}
                    </p>
                  </div>
                </div>
                <div className="mt-6 border-t border-soft-aqua pt-5">
                  <p className="font-semibold text-dark-teal">Areas of focus:</p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground">{d.areasOfFocus.join(", ")}</p>
                </div>
              </li>
            ))}
            {filtered.length === 0 && <li className="card-medical text-center text-muted-foreground">No doctors match your filter.</li>}
          </ul>
        </div>
      </div>
    </div>
  );
}
