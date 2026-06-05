import { useRef, useState, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useInView, AnimatePresence } from "motion/react";
import { Star, CalendarCheck } from "lucide-react";
import { doctors } from "@/data/ent";
import { useLanguage } from "@/hooks/use-language";

export function DoctorsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [startIndex, setStartIndex] = useState(0);
  const { t } = useLanguage();
  
  // Auto-rotate every 10 seconds for better viewing
  useEffect(() => {
    const interval = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % doctors.length);
    }, 10000);
    return () => clearInterval(interval);
  }, []);
  
  // Get 4 doctors starting from startIndex (wrapping around)
  const displayedDoctors = Array.from({ length: 4 }, (_, i) => 
    doctors[(startIndex + i) % doctors.length]
  );

  return (
    <section id="section-doctors" className="py-24 gradient-calm">
      <div className="mx-auto max-w-[1400px] px-6" ref={ref}>
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-[#318BB9]">
            {t("doctors_label")}
          </span>
          <h2 className="mt-3 font-serif text-4xl font-bold text-gray-900 md:text-5xl">
            {t("doctors_title")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            {t("doctors_subtitle")}
          </p>
        </motion.div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="sync">
            {displayedDoctors.map((doctor, i) => (
              <motion.div
                key={`${doctor.id}-${startIndex}`}
                className="group relative overflow-hidden rounded-2xl bg-white shadow-soft transition-all duration-500 hover:shadow-glow-hover hover:-translate-y-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ 
                  duration: 0.8, 
                  delay: i * 0.15, 
                  ease: [0.4, 0, 0.2, 1]
                }}
              >
              {/* Photo */}
              <div className="img-zoom relative h-72 overflow-hidden">
                <img
                  src={doctor.photo}
                  alt={doctor.name}
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
                {/* Gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E2A78]/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </div>

              {/* Info */}
              <div className="p-6">
                <Link
                  to="/ent/doctors/$doctorId"
                  params={{ doctorId: doctor.id }}
                  className="font-serif text-xl font-bold text-gray-900 transition-colors hover:text-[#318BB9]"
                >
                  {doctor.name}
                </Link>
                <p className="mt-1 text-sm font-medium text-[#318BB9]">
                  {doctor.title}
                </p>
                <p className="mt-1 text-xs text-gray-400">{doctor.location}</p>

                {/* Rating */}
                <div className="mt-3 flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                    />
                  ))}
                  <span className="ml-1 text-xs text-gray-400">5.0</span>
                </div>

                {/* Areas of focus preview */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {doctor.areasOfFocus.slice(0, 3).map((area) => (
                    <span
                      key={area}
                      className="rounded-full bg-gray-50 px-2.5 py-1 text-xs text-gray-500"
                    >
                      {area}
                    </span>
                  ))}
                </div>

                <Link
                  to="/request-appointment"
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#318BB9] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#106D97]"
                >
                  <CalendarCheck className="h-4 w-4" />
                  {t("hero_cta")}
                </Link>
              </div>

              {/* Animated border on hover */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent transition-colors duration-500 group-hover:border-[#318BB9]/30" />
            </motion.div>
          ))}
          </AnimatePresence>
        </div>

        {/* View all doctors */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          <Link
            to="/ent/doctors"
            className="inline-flex items-center gap-2 rounded-xl border-2 border-[#318BB9] px-8 py-3.5 text-sm font-semibold text-[#318BB9] transition-all hover:bg-[#318BB9] hover:text-white"
          >
            {t("doctors_view_all")}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
