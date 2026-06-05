import { createFileRoute } from "@tanstack/react-router";
import { specialtyGroups } from "@/data/ent";
import surgery from "@/assets/surgery-team.jpg";
export const Route = createFileRoute("/ent/specialty-groups")({
  head: () => ({ meta: [{ title: "Specialty Groups — Oasis ENT Center" }, { name: "description", content: "Multidisciplinary specialty groups at Oasis ENT Center." }]}),
  component: () => (
    <div>
      <h2 className="font-serif text-5xl font-bold">Specialty groups</h2>
      <img src={surgery} alt="Oasis ENT surgical team" width={1280} height={800} className="mt-8 w-full rounded-md" loading="lazy" />
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {specialtyGroups.map((g) => (
          <article key={g.slug} id={g.slug} className="rounded-md border border-border p-6">
            <h3 className="font-serif text-2xl font-bold">{g.name}</h3>
            <p className="mt-3 text-muted-foreground">{g.description}</p>
          </article>
        ))}
      </div>
    </div>
  ),
});
