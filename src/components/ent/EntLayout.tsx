import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { Calendar, Users, ChevronDown } from "lucide-react";
import { useState } from "react";
import { FeedbackButton } from "@/components/site/FeedbackButton";
import { useLanguage } from "@/hooks/use-language";

export function EntLayout() {
  const { t } = useLanguage();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [moreOpen, setMoreOpen] = useState(false);
  
  const navSections = [
    { to: "/ent/overview", label: t("ent_nav_overview") },
    { to: "/ent/tests-procedures", label: t("ent_nav_tests_procedures") },
    { to: "/ent/conditions", label: t("ent_nav_conditions") },
    { to: "/ent/doctors", label: t("ent_nav_doctors") },
    { to: "/ent/specialty-groups", label: t("ent_nav_specialty_groups") },
  ];

  const moreSections = [
    { to: "/ent/clinical-trials", label: t("ent_more_clinical_trials") },
    { to: "/ent/research", label: t("ent_more_research") },
    { to: "/ent/patient-stories", label: t("ent_more_patient_stories") },
    { to: "/ent/costs-insurance", label: t("ent_more_costs_insurance") },
    { to: "/ent/news", label: t("ent_more_news") },
  ];
  
  return (
    <div>
      <section className="bg-gradient-to-br from-[#318BB9] to-[#106D97] text-white">
        <div className="mx-auto max-w-[1400px] px-6 pt-12 pb-8">
          <h1 className="mt-4 font-serif text-5xl font-bold leading-tight md:text-6xl">
            {t("ent_header_title")}
          </h1>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <Link to="/request-appointment" className="flex items-center gap-2 rounded-lg bg-[#84BE53] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#6fa043] hover:shadow-lg">
              <Calendar className="h-5 w-5" /> {t("ent_request_appointment")}
            </Link>
            <Link to="/referrals" className="flex items-center gap-2 rounded-lg border-2 border-white/40 px-6 py-3 text-sm font-semibold text-white transition-all hover:border-white hover:bg-white/10">
              <Users className="h-5 w-5" /> {t("ent_referrals")}
            </Link>
          </div>
        </div>
        <div className="border-t border-white/20">
          <div className="mx-auto flex max-w-[1400px] flex-wrap gap-3 px-6 py-6">
            {navSections.map((s) => {
              const active = pathname === s.to;
              return (
                <Link
                  key={s.to}
                  to={s.to}
                  className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${
                    active 
                      ? "bg-white text-[#106D97] shadow-md" 
                      : "border-2 border-white/40 text-white hover:border-white hover:bg-white/10"
                  }`}
                >
                  {s.label}
                </Link>
              );
            })}
            <div className="relative">
              <button
                onClick={() => setMoreOpen((v) => !v)}
                className={`flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-all ${
                  moreOpen 
                    ? "border-2 border-white text-white" 
                    : "border-2 border-white/40 text-white hover:border-white hover:bg-white/10"
                }`}
              >
                {t("ent_nav_more")} <ChevronDown className={`h-4 w-4 transition-transform ${moreOpen ? "rotate-180" : ""}`} />
              </button>
              {moreOpen && (
                <div className="absolute right-0 z-10 mt-2 w-72 overflow-hidden rounded-xl border border-border bg-white shadow-soft-lg">
                  {moreSections.map((m) => (
                    <Link 
                      key={m.to} 
                      to={m.to} 
                      onClick={() => setMoreOpen(false)} 
                      className="block border-b border-border px-6 py-4 text-sm font-medium text-primary-blue transition-colors last:border-b-0 hover:bg-medical"
                    >
                      {m.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      <main className="mx-auto max-w-[1400px] px-6 py-16">
        <Outlet />
      </main>
      <FeedbackButton />
    </div>
  );
}
