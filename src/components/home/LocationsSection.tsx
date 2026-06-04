import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import locationImg from "@/assets/location-home.png";
import buildingImg from "@/assets/oasis build version 2.jpg";
import { useLanguage } from "@/hooks/use-language";

export function LocationsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const googleMapsUrl = "https://maps.app.goo.gl/YfP28mj9JSJd5EPJA";
  const { t } = useLanguage();

  return (
    <section id="section-locations" className="py-24 bg-white">
      <div className="mx-auto max-w-[1400px] px-6" ref={ref}>
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-[#318BB9]">
            {t("locations_label")}
          </span>
          <h2 className="mt-3 font-serif text-4xl font-bold text-gray-900 md:text-5xl">
            {t("locations_title")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            {t("locations_subtitle")}
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {/* Main location card */}
          <motion.div
            className="group img-zoom relative overflow-hidden rounded-3xl shadow-premium"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <img
              src={buildingImg}
              alt="Oasis ENT Center building"
              className="h-[600px] w-full object-cover object-center"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1E2A78]/80 via-[#1E2A78]/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <h3 className="font-serif text-2xl font-bold text-white">
                Oasis ENT Center
              </h3>
              <p className="mt-1 text-white/80">{t("locations_main_branch")}</p>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white/20 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/30"
              >
                <MapPin className="h-4 w-4" />
                {t("locations_get_directions")}
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </motion.div>

          {/* Info cards */}
          <motion.div
            className="flex flex-col gap-6"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            {/* Address card */}
            <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-soft transition-all hover:shadow-premium">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#318BB9]/10">
                  <MapPin className="h-6 w-6 text-[#318BB9]" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-gray-900">
                    {t("locations_address")}
                  </h4>
                  <p className="mt-2 text-gray-600 leading-relaxed">
                    EPHA Building, 2nd Floor
                    <br />
                    Opposite Kebena Gas Station
                    <br />
                    Addis Ababa, Ethiopia
                  </p>
                </div>
              </div>
            </div>

            {/* Phone card */}
            <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-soft transition-all hover:shadow-premium">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#84BE53]/10">
                  <Phone className="h-6 w-6 text-[#84BE53]" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-gray-900">
                    {t("locations_contact")}
                  </h4>
                  <div className="mt-2 space-y-1">
                    <a href="tel:+251940671111" className="block text-gray-600 hover:text-[#318BB9] transition-colors">
                      +251 940 671 111
                    </a>
                    <a href="tel:+251940681111" className="block text-gray-600 hover:text-[#318BB9] transition-colors">
                      +251 940 681 111
                    </a>
                    <a href="tel:+251940691111" className="block text-gray-600 hover:text-[#318BB9] transition-colors">
                      +251 940 691 111
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Hours card */}
            <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-soft transition-all hover:shadow-premium">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1E2A78]/10">
                  <Clock className="h-6 w-6 text-[#1E2A78]" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-gray-900">
                    {t("locations_office_hours")}
                  </h4>
                  <div className="mt-2 space-y-1 text-gray-600">
                    <div className="flex justify-between gap-8">
                      <span>{t("locations_mon_sat")}</span>
                      <span className="font-medium text-gray-900">
                        8:00 AM – 5:00 PM
                      </span>
                    </div>
                    <div className="flex justify-between gap-8">
                      <span>{t("locations_sunday")}</span>
                      <span className="font-medium text-gray-900">{t("locations_closed")}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
