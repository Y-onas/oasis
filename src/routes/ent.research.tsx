import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/ent/research")({
  head: () => ({ meta: [{ title: "Research — Oasis ENT Center" }, { name: "description", content: "Research at Oasis ENT Center." }]}),
  component: () => (
    <div>
      <h2 className="font-serif text-5xl font-bold">Research</h2>
      <p className="mt-8 max-w-3xl text-lg leading-relaxed text-muted-foreground">
        Oasis ENT Center is committed to advancing care through research. Detailed listings are updated regularly — please contact us for the latest information.
      </p>
    </div>
  ),
});
