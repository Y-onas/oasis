import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import overviewImg from "@/assets/overview-home.png";
import { useLanguage } from "@/hooks/use-language";

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export function OverviewSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  const stats = [
    { value: 10000, suffix: "+", label: t("overview_stat_patients") },
    { value: 15, suffix: "+", label: t("overview_stat_experience") },
    { value: 7, suffix: "", label: t("overview_stat_specialists") },
    { value: 98, suffix: "%", label: t("overview_stat_success") },
  ];

  return (
    <section id="section-overview" className="py-24 bg-white">
      <div className="mx-auto max-w-[1400px] px-6">
        <div
          ref={sectionRef}
          className="grid gap-16 items-center lg:grid-cols-2"
        >
          {/* Left - Mission content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-sm font-semibold uppercase tracking-widest text-[#84BE53]">
              {t("overview_label")}
            </span>
            <h2 className="mt-3 font-serif text-4xl font-bold leading-tight text-gray-900 md:text-5xl">
              {t("overview_title_1")}{" "}
              <span className="text-gradient">{t("overview_title_2")}</span> {t("overview_title_3")}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-gray-600">
              {t("overview_p1")}
            </p>
            <p className="mt-4 text-lg leading-relaxed text-gray-600">
              {t("overview_p2")}
            </p>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                >
                  <p className="text-3xl font-bold text-[#1E2A78]">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                    />
                  </p>
                  <p className="mt-1 text-sm text-gray-500">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Cinematic image */}
          <motion.div
            className="img-zoom overflow-hidden rounded-3xl shadow-premium"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img
              src={overviewImg}
              alt="Oasis ENT Center consultation room"
              className="h-full w-full object-cover"
              loading="lazy"
              width={800}
              height={600}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
