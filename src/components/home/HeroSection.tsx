import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Shield, Users, Cpu, Clock, Star, CalendarCheck } from "lucide-react";
import heroImg from "@/assets/hero-home.png";
import { useLanguage } from "@/hooks/use-language";

export function HeroSection() {
  const { t } = useLanguage();

  const trustItems = [
    { icon: Users, label: "10,000+", sub: t("hero_trust_patients") },
    { icon: Shield, label: t("hero_trust_licensed"), sub: t("hero_trust_specialists") },
    { icon: Cpu, label: t("hero_trust_modern"), sub: t("hero_trust_equipment") },
    { icon: Clock, label: "24/7", sub: t("hero_trust_support") },
  ];

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden">
      {/* Background image with zoom animation */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt=""
          className="hero-bg-animate h-full w-full object-cover"
          aria-hidden="true"
        />
      </div>

      {/* Dark gradient overlay */}
      <div className="hero-overlay absolute inset-0" />

      {/* Floating ambient shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-white/5 blur-3xl" />
        <div className="absolute bottom-20 -left-20 h-72 w-72 rounded-full bg-[#318BB9]/10 blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1400px] items-center px-6 py-32">
        <div className="grid w-full gap-12 lg:grid-cols-[1fr_auto]">
          {/* Left content */}
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white/90 backdrop-blur-sm">
                <Star className="h-3.5 w-3.5 text-[#84BE53]" />
                {t("hero_badge")}
              </span>
            </motion.div>

            <motion.h1
              className="mt-6 font-serif text-5xl font-bold leading-[1.1] text-white md:text-6xl lg:text-7xl"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
            >
              {t("hero_title_1")}{" "}
              <span className="text-[#84BE53]">{t("hero_title_2")}</span>
            </motion.h1>

            <motion.p
              className="mt-6 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              {t("hero_subtitle")}
            </motion.p>

            <motion.div
              className="mt-10 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45 }}
            >
              <Link
                to="/request-appointment"
                className="group inline-flex items-center gap-2 rounded-xl bg-[#84BE53] px-8 py-4 text-base font-semibold text-white transition-all hover:bg-[#6fa043] hover:shadow-lg animate-pulse-glow"
              >
                <CalendarCheck className="h-5 w-5" />
                {t("hero_cta")}
              </Link>
              <Link
                to="/ent/overview"
                className="inline-flex items-center gap-2 rounded-xl border-2 border-white/30 px-8 py-4 text-base font-semibold text-white transition-all hover:border-white hover:bg-white/10"
              >
                {t("hero_cta_secondary")}
              </Link>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {trustItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  className="glass rounded-xl px-4 py-3 text-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
                >
                  <item.icon className="mx-auto h-5 w-5 text-[#84BE53]" />
                  <p className="mt-1 text-lg font-bold text-white">
                    {item.label}
                  </p>
                  <p className="text-xs text-white/70">{item.sub}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right floating cards */}
          <div className="hidden lg:flex lg:flex-col lg:gap-5 lg:pt-12">
            <motion.div
              className="glass-white animate-float rounded-2xl p-5 shadow-premium"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#84BE53]/10">
                  <CalendarCheck className="h-5 w-5 text-[#84BE53]" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800">
                    {t("hero_card_quick")}
                  </p>
                  <p className="text-xs text-gray-500">
                    {t("hero_card_quick_sub")}
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="glass-white animate-float-delayed rounded-2xl p-5 shadow-premium"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#318BB9]/10">
                  <Star className="h-5 w-5 text-[#318BB9]" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800">
                    {t("hero_card_rating")}
                  </p>
                  <div className="mt-0.5 flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                      />
                    ))}
                    <span className="ml-1 text-xs text-gray-500">4.9/5</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="glass-white animate-float-slow rounded-2xl p-5 shadow-premium"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-50">
                  <Clock className="h-5 w-5 text-red-500" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800">
                    {t("hero_card_emergency")}
                  </p>
                  <p className="text-xs text-gray-500">
                    {t("hero_card_emergency_sub")}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
