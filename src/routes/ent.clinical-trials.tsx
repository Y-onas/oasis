import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/ent/clinical-trials")({
  head: () => ({ meta: [{ title: "Clinical Trials — Oasis ENT Center" }, { name: "description", content: "Clinical Trials at Oasis ENT Center." }]}),
  component: () => (
    <div>
      <h2 className="font-serif text-5xl font-bold">Clinical Trials</h2>
      <p className="mt-8 max-w-3xl text-lg leading-relaxed text-muted-foreground">
        Oasis ENT Center is committed to advancing care through clinical trials. Detailed listings are updated regularly — please contact us for the latest information.
      </p>
    </div>
  ),
});
