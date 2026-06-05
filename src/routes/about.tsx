import { createFileRoute } from "@tanstack/react-router";
import { Award, Microscope, Heart, Clock, Smile, MapPin } from "lucide-react";
import { FeedbackButton } from "@/components/site/FeedbackButton";
import { useLanguage } from "@/hooks/use-language";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About Us — Oasis ENT Center" },
    { name: "description", content: "Learn about Oasis ENT Center, Ethiopia's premier ENT specialty center." }
  ]}),
  component: AboutPage,
});

function AboutPage() {
  const { t } = useLanguage();
  const googleMapsUrl = "https://maps.app.goo.gl/YfP28mj9JSJd5EPJA";
  
  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-medical via-white to-soft-aqua py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-dark-teal text-center">{t("about_title")}</h1>
          <p className="mt-6 text-lg text-foreground max-w-3xl mx-auto text-center leading-relaxed">
            {t("about_subtitle")}
          </p>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-dark-teal">{t("about_why_choose_title")}</h2>
          <p className="mt-2 text-xl text-primary-blue font-semibold">{t("about_why_choose_subtitle")}</p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <div className="card-medical">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-blue/10 mb-4">
              <Award className="h-7 w-7 text-primary-blue" />
            </div>
            <h3 className="font-bold text-lg text-dark-teal mb-3">{t("about_expertise_title")}</h3>
            <p className="text-sm text-foreground leading-relaxed">
              {t("about_expertise_desc")}
            </p>
          </div>

          <div className="card-medical">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-blue/10 mb-4">
              <Microscope className="h-7 w-7 text-primary-blue" />
            </div>
            <h3 className="font-bold text-lg text-dark-teal mb-3">{t("about_technology_title")}</h3>
            <p className="text-sm text-foreground leading-relaxed">
              {t("about_technology_desc")}
            </p>
          </div>

          <div className="card-medical">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-blue/10 mb-4">
              <Heart className="h-7 w-7 text-primary-blue" />
            </div>
            <h3 className="font-bold text-lg text-dark-teal mb-3">{t("about_personalized_title")}</h3>
            <p className="text-sm text-foreground leading-relaxed">
              {t("about_personalized_desc")}
            </p>
          </div>

          <div className="card-medical">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-blue/10 mb-4">
              <Microscope className="h-7 w-7 text-primary-blue" />
            </div>
            <h3 className="font-bold text-lg text-dark-teal mb-3">{t("about_research_title")}</h3>
            <p className="text-sm text-foreground leading-relaxed">
              {t("about_research_desc")}
            </p>
          </div>

          <div className="card-medical">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-blue/10 mb-4">
              <Clock className="h-7 w-7 text-primary-blue" />
            </div>
            <h3 className="font-bold text-lg text-dark-teal mb-3">{t("about_wait_times_title")}</h3>
            <p className="text-sm text-foreground leading-relaxed">
              {t("about_wait_times_desc")}
            </p>
          </div>

          <div className="card-medical">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-blue/10 mb-4">
              <Smile className="h-7 w-7 text-primary-blue" />
            </div>
            <h3 className="font-bold text-lg text-dark-teal mb-3">{t("about_compassion_title")}</h3>
            <p className="text-sm text-foreground leading-relaxed">
              {t("about_compassion_desc")}
            </p>
          </div>
        </div>
      </div>

      {/* Vision, Mission, Values */}
      <div className="bg-medical py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="bg-white rounded-xl p-8 shadow-soft">
              <h3 className="font-serif text-2xl font-bold text-primary-blue mb-4">{t("about_vision_title")}</h3>
              <p className="text-sm text-foreground leading-relaxed">
                {t("about_vision_text")}
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-soft">
              <h3 className="font-serif text-2xl font-bold text-dark-teal mb-4">{t("about_mission_title")}</h3>
              <p className="text-sm text-foreground leading-relaxed">
                {t("about_mission_text")}
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-soft">
              <h3 className="font-serif text-2xl font-bold text-healing-green mb-4">{t("about_values_title")}</h3>
              <p className="text-sm text-foreground leading-relaxed whitespace-pre-line">
                {t("about_values_list")}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="font-serif text-3xl font-bold text-dark-teal text-center mb-12">{t("about_specialties_title")}</h2>
          <div className="grid gap-8 md:grid-cols-2 max-w-3xl mx-auto">
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0071ce] via-[#005a9c] to-[#0071ce] p-12 shadow-lg text-center">
              <div className="relative z-10">
                <div className="text-7xl font-bold mb-3" style={{ color: '#ffffff' }}>{t("about_specialties_count")}</div>
                <div className="text-2xl font-semibold mb-2" style={{ color: '#ffffff' }}>{t("about_specialties_label")}</div>
                <div className="text-base" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>{t("about_specialties_sublabel")}</div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#7fb539] via-[#6fa043] to-[#7fb539] p-12 shadow-lg text-center">
              <div className="relative z-10">
                <div className="text-7xl font-bold mb-3" style={{ color: '#ffffff' }}>{t("about_doctors_count")}</div>
                <div className="text-2xl font-semibold mb-2" style={{ color: '#ffffff' }}>{t("about_doctors_label")}</div>
                <div className="text-base" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>{t("about_doctors_sublabel")}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Location CTA */}
      <div className="bg-gradient-to-br from-soft-aqua via-medical to-soft-aqua py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-md mb-6">
            <MapPin className="h-10 w-10 text-primary-blue" />
          </div>
          <h2 className="font-serif text-4xl font-bold text-dark-teal mb-4">{t("about_location_cta_title")}</h2>
          <p className="text-lg text-foreground mb-10 max-w-2xl mx-auto">
            {t("about_location_cta_text")}
          </p>
          <a 
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-healing-green to-[#6fa043] px-10 py-5 text-lg font-semibold text-white shadow-lg transition-all hover:shadow-xl hover:scale-105"
          >
            <MapPin className="h-6 w-6" />
            {t("about_get_directions")}
          </a>
        </div>
      </div>
      <FeedbackButton />
    </div>
  );
}
