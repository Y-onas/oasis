import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/overview.jpg";
import surgery from "@/assets/surgery-team.jpg";
import { BlueCard } from "@/components/ent/BlueCard";
import { useLanguage } from "@/hooks/use-language";

export const Route = createFileRoute("/ent/overview")({
  head: () => ({ meta: [
    { title: "Overview — Oasis ENT Center" },
    { name: "description", content: "Comprehensive otolaryngology and head & neck surgical care at Oasis ENT Center." },
  ]}),
  component: Overview,
});

function Overview() {
  const { t } = useLanguage();
  
  return (
    <div>
      <h2 className="font-serif text-5xl font-bold text-dark-teal">{t("ent_overview_title")}</h2>
      <div className="mt-8 max-w-4xl">
        <img src={heroImg} alt="Oasis ENT Center medical team" width={1600} height={900} className="w-full rounded-xl shadow-soft-lg" />
      </div>
      <div className="mt-10 max-w-3xl space-y-6 text-lg leading-relaxed">
        <p>
          {t("ent_overview_p1")}
        </p>
        <p>
          {t("ent_overview_p2")}
        </p>
      </div>
      <h3 className="mt-16 font-serif text-3xl font-bold text-dark-teal">{t("ent_overview_facial_title")}</h3>
      <div className="mt-6 max-w-4xl">
        <img src={surgery} alt="Oasis ENT surgical team" width={1280} height={800} loading="lazy" className="w-full rounded-xl shadow-soft-lg" />
      </div>

      <div className="mt-16 grid gap-6 md:grid-cols-2">
        <BlueCard title={t("ent_overview_conditions_card")} to="/ent/conditions" />
        <BlueCard title={t("ent_overview_procedures_card")} to="/ent/tests-procedures" />
      </div>

      <div className="mt-16 border-t border-border pt-8 text-sm text-muted-foreground">Jan. 17, 2026</div>
    </div>
  );
}
