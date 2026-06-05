import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ComponentProps } from "react";

type Props = { title: string } & Pick<ComponentProps<typeof Link>, "to">;

export function BlueCard({ title, to }: Props) {
  return (
    <Link to={to} className="block rounded-md bg-[image:var(--gradient-hero)] p-10 text-white transition hover:brightness-110">
      <ArrowRight className="mb-6 h-6 w-6" />
      <span className="font-serif text-3xl font-bold">{title}</span>
    </Link>
  );
}
