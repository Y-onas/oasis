import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useInView } from "motion/react";
import { ArrowRight, Scissors, Baby, Headphones, Flower2, Moon, Stethoscope } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";

export function SpecialtyGroupsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  const specialties = [
    {
      icon: Scissors,
      title: t("spec_surgery_title"),
      description: t("spec_surgery_desc"),
      gradient: "from-[#1E2A78] to-[#318BB9]",
      link: "/ent/specialty-groups",
    },
    {
      icon: Baby,
      title: t("spec_pediatric_title"),
      description: t("spec_pediatric_desc"),
      gradient: "from-[#84BE53] to-[#106D97]",
      link: "/ent/specialty-groups",
    },
    {
      icon: Headphones,
      title: t("spec_audiology_title"),
      description: t("spec_audiology_desc"),
      gradient: "from-[#106D97] to-[#1E2A78]",
      link: "/ent/specialty-groups",
    },
    {
      icon: Flower2,
      title: t("spec_allergy_title"),
      description: t("spec_allergy_desc"),
      gradient: "from-[#4A5CB5] to-[#84BE53]",
      link: "/ent/specialty-groups",
    },
    {
      icon: Moon,
      title: t("spec_sleep_title"),
      description: t("spec_sleep_desc"),
      gradient: "from-[#318BB9] to-[#4A5CB5]",
      link: "/ent/specialty-groups",
    },
    {
      icon: Stethoscope,
      title: t("spec_head_neck_title"),
      description: t("spec_head_neck_desc"),
      gradient: "from-[#106D97] to-[#84BE53]",
      link: "/ent/specialty-groups",
    },
  ];

  return (
    <section id="section-specialties" className="py-24 bg-white">
      <div className="mx-auto max-w-[1400px] px-6" ref={ref}>
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-[#318BB9]">
            {t("specialties_label")}
          </span>
          <h2 className="mt-3 font-serif text-4xl font-bold text-gray-900 md:text-5xl">
            {t("specialties_title")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            {t("specialties_subtitle")}
          </p>
        </motion.div>

        <div className="mt-16 space-y-6">
          {specialties.map((specialty, i) => {
            const isEven = i % 2 === 0;
            return (
              <motion.div
                key={specialty.title}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-soft transition-all duration-500 hover:shadow-premium md:flex-row ${
                  isEven ? "" : "md:flex-row-reverse"
                }`}
                initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
              >
                {/* Gradient visual block */}
                <div
                  className={`flex h-48 items-center justify-center bg-gradient-to-br ${specialty.gradient} md:h-auto md:w-80 md:shrink-0`}
                >
                  <specialty.icon className="h-16 w-16 text-white/80" />
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col justify-center p-8 md:p-10">
                  <h3 className="font-serif text-2xl font-bold text-gray-900">
                    {specialty.title}
                  </h3>
                  <p className="mt-3 text-gray-600 leading-relaxed">
                    {specialty.description}
                  </p>
                  <Link
                    to={specialty.link}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#318BB9] transition-colors hover:text-[#106D97]"
                  >
                    {t("spec_learn_more")}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
