import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail, ExternalLink } from "lucide-react";
import { FeedbackButton } from "@/components/site/FeedbackButton";
import { useLanguage } from "@/hooks/use-language";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — Oasis ENT Center" }, { name: "description", content: "Contact Oasis ENT Center in Addis Ababa, Ethiopia." }]}),
  component: ContactPage,
});

function ContactPage() {
  const { t } = useLanguage();
  const googleMapsUrl = "https://maps.app.goo.gl/YfP28mj9JSJd5EPJA";
  
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="font-serif text-5xl font-bold text-dark-teal">{t("contact_title")}</h1>
      <p className="mt-4 text-lg text-muted-foreground">{t("contact_subtitle")}</p>
      
      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {/* Contact Information Card */}
        <div className="card-medical">
          <h2 className="font-serif text-2xl font-bold text-dark-teal">{t("contact_info_title")}</h2>
          
          <div className="mt-6 space-y-6">
            {/* Location */}
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-medical">
                <MapPin className="h-6 w-6 text-primary-blue" />
              </div>
              <div>
                <h3 className="font-semibold text-dark-teal">{t("contact_location_title")}</h3>
                <p className="mt-1 text-sm leading-relaxed text-foreground whitespace-pre-line">
                  {t("contact_location_address")}
                </p>
              </div>
            </div>
            
            {/* Phone Numbers */}
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-medical">
                <Phone className="h-6 w-6 text-primary-blue" />
              </div>
              <div>
                <h3 className="font-semibold text-dark-teal">{t("contact_phone_title")}</h3>
                <div className="mt-1 space-y-1 text-sm text-foreground">
                  <p><a href="tel:+251940671111" className="hover:text-primary-blue transition-colors">+251 940 671 111</a></p>
                  <p><a href="tel:+251940681111" className="hover:text-primary-blue transition-colors">+251 940 681 111</a></p>
                  <p><a href="tel:+251940691111" className="hover:text-primary-blue transition-colors">+251 940 691 111</a></p>
                </div>
              </div>
            </div>
            
            {/* Email */}
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-medical">
                <Mail className="h-6 w-6 text-primary-blue" />
              </div>
              <div>
                <h3 className="font-semibold text-dark-teal">{t("contact_email_title")}</h3>
                <p className="mt-1 text-sm text-foreground">
                  <a href="mailto:info@oasisentcenter.com" className="hover:text-primary-blue transition-colors">
                    info@oasisentcenter.com
                  </a>
                </p>
              </div>
            </div>
          </div>
          
          {/* Google Maps Button */}
          <a 
            href={googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex items-center justify-center gap-2 rounded-lg bg-primary-blue px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-dark-teal hover:shadow-md"
          >
            <MapPin className="h-5 w-5" />
            {t("contact_maps_button")}
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
        
        {/* Office Hours Card */}
        <div className="card-medical">
          <h2 className="font-serif text-2xl font-bold text-dark-teal">{t("contact_office_hours_title")}</h2>
          
          <div className="mt-6 space-y-4">
            <div className="border-b border-soft-aqua pb-4">
              <div className="flex justify-between items-start">
                <span className="font-semibold text-foreground">{t("contact_monday_friday")}</span>
                <div className="text-right">
                  <div className="font-medium text-dark-teal">{t("contact_time_range")}</div>
                  <div className="text-xs text-muted-foreground mt-1">{t("contact_local_time")}</div>
                </div>
              </div>
            </div>
            <div className="border-b border-soft-aqua pb-4">
              <div className="flex justify-between items-start">
                <span className="font-semibold text-foreground">{t("contact_saturday")}</span>
                <div className="text-right">
                  <div className="font-medium text-dark-teal">{t("contact_time_range")}</div>
                  <div className="text-xs text-muted-foreground mt-1">{t("contact_local_time")}</div>
                </div>
              </div>
            </div>
            <div className="pb-2">
              <div className="flex justify-between">
                <span className="font-semibold text-foreground">{t("contact_sunday")}</span>
                <span className="font-medium text-muted-foreground">{t("contact_closed")}</span>
              </div>
            </div>
          </div>
          
          <div className="mt-8 rounded-lg bg-medical p-4">
            <p className="text-sm font-medium text-primary-blue">{t("contact_need_appointment")}</p>
            <p className="mt-2 text-sm text-foreground">
              {t("contact_appointment_text")}
            </p>
            <a 
              href="/request-appointment"
              className="mt-4 inline-block rounded-lg bg-healing-green px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#6fa043] hover:shadow-md"
            >
              {t("contact_request_appointment")}
            </a>
          </div>
        </div>
      </div>
      
      {/* Google Maps Embed */}
      <div className="mt-12">
        <h2 className="font-serif text-2xl font-bold text-dark-teal">{t("contact_find_us")}</h2>
        <div className="mt-6 overflow-hidden rounded-xl shadow-soft-lg">
          <iframe
            src="https://maps.google.com/maps?q=OASIS+ENT+SPECIALTY+CENTER,Addis+Ababa,Ethiopia&t=&z=17&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Oasis ENT Center Location - EPHA Building, Addis Ababa"
          ></iframe>
        </div>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          {t("contact_map_error")} <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-primary-blue hover:underline">{t("contact_maps_button")}</a>
        </p>
      </div>

      {/* Doctor Schedule */}
      <div className="mt-16">
        <h2 className="font-serif text-2xl font-bold text-dark-teal">Doctor Schedule</h2>
        <p className="mt-2 text-sm text-muted-foreground">Our doctors are available at different times throughout the week. Please check the schedule below.</p>
        
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Monday */}
          <div className="card-medical">
            <h3 className="font-bold text-lg text-primary-blue mb-4">Monday</h3>
            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase">Morning (9:00 AM - 12:00 PM)</p>
                <ul className="mt-1 space-y-1 text-sm">
                  <li>• Dr. Wale</li>
                  <li>• Dr. Assaye</li>
                  <li>• Dr. Alemayehu</li>
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase">Afternoon (2:00 PM - 5:00 PM)</p>
                <ul className="mt-1 space-y-1 text-sm">
                  <li>• Dr. Bisrat</li>
                  <li>• Dr. Addis</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Tuesday */}
          <div className="card-medical">
            <h3 className="font-bold text-lg text-primary-blue mb-4">Tuesday</h3>
            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase">Morning (9:00 AM - 12:00 PM)</p>
                <ul className="mt-1 space-y-1 text-sm">
                  <li>• Dr. Wale</li>
                  <li>• Dr. Samson</li>
                  <li>• Dr. Alemayehu</li>
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase">Afternoon (2:00 PM - 5:00 PM)</p>
                <ul className="mt-1 space-y-1 text-sm">
                  <li>• Dr. Bisrat</li>
                  <li>• Dr. Assaye</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Wednesday */}
          <div className="card-medical">
            <h3 className="font-bold text-lg text-primary-blue mb-4">Wednesday</h3>
            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase">Morning (9:00 AM - 12:00 PM)</p>
                <ul className="mt-1 space-y-1 text-sm">
                  <li>• Dr. Bisrat</li>
                  <li>• Dr. Wale</li>
                  <li>• Dr. Oliyad</li>
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase">Afternoon (2:00 PM - 5:00 PM)</p>
                <ul className="mt-1 space-y-1 text-sm">
                  <li>• Dr. Oliyad</li>
                  <li>• Dr. Addis</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Thursday */}
          <div className="card-medical">
            <h3 className="font-bold text-lg text-primary-blue mb-4">Thursday</h3>
            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase">Morning (9:00 AM - 12:00 PM)</p>
                <ul className="mt-1 space-y-1 text-sm">
                  <li>• Dr. Addis</li>
                  <li>• Dr. Wale</li>
                  <li>• Dr. Alemayehu</li>
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase">Afternoon (2:00 PM - 5:00 PM)</p>
                <ul className="mt-1 space-y-1 text-sm">
                  <li>• Dr. Samson</li>
                  <li>• Dr. Alemayehu</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Friday */}
          <div className="card-medical">
            <h3 className="font-bold text-lg text-primary-blue mb-4">Friday</h3>
            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase">Morning (9:00 AM - 12:00 PM)</p>
                <ul className="mt-1 space-y-1 text-sm">
                  <li>• Dr. Wale</li>
                  <li>• Dr. Assaye</li>
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase">Afternoon (2:00 PM - 5:00 PM)</p>
                <ul className="mt-1 space-y-1 text-sm">
                  <li>• Dr. Oliyad</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Saturday */}
          <div className="card-medical">
            <h3 className="font-bold text-lg text-primary-blue mb-4">Saturday</h3>
            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase">Morning (9:00 AM - 12:00 PM)</p>
                <ul className="mt-1 space-y-1 text-sm">
                  <li>• Dr. Bisrat</li>
                  <li>• Dr. Samson</li>
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase">Afternoon (2:00 PM - 5:00 PM)</p>
                <ul className="mt-1 space-y-1 text-sm">
                  <li>• Dr. Wale</li>
                  <li>• Dr. Oliyad</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 rounded-lg bg-medical p-4 text-center">
          <p className="text-sm text-foreground">
            <strong>Note:</strong> Schedules may change. Please call ahead to confirm doctor availability at <a href="tel:+251940671111" className="text-primary-blue hover:underline font-semibold">+251 940 671 111</a>
          </p>
        </div>
      </div>
      
      <FeedbackButton />
    </div>
  );
}
