import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Star } from "lucide-react";
import { useLanguage } from "@/hooks/use-language";

const testimonials = [
  {
    name: "Almaz T.",
    condition: "Chronic Sinusitis",
    review:
      "The care I received at Oasis ENT was exceptional. After years of suffering, Dr. Addis performed endoscopic sinus surgery that changed my life. The staff was warm and supportive throughout.",
    rating: 5,
    avatar: "AT",
  },
  {
    name: "Dawit M.",
    condition: "Hearing Loss",
    review:
      "Dr. Samson is incredibly skilled. My hearing has improved dramatically after tympanoplasty surgery. The modern equipment and professional team gave me confidence from day one.",
    rating: 5,
    avatar: "DM",
  },
  {
    name: "Hanna G.",
    condition: "Pediatric Tonsillitis",
    review:
      "My daughter's recurrent tonsillitis was resolved after a procedure by Dr. Assaye. He was so gentle and patient with her. We're grateful for the pediatric team's expertise.",
    rating: 5,
    avatar: "HG",
  },
  {
    name: "Yohannes K.",
    condition: "Sleep Apnea",
    review:
      "I can finally sleep peacefully. Dr. Wale diagnosed my obstructive sleep apnea and the surgical treatment was life-changing. Highly recommend their sleep medicine team.",
    rating: 5,
    avatar: "YK",
  },
  {
    name: "Selamawit B.",
    condition: "Deviated Septum",
    review:
      "Breathing freely for the first time in years! The septoplasty procedure was smooth and recovery was faster than expected. Thank you Oasis ENT for the excellent care.",
    rating: 5,
    avatar: "SB",
  },
  {
    name: "Tewodros A.",
    condition: "Thyroid Surgery",
    review:
      "Dr. Bisrat performed my thyroidectomy with incredible precision. The entire experience, from consultation to recovery, was handled with the utmost professionalism.",
    rating: 5,
    avatar: "TA",
  },
];

const gradients = [
  "from-[#1E2A78] to-[#4A5CB5]",
  "from-[#106D97] to-[#318BB9]",
  "from-[#84BE53] to-[#6fa043]",
  "from-[#318BB9] to-[#1E2A78]",
  "from-[#4A5CB5] to-[#106D97]",
  "from-[#106D97] to-[#84BE53]",
];

export function TestimonialsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  return (
    <section className="py-24 gradient-calm overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6" ref={ref}>
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-[#318BB9]">
            {t("testimonials_label")}
          </span>
          <h2 className="mt-3 font-serif text-4xl font-bold text-gray-900 md:text-5xl">
            {t("testimonials_title")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            {t("testimonials_subtitle")}
          </p>
        </motion.div>
      </div>

      {/* Auto-scrolling testimonials */}
      <div className="mt-16 scrollbar-hide">
        <div className="animate-scroll-left flex w-max gap-6 px-6">
          {[...testimonials, ...testimonials].map((item, i) => (
            <div
              key={`${item.name}-${i}`}
              className="w-[380px] shrink-0 rounded-2xl bg-white border border-gray-100 p-7 shadow-soft transition-all duration-300 hover:shadow-premium hover:-translate-y-1"
            >
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${gradients[i % gradients.length]} text-sm font-bold text-white`}
                >
                  {item.avatar}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{item.name}</p>
                  <p className="text-xs text-[#318BB9]">{item.condition}</p>
                </div>
              </div>

              <div className="mt-3 flex gap-0.5">
                {Array.from({ length: item.rating }).map((_, s) => (
                  <Star
                    key={s}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-gray-600">
                &ldquo;{item.review}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
