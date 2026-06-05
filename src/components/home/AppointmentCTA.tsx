import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useInView } from "motion/react";
import { CalendarCheck, Phone, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";

export function AppointmentCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  return (
    <section className="py-24 gradient-premium relative overflow-hidden">
      {/* Ambient decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#84BE53]/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-6" ref={ref}>
        <div className="grid gap-12 items-center lg:grid-cols-2">
          {/* Left - Messaging */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-serif text-4xl font-bold text-white md:text-5xl leading-tight">
              {t("cta_title_1")}{" "}
              <span className="text-[#84BE53]">{t("cta_title_2")}</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-white/80">
              {t("cta_subtitle")}
            </p>

            <div className="mt-10 flex flex-wrap gap-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                  <Phone className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-white/60">{t("cta_call_us")}</p>
                  <a
                    href="tel:+251940671111"
                    className="text-lg font-semibold text-white hover:text-[#84BE53] transition-colors"
                  >
                    +251 940 671 111
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
                  <ShieldCheck className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-sm text-white/60">{t("cta_emergency")}</p>
                  <p className="text-lg font-semibold text-white">
                    {t("cta_available_247")}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Glass card */}
          <motion.div
            className="glass rounded-3xl p-8 md:p-10"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 className="font-serif text-2xl font-bold text-white">
              {t("cta_form_title")}
            </h3>
            <p className="mt-2 text-sm text-white/70">
              {t("cta_form_subtitle")}
            </p>

            <div className="mt-6 space-y-4">
              <input
                type="text"
                placeholder={t("cta_form_name")}
                className="w-full rounded-xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm text-white placeholder:text-white/50 focus:border-[#84BE53] focus:outline-none transition-colors"
              />
              <input
                type="tel"
                placeholder={t("cta_form_phone")}
                className="w-full rounded-xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm text-white placeholder:text-white/50 focus:border-[#84BE53] focus:outline-none transition-colors"
              />
              <select className="w-full rounded-xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm text-white/70 focus:border-[#84BE53] focus:outline-none transition-colors">
                <option value="">{t("cta_form_department")}</option>
                <option value="general">{t("cta_form_general")}</option>
                <option value="pediatric">{t("cta_form_pediatric")}</option>
                <option value="surgery">{t("cta_form_surgery")}</option>
                <option value="audiology">{t("cta_form_audiology")}</option>
                <option value="sleep">{t("cta_form_sleep")}</option>
              </select>
              <Link
                to="/request-appointment"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#84BE53] px-6 py-4 text-base font-semibold text-white transition-all hover:bg-[#6fa043] hover:shadow-lg"
              >
                <CalendarCheck className="h-5 w-5" />
                {t("cta_form_submit")}
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
