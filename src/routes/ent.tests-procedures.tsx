import { createFileRoute, Link } from "@tanstack/react-router";
import proc from "@/assets/ent-procedure.jpg";
import { procedures } from "@/data/ent";
import { AlphabetFilter } from "@/components/ent/AlphabetFilter";
import { BlueCard } from "@/components/ent/BlueCard";
import { Printer } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";

export const Route = createFileRoute("/ent/tests-procedures")({
  head: () => ({ meta: [{ title: "Tests & Procedures — Oasis ENT Center" }, { name: "description", content: "ENT tests and procedures performed at Oasis ENT Center." }]}),
  component: TestsProceduresPage,
});

function TestsProceduresPage() {
  const { t } = useLanguage();
  
  return (
    <div>
      <Link to="/request-appointment" className="inline-block rounded-full bg-brand-blue px-6 py-3 text-sm font-medium text-white">{t("contact_request_appointment")}</Link>
      <h2 className="mt-10 font-serif text-5xl font-bold">{t("ent_procedures_title")}</h2>
      <img src={proc} alt="Oasis ENT procedure" width={1280} height={800} className="mt-8 w-full rounded-md" />
      <p className="mt-8 max-w-3xl text-lg leading-relaxed">
        {t("ent_procedures_subtitle")}
      </p>
      <div className="mt-12">
        <AlphabetFilter items={procedures} viewAllLabel={t("ent_procedures_view_all")} />
      </div>
      <div className="mt-16">
        <BlueCard title={t("ent_overview_conditions_card")} to="/ent/conditions" />
      </div>
      <div className="mt-10 border-t border-border pt-6 text-sm text-muted-foreground">Jan. 17, 2026</div>
      <button onClick={() => window.print()} className="mt-4 inline-flex items-center gap-2 rounded-full bg-muted px-5 py-2 text-sm font-medium text-brand-blue">
        <Printer className="h-4 w-4" /> {t("ent_procedures_print")}
      </button>
    </div>
  );
}
