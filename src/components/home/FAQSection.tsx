import { useRef } from "react";
import { motion, useInView } from "motion/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useLanguage } from "@/hooks/use-language";

export function FAQSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { t } = useLanguage();

  const faqs = [
    { question: t("faq_q1"), answer: t("faq_a1") },
    { question: t("faq_q2"), answer: t("faq_a2") },
    { question: t("faq_q3"), answer: t("faq_a3") },
    { question: t("faq_q4"), answer: t("faq_a4") },
    { question: t("faq_q5"), answer: t("faq_a5") },
    { question: t("faq_q6"), answer: t("faq_a6") },
    { question: t("faq_q7"), answer: t("faq_a7") },
  ];

  return (
    <section id="section-faq" className="py-24 gradient-calm">
      <div className="mx-auto max-w-[900px] px-6" ref={ref}>
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-[#318BB9]">
            {t("faq_label")}
          </span>
          <h2 className="mt-3 font-serif text-4xl font-bold text-gray-900 md:text-5xl">
            {t("faq_title")}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            {t("faq_subtitle")}
          </p>
        </motion.div>

        <motion.div
          className="mt-12"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="rounded-2xl border border-gray-100 bg-white px-6 shadow-soft transition-all data-[state=open]:shadow-premium data-[state=open]:border-[#318BB9]/20"
              >
                <AccordionTrigger className="py-5 text-left font-serif text-lg font-semibold text-gray-900 hover:text-[#318BB9] hover:no-underline transition-colors [&[data-state=open]]:text-[#318BB9]">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-gray-600 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
