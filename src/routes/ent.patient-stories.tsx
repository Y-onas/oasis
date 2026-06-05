import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/ent/patient-stories")({
  head: () => ({ meta: [{ title: "Patient Stories — Oasis ENT Center" }, { name: "description", content: "Patient Stories at Oasis ENT Center." }]}),
  component: () => (
    <div>
      <h2 className="font-serif text-5xl font-bold">Patient Stories</h2>
      <p className="mt-8 max-w-3xl text-lg leading-relaxed text-muted-foreground">
        Oasis ENT Center is committed to advancing care through patient stories. Detailed listings are updated regularly — please contact us for the latest information.
      </p>
    </div>
  ),
});
