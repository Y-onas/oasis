import { createFileRoute } from "@tanstack/react-router";
import newsImage from "@/assets/news Post - Oasis.png";
import campaignImage from "@/assets/news campain.jpg";

export const Route = createFileRoute("/ent/news")({
  head: () => ({ meta: [{ title: "News — Oasis ENT Center" }, { name: "description", content: "Latest news and updates from Oasis ENT Center." }]}),
  component: NewsPage,
});

function NewsPage() {
  return (
    <div>
      <h2 className="font-serif text-5xl font-bold text-dark-teal">News from Oasis ENT</h2>
      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
        Stay updated with the latest news, announcements, and developments at Oasis ENT Center.
      </p>

      {/* News Article 1 - Expanded Services */}
      <article className="mt-12 max-w-4xl">
        <div className="card-medical">
          <div className="mb-4 flex items-center gap-3 text-sm text-muted-foreground">
            <time dateTime="2025-05-09">09 May 2025</time>
            <span className="inline-block h-1 w-1 rounded-full bg-primary-blue"></span>
            <span>Announcement</span>
          </div>
          
          <h3 className="font-serif text-3xl font-bold text-dark-teal">
            Exciting Announcement: Expanded Services at Oasis ENT Center!
          </h3>
          
          <div className="mt-6">
            <img 
              src={newsImage} 
              alt="Oasis ENT Center Expanded Services" 
              className="w-full rounded-xl shadow-soft-lg" 
              loading="lazy"
            />
          </div>
          
          <div className="mt-8 space-y-4 text-lg leading-relaxed text-foreground">
            <p>
              At Oasis ENT Center, we are excited to announce the expansion of our services. We now offer a variety of options, including surgeries and specialized treatments. Thank you for choosing us for your ENT needs!
            </p>
            
            <div className="mt-8 rounded-lg bg-medical p-6">
              <h4 className="font-semibold text-primary-blue">Ready to schedule an appointment?</h4>
              <p className="mt-2 text-base text-foreground">
                Contact us today to learn more about our expanded services and how we can help with your ENT health needs.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a 
                  href="/request-appointment"
                  className="inline-block rounded-lg bg-healing-green px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#6fa043] hover:shadow-md"
                >
                  Request Appointment
                </a>
                <a 
                  href="/contact"
                  className="inline-block rounded-lg border-2 border-primary-blue px-5 py-2.5 text-sm font-semibold text-primary-blue transition-all hover:bg-medical"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* News Article 2 - Free Service Campaign */}
      <article className="mt-12 max-w-4xl">
        <div className="card-medical">
          <div className="mb-4 flex items-center gap-3 text-sm text-muted-foreground">
            <time dateTime="2024-12-31">31 Dec 2024</time>
            <span className="inline-block h-1 w-1 rounded-full bg-primary-blue"></span>
            <span>Community Event</span>
          </div>
          
          <h3 className="font-serif text-3xl font-bold text-dark-teal">
            Second Free Service Campaign Day!
          </h3>
          
          <div className="mt-6">
            <img 
              src={campaignImage} 
              alt="Oasis ENT Center Free Service Campaign" 
              className="w-full rounded-xl shadow-soft-lg" 
              loading="lazy"
            />
          </div>
          
          <div className="mt-8 space-y-4 text-lg leading-relaxed text-foreground">
            <p>
              We're thrilled to have successfully completed our second Free Service Campaign day! The turnout and positive feedback have been incredible, and we're grateful to have been able to provide valuable care to so many. Thank you to everyone who participated—here's to more successful events ahead!
            </p>
          </div>
        </div>
      </article>

      {/* More News Section */}
      <div className="mt-16">
        <h3 className="font-serif text-2xl font-bold text-dark-teal">Stay Connected</h3>
        <p className="mt-4 text-muted-foreground">
          Follow us for more updates and news about Oasis ENT Center. We are committed to keeping you informed about our services, medical advances, and community involvement.
        </p>
      </div>
    </div>
  );
}
