import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Calendar, Search, Play, Award, BookOpen, GraduationCap, Users } from "lucide-react";
import { doctors, specialtyGroups } from "@/data/ent";

export const Route = createFileRoute("/ent/doctors/$doctorId")({
  loader: async ({ params }) => {
    const doctor = doctors.find((d) => d.id === params.doctorId);
    if (!doctor) throw notFound();
    return { doctor };
  },
  pendingComponent: () => (
    <div className="flex min-h-[400px] items-center justify-center">
      <p className="text-muted-foreground">Loading doctor information...</p>
    </div>
  ),
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [] };
    return {
      meta: [
        { title: `${loaderData.doctor.name} — Oasis ENT Center` },
        { name: "description", content: loaderData.doctor.bio.slice(0, 160) },
      ]
    };
  },
  component: DoctorPage,
  notFoundComponent: () => (
    <div className="text-center">
      <p className="text-lg text-muted-foreground">Doctor not found.</p>
      <Link to="/ent/doctors" className="mt-4 inline-block text-brand-blue hover:underline">Back to doctors list</Link>
    </div>
  ),
});

function DoctorPage() {
  const { doctor } = Route.useLoaderData();
  const groups = specialtyGroups.filter((g) => doctor.specialtyGroups.includes(g.slug));
  return (
    <div>
      <Link to="/ent/doctors" className="flex items-center gap-2 text-brand-blue hover:underline"><Search className="h-4 w-4" /> Search for a doctor</Link>
      <h2 className="mt-8 font-serif text-5xl font-bold">{doctor.name}</h2>
      <p className="mt-2 font-bold">{doctor.title}</p>
      <Link to="/request-appointment" className="mt-6 flex items-center gap-2 text-brand-blue hover:underline border-b border-border pb-6"><Calendar className="h-5 w-5" /> Request an Appointment</Link>

      <button className="mt-8 rounded-full bg-foreground px-6 py-2 text-sm font-medium text-background">Overview</button>

      <div className="mt-10 flex gap-8">
        <div className="flex-1 max-w-2xl space-y-4">
          <div>
            <h3 className="font-bold">Departments</h3>
            {doctor.departments && doctor.departments.length > 0 ? (
              <ul className="mt-1 space-y-0.5">
                {doctor.departments.map((dept, i) => (
                  <li key={i} className="text-foreground text-sm">{dept}</li>
                ))}
              </ul>
            ) : (
              <Link to="/ent/overview" className="block mt-1 text-brand-blue hover:underline text-sm">Otolaryngology (ENT)/Head and Neck Surgery</Link>
            )}
          </div>
          
          <div>
            <h3 className="font-bold">Specialty Groups</h3>
            <ul className="mt-1 space-y-0.5">
              {groups.map((g) => (
                <li key={g.slug}><Link to="/ent/specialty-groups" hash={g.slug} className="text-brand-blue hover:underline text-sm">{g.name}</Link></li>
              ))}
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold">Location</h3>
            <p className="mt-1 text-sm">{doctor.location}</p>
          </div>

          {doctor.languages && doctor.languages.length > 0 && (
            <div>
              <h3 className="font-bold">Languages</h3>
              <p className="mt-1 text-sm">{doctor.languages.join(", ")}</p>
            </div>
          )}
        </div>
        <div className="hidden md:block md:sticky md:top-24 self-start w-[280px] shrink-0">
          <img src={doctor.photo} alt={doctor.name} className="w-full rounded-lg object-cover shadow-md" loading="lazy" />
        </div>
      </div>
      
      {/* Mobile image */}
      <div className="mt-6 md:hidden">
        <img src={doctor.photo} alt={doctor.name} className="w-full max-w-sm rounded-lg object-cover shadow-md" loading="lazy" />
      </div>

      <div className="mt-12 flex max-w-md gap-4 rounded-md border border-border p-4">
        <div className="relative h-32 w-32 shrink-0">
          <img src={doctor.photo} alt="" className="h-full w-full rounded object-cover" />
          <div className="absolute inset-0 m-auto flex h-10 w-10 items-center justify-center rounded-full bg-white/90"><Play className="h-5 w-5" /></div>
        </div>
        <div>
          <p className="font-bold">Watch my video</p>
          <p className="mt-2 text-sm">Get to know me and my work at Oasis ENT</p>
        </div>
      </div>

      <div className="mt-16 border-t border-border pt-12">
        <h3 className="font-serif text-3xl font-bold">Biographical summary</h3>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed">{doctor.bio}</p>
      </div>

      {doctor.areasOfFocus && doctor.areasOfFocus.length > 0 && (
        <div className="mt-12 border-t border-border pt-12">
          <h3 className="font-serif text-3xl font-bold">Clinical focus</h3>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {doctor.areasOfFocus.map((area, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-blue" />
                <span>{area}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {doctor.procedures && doctor.procedures.length > 0 && (
        <div className="mt-12 border-t border-border pt-12">
          <h3 className="font-serif text-3xl font-bold">Procedures performed</h3>
          <ul className="mt-6 grid gap-3 md:grid-cols-2">
            {doctor.procedures.map((proc, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-blue" />
                <span>{proc}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {doctor.interests && doctor.interests.length > 0 && (
        <div className="mt-12 border-t border-border pt-12">
          <h3 className="font-serif text-3xl font-bold flex items-center gap-2">
            <BookOpen className="h-7 w-7 text-brand-blue" />
            Research interests
          </h3>
          <ul className="mt-6 space-y-2">
            {doctor.interests.map((interest, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-blue" />
                <span>{interest}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {doctor.education && doctor.education.length > 0 && (
        <div className="mt-12 border-t border-border pt-12">
          <h3 className="font-serif text-3xl font-bold flex items-center gap-2">
            <GraduationCap className="h-7 w-7 text-brand-blue" />
            Education
          </h3>
          <div className="mt-6 space-y-6">
            {doctor.education.map((edu, i) => (
              <div key={i}>
                <p className="font-bold text-brand-blue">{edu.year}</p>
                <p className="mt-1 font-semibold">{edu.degree}</p>
                <p className="text-sm text-muted-foreground">{edu.institution}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {doctor.certifications && doctor.certifications.length > 0 && (
        <div className="mt-12 border-t border-border pt-12">
          <h3 className="font-serif text-3xl font-bold flex items-center gap-2">
            <Award className="h-7 w-7 text-brand-blue" />
            Certifications
          </h3>
          <div className="mt-6 space-y-6">
            {doctor.certifications.map((cert, i) => (
              <div key={i}>
                <p className="font-bold text-brand-blue">{cert.year}</p>
                <p className="mt-1 font-semibold">{cert.title}</p>
                <p className="text-sm text-muted-foreground">{cert.institution}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {doctor.awards && doctor.awards.length > 0 && (
        <div className="mt-12 border-t border-border pt-12">
          <h3 className="font-serif text-3xl font-bold flex items-center gap-2">
            <Award className="h-7 w-7 text-healing-green" />
            Awards and honors
          </h3>
          <div className="mt-6 space-y-6">
            {doctor.awards.map((award, i) => (
              <div key={i}>
                <p className="font-bold text-healing-green">{award.year}</p>
                <p className="mt-1 font-semibold">{award.title}</p>
                <p className="text-sm text-muted-foreground">{award.organization}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {doctor.memberships && doctor.memberships.length > 0 && (
        <div className="mt-12 border-t border-border pt-12">
          <h3 className="font-serif text-3xl font-bold flex items-center gap-2">
            <Users className="h-7 w-7 text-brand-blue" />
            Professional memberships
          </h3>
          <div className="mt-6 space-y-4">
            {doctor.memberships.map((membership, i) => (
              <div key={i} className="flex items-start gap-3">
                <span className="font-bold text-brand-blue min-w-[120px]">{membership.year}</span>
                <span>{membership.organization}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
