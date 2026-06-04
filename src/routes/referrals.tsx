import { createFileRoute } from "@tanstack/react-router";
import { locations } from "@/data/ent";
export const Route = createFileRoute("/referrals")({
  head: () => ({ meta: [{ title: "Referrals — Oasis ENT Center" }, { name: "description", content: "Refer a patient to Oasis ENT Center." }]}),
  component: () => (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-serif text-4xl font-bold">Refer a patient</h1>
      <p className="mt-4 text-muted-foreground">Healthcare professionals can reach our referral coordinators directly at our campus.</p>
      <div className="mt-10 space-y-8">
        {locations.map(l => (
          <div key={l.state}>
            <h2 className="font-bold">{l.state}</h2>
            <p className="mt-2">Oasis ENT Center<br/>{l.address}<br/>{l.city}, {l.zip}<br/>Phone: {l.phone}</p>
          </div>
        ))}
      </div>
    </div>
  ),
});
