import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useInView } from "motion/react";
import { Ear, Eye, Droplets, ScanLine, Mic, Moon, ArrowRight } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";

export function TestsProceduresSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  const procedures = [
    {
      icon: Ear,
      title: t("proc_hearing_title"),
      description: t("proc_hearing_desc"),
      color: "from-[#318BB9]/10 to-[#106D97]/5",
      iconColor: "text-[#318BB9]",
    },
    {
      icon: Eye,
      title: t("proc_nasal_title"),
      description: t("proc_nasal_desc"),
      color: "from-[#84BE53]/10 to-[#6fa043]/5",
      iconColor: "text-[#84BE53]",
    },
    {
      icon: Droplets,
      title: t("proc_allergy_title"),
      description: t("proc_allergy_desc"),
      color: "from-[#1E2A78]/10 to-[#4A5CB5]/5",
      iconColor: "text-[#1E2A78]",
    },
    {
      icon: ScanLine,
      title: t("proc_sinus_title"),
      description: t("proc_sinus_desc"),
      color: "from-[#106D97]/10 to-[#318BB9]/5",
      iconColor: "text-[#106D97]",
    },
    {
      icon: Mic,
      title: t("proc_voice_title"),
      description: t("proc_voice_desc"),
      color: "from-[#4A5CB5]/10 to-[#1E2A78]/5",
      iconColor: "text-[#4A5CB5]",
    },
    {
      icon: Moon,
      title: t("proc_sleep_title"),
      description: t("proc_sleep_desc"),
      color: "from-[#318BB9]/10 to-[#84BE53]/5",
      iconColor: "text-[#318BB9]",
    },
  ];

  return (
    <section id="section-procedures" className="py-24 gradient-calm">
      <div className="mx-auto max-w-[1400px] px-6" ref={ref}>
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-[#318BB9]">
            {t("procedures_label")}
          </span>
          <h2 className="mt-3 font-serif text-4xl font-bold text-gray-900 md:text-5xl">
            {t("procedures_title")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            {t("procedures_subtitle")}
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {procedures.map((proc, i) => (
            <motion.div
              key={proc.title}
              className={`group relative overflow-hidden rounded-2xl border border-gray-100 bg-gradient-to-br ${proc.color} p-8 transition-all duration-500 hover:shadow-glow-hover hover:border-[#318BB9]/20`}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
            >
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-soft ${proc.iconColor}`}
              >
                <proc.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 font-serif text-xl font-bold text-gray-900">
                {proc.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {proc.description}
              </p>
              <Link
                to="/ent/tests-procedures"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#318BB9] transition-colors hover:text-[#106D97]"
              >
                {t("procedures_learn_more")}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>

              {/* Hover glow effect */}
              <div className="absolute -bottom-2 -right-2 h-24 w-24 rounded-full bg-[#318BB9]/5 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
