import { createFileRoute } from "@tanstack/react-router";
import conditionsImage from "@/assets/ol4.jpg";
import { conditions } from "@/data/ent";
import { AlphabetFilter } from "@/components/ent/AlphabetFilter";
import { BlueCard } from "@/components/ent/BlueCard";
import { useLanguage } from "@/hooks/use-language";

export const Route = createFileRoute("/ent/conditions")({
  head: () => ({ meta: [
    { title: "Conditions Treated — Oasis ENT Center" },
    { name: "description", content: "ENT conditions treated by Oasis ENT specialists." },
  ]}),
  component: ConditionsPage,
});

function ConditionsPage() {
  const { t } = useLanguage();
  
  return (
    <div>
      <h2 className="font-serif text-5xl font-bold text-dark-teal">{t("ent_conditions_title")}</h2>
      <figure className="mt-6 w-full max-w-xl">
        <img src={conditionsImage} alt="Oasis ENT Center medical care" className="w-full aspect-[4/3] object-cover rounded-lg shadow-soft" />
        <figcaption className="mt-2 text-xs text-muted-foreground">{t("ent_conditions_image_caption")}</figcaption>
      </figure>
      <p className="mt-6 max-w-3xl leading-relaxed text-foreground">
        {t("ent_conditions_subtitle")}
      </p>
      <div className="mt-8">
        <AlphabetFilter items={conditions} viewAllLabel={t("ent_conditions_view_all")} />
      </div>
      <div className="mt-16">
        <BlueCard title={t("ent_overview_procedures_card")} to="/ent/tests-procedures" />
      </div>
    </div>
  );
}
