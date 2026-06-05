import { Link } from "@tanstack/react-router";
import {
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  CalendarCheck,
  ArrowRight,
} from "lucide-react";
import { useLanguage } from "@/hooks/use-language";
import type { Translations } from "@/i18n/translations";

const departments: { labelKey: keyof Translations; href: string }[] = [
  { labelKey: "dept_general_ent", href: "/ent/overview" },
  { labelKey: "dept_pediatric_ent", href: "/ent/specialty-groups" },
  { labelKey: "dept_audiology", href: "/ent/specialty-groups" },
  { labelKey: "dept_sleep_medicine", href: "/ent/specialty-groups" },
  { labelKey: "dept_head_neck_surgery", href: "/ent/specialty-groups" },
  { labelKey: "dept_rhinology", href: "/ent/specialty-groups" },
];

const quickLinks: { labelKey: keyof Translations; href: string }[] = [
  { labelKey: "link_overview", href: "/ent/overview" },
  { labelKey: "link_our_doctors", href: "/ent/doctors" },
  { labelKey: "link_conditions", href: "/ent/conditions" },
  { labelKey: "link_tests_procedures", href: "/ent/tests-procedures" },
  { labelKey: "link_about", href: "/about" },
  { labelKey: "link_contact", href: "/contact" },
];

export function Footer() {
  const googleMapsUrl = "https://maps.app.goo.gl/YfP28mj9JSJd5EPJA";
  const { t } = useLanguage();

  return (
    <footer className="gradient-dark-footer text-white">
      {/* Top CTA band */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row">
          <p className="text-lg font-medium text-white/90">
            {t("footer_cta")}
          </p>
          <Link
            to="/request-appointment"
            className="inline-flex items-center gap-2 rounded-xl bg-[#84BE53] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#6fa043] hover:shadow-lg"
          >
            <CalendarCheck className="h-4 w-4" />
            {t("hero_cta")}
          </Link>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-6 pt-16 pb-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Contact Information */}
          <div>
            <h3 className="font-serif text-xl font-bold text-white">
              {t("footer_contact_us")}
            </h3>
            <div className="mt-6 space-y-4">
              <div className="flex gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-[#84BE53]" />
                <div className="text-sm leading-relaxed text-white/70">
                  EPHA Building, 2nd Floor
                  <br />
                  Opposite Kebena Gas Station
                  <br />
                  Addis Ababa, Ethiopia
                </div>
              </div>
              <div className="flex gap-3">
                <Phone className="h-5 w-5 shrink-0 text-[#84BE53]" />
                <div className="space-y-1 text-sm text-white/70">
                  <p>
                    <a
                      href="tel:+251940671111"
                      className="transition-colors hover:text-white"
                    >
                      +251 940 671 111
                    </a>
                  </p>
                  <p>
                    <a
                      href="tel:+251940681111"
                      className="transition-colors hover:text-white"
                    >
                      +251 940 681 111
                    </a>
                  </p>
                  <p>
                    <a
                      href="tel:+251940691111"
                      className="transition-colors hover:text-white"
                    >
                      +251 940 691 111
                    </a>
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <Mail className="h-5 w-5 shrink-0 text-[#84BE53]" />
                <a
                  href="mailto:info@oasisentcenter.com"
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  info@oasisentcenter.com
                </a>
              </div>
            </div>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 text-sm font-semibold text-white/90 transition-all hover:bg-white/10 hover:border-white/30"
            >
              <MapPin className="h-4 w-4" />
              {t("footer_open_maps")}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>

          {/* Departments */}
          <div>
            <h3 className="font-serif text-xl font-bold text-white">
              {t("footer_departments")}
            </h3>
            <ul className="mt-6 space-y-3">
              {departments.map((d) => (
                <li key={d.labelKey}>
                  <Link
                    to={d.href}
                    className="group flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
                  >
                    <ArrowRight className="h-3 w-3 text-[#84BE53] opacity-0 transition-all group-hover:opacity-100" />
                    {t(d.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-xl font-bold text-white">
              {t("footer_quick_links")}
            </h3>
            <ul className="mt-6 space-y-3">
              {quickLinks.map((l) => (
                <li key={l.labelKey}>
                  <Link
                    to={l.href}
                    className="group flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white"
                  >
                    <ArrowRight className="h-3 w-3 text-[#84BE53] opacity-0 transition-all group-hover:opacity-100" />
                    {t(l.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Office Hours & Newsletter */}
          <div>
            <h3 className="font-serif text-xl font-bold text-white">
              {t("footer_office_hours")}
            </h3>
            <div className="mt-6 space-y-3 text-sm text-white/70">
              <div className="flex justify-between">
                <span>{t("footer_monday_friday")}</span>
                <span className="font-medium text-white">8:00 AM – 5:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>{t("footer_saturday")}</span>
                <span className="font-medium text-white">8:00 AM – 5:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span>{t("footer_sunday")}</span>
                <span className="font-medium text-white">{t("footer_closed")}</span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-8">
              <h4 className="text-sm font-semibold text-white">
                {t("footer_stay_updated")}
              </h4>
              <p className="mt-2 text-xs text-white/50">
                {t("footer_newsletter_desc")}
              </p>
              <div className="mt-3 flex gap-2">
                <input
                  type="email"
                  placeholder={t("footer_email_placeholder")}
                  className="flex-1 rounded-lg border border-white/20 bg-white/5 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#84BE53] focus:outline-none transition-colors"
                />
                <button className="rounded-lg bg-[#84BE53] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#6fa043]">
                  {t("footer_subscribe")}
                </button>
              </div>
            </div>

            {/* Social icons */}
            <div className="mt-6 flex gap-3">
              {["facebook", "instagram", "twitter", "linkedin"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white/60 transition-all hover:bg-white/10 hover:text-white hover:border-white/30"
                  aria-label={s}
                >
                  <span className="text-xs font-bold uppercase">
                    {s[0]}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 border-t border-white/10 pt-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="text-sm text-white/50">
              © {new Date().getFullYear()} Oasis ENT Center. {t("footer_rights")}
            </p>
            <div className="flex flex-wrap gap-6 text-xs text-white/40">
              <Link
                to="/privacy"
                className="transition-colors hover:text-white"
              >
                {t("footer_privacy")}
              </Link>
              <Link
                to="/terms"
                className="transition-colors hover:text-white"
              >
                {t("footer_terms")}
              </Link>
              <Link
                to="/contact"
                className="transition-colors hover:text-white"
              >
                {t("footer_contact_us")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
