import { createFileRoute, Link, useParams } from "@tanstack/react-router";
export const Route = createFileRoute("/$")({
  component: () => {
    const { _splat } = useParams({ strict: false }) as { _splat?: string };
    const title = (_splat ?? "page").split(/[-/]/).filter(Boolean).map(s => s[0]?.toUpperCase() + s.slice(1)).join(" ") || "Coming soon";
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-serif text-4xl font-bold">{title}</h1>
        <p className="mt-4 text-muted-foreground">This section of the Oasis ENT Center site is under construction.</p>
        <Link to="/ent/overview" className="mt-8 inline-block rounded-md bg-brand-blue px-5 py-2.5 text-white">Back to ENT Overview</Link>
      </div>
    );
  },
});
