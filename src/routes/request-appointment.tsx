import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/request-appointment")({
  head: () => ({ meta: [{ title: "Request an Appointment — Oasis ENT Center" }, { name: "description", content: "Request an appointment with an Oasis ENT specialist." }]}),
  component: () => {
    const [sent, setSent] = useState(false);
    return (
      <div className="mx-auto max-w-2xl px-6 py-16">
        <h1 className="font-serif text-4xl font-bold">Request an appointment</h1>
        <p className="mt-3 text-muted-foreground">We'll respond within one business day.</p>
        {sent ? (
          <div className="mt-10 rounded-md border border-border bg-brand-light/50 p-6">Thank you — your request has been received.</div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); toast.success("Appointment request sent"); }} className="mt-10 space-y-5">
            <div><Label>Full name</Label><Input required className="mt-2" /></div>
            <div><Label>Email</Label><Input type="email" required className="mt-2" /></div>
            <div><Label>Phone</Label><Input type="tel" required className="mt-2" /></div>
            <div><Label>Reason for visit</Label><Textarea required className="mt-2" rows={4} /></div>
            <button className="rounded-full bg-brand-blue px-6 py-3 text-sm font-medium text-white">Submit request</button>
          </form>
        )}
      </div>
    );
  },
});
