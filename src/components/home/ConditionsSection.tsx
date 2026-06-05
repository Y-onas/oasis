import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useInView } from "motion/react";
import {
  Activity,
  Ear,
  Volume2,
  Flower2,
  Moon,
  HeartPulse,
  RotateCcw,
} from "lucide-react";
import { useLanguage } from "@/hooks/use-language";

export function ConditionsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  const conditions = [
    {
      icon: Activity,
      title: t("cond_sinusitis_title"),
      description: t("cond_sinusitis_desc"),
      gradient: "from-[#1E2A78] to-[#4A5CB5]",
    },
    {
      icon: Ear,
      title: t("cond_hearing_title"),
      description: t("cond_hearing_desc"),
      gradient: "from-[#106D97] to-[#318BB9]",
    },
    {
      icon: Volume2,
      title: t("cond_tinnitus_title"),
      description: t("cond_tinnitus_desc"),
      gradient: "from-[#318BB9] to-[#56A6D0]",
    },
    {
      icon: Flower2,
      title: t("cond_allergies_title"),
      description: t("cond_allergies_desc"),
      gradient: "from-[#84BE53] to-[#6fa043]",
    },
    {
      icon: Moon,
      title: t("cond_apnea_title"),
      description: t("cond_apnea_desc"),
      gradient: "from-[#4A5CB5] to-[#1E2A78]",
    },
    {
      icon: HeartPulse,
      title: t("cond_tonsillitis_title"),
      description: t("cond_tonsillitis_desc"),
      gradient: "from-[#106D97] to-[#1E2A78]",
    },
    {
      icon: RotateCcw,
      title: t("cond_vertigo_title"),
      description: t("cond_vertigo_desc"),
      gradient: "from-[#318BB9] to-[#106D97]",
    },
  ];

  return (
    <section id="section-conditions" className="py-24 bg-white">
      <div className="mx-auto max-w-[1400px] px-6" ref={ref}>
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-[#318BB9]">
            {t("conditions_label")}
          </span>
          <h2 className="mt-3 font-serif text-4xl font-bold text-gray-900 md:text-5xl">
            {t("conditions_title")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            {t("conditions_subtitle")}
          </p>
        </motion.div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {conditions.map((condition, i) => (
            <motion.div
              key={condition.title}
              className="group relative overflow-hidden rounded-2xl bg-white border border-gray-100 p-6 transition-all duration-500 hover:shadow-premium hover:-translate-y-1"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.06 }}
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${condition.gradient} text-white shadow-md`}
              >
                <condition.icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-serif text-lg font-bold text-gray-900">
                {condition.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">
                {condition.description}
              </p>

              {/* Bottom gradient bar on hover */}
              <div
                className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${condition.gradient} transform scale-x-0 transition-transform duration-500 group-hover:scale-x-100`}
              />
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <Link
            to="/ent/conditions"
            className="inline-flex items-center gap-2 rounded-xl bg-[#1E2A78] px-8 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#162060] hover:shadow-lg"
          >
            {t("conditions_view_all")}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
