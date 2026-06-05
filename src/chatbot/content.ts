/**
 * Content Extractor
 *
 * Extracts all meaningful website content into searchable ContentChunks.
 * Imports directly from the data/i18n source files so the index
 * automatically stays in sync whenever the website is rebuilt.
 *
 * NOTE: This runs client-side on first chat open (lazy).
 * Because all data is already shipped to the browser (it's a React
 * app), there is zero extra cost — we're just re-structuring data
 * that is already loaded.
 */

import {
  doctors,
  conditions,
  procedures,
  specialtyGroups,
  locations,
} from "@/data/ent";
import { translations } from "@/i18n/translations";
import type { ContentChunk, ContentCategory } from "./types";

/* ────────────────────────────────────────────────────────── */
/*  Helpers                                                    */
/* ────────────────────────────────────────────────────────── */

let chunkCounter = 0;

function makeId(category: ContentCategory, slug: string): string {
  chunkCounter++;
  return `${category}_${slug}_${chunkCounter}`;
}

function t(key: string, lang: "en" | "am" = "en"): string {
  return translations[lang]?.[key] ?? "";
}

/* ────────────────────────────────────────────────────────── */
/*  Doctor Chunks                                              */
/* ────────────────────────────────────────────────────────── */

function extractDoctors(): ContentChunk[] {
  const chunks: ContentChunk[] = [];

  for (const doc of doctors) {
    const areasText = doc.areasOfFocus.join(", ");
    const groupNames = doc.specialtyGroups
      .map(
        (slug) =>
          specialtyGroups.find((g) => g.slug === slug)?.name ?? slug,
      )
      .join(", ");

    const parts = [
      doc.bio,
      `Areas of focus: ${areasText}`,
      `Specialty groups: ${groupNames}`,
    ];

    if (doc.languages?.length) {
      parts.push(`Languages: ${doc.languages.join(", ")}`);
    }
    if (doc.procedures?.length) {
      parts.push(`Procedures: ${doc.procedures.join(", ")}`);
    }
    if (doc.education?.length) {
      parts.push(
        `Education: ${doc.education.map((e) => `${e.degree} from ${e.institution} (${e.year})`).join("; ")}`,
      );
    }
    if (doc.certifications?.length) {
      parts.push(
        `Certifications: ${doc.certifications.map((c) => `${c.title} — ${c.institution} (${c.year})`).join("; ")}`,
      );
    }
    if (doc.memberships?.length) {
      parts.push(
        `Memberships: ${doc.memberships.map((m) => `${m.organization} (${m.year})`).join("; ")}`,
      );
    }

    chunks.push({
      id: makeId("doctor", doc.id),
      page: `/ent/doctors/${doc.id}`,
      section: "Doctors",
      title: doc.name,
      content: parts.join(". "),
      keywords: [
        doc.name,
        doc.title,
        "doctor",
        "specialist",
        "otolaryngologist",
        ...doc.areasOfFocus,
        ...doc.specialtyGroups,
        ...(doc.languages ?? []),
      ],
      category: "doctor",
      metadata: {
        doctorId: doc.id,
        doctorName: doc.name,
        location: doc.location,
      },
    });
  }

  return chunks;
}

/* ────────────────────────────────────────────────────────── */
/*  Doctor Schedule Chunks                                     */
/* ────────────────────────────────────────────────────────── */

function extractDoctorSchedule(): ContentChunk[] {
  const schedule: Record<string, { morning: string[]; afternoon: string[] }> = {
    Monday: {
      morning: ["Dr. Wale", "Dr. Assaye", "Dr. Alemayehu"],
      afternoon: ["Dr. Bisrat", "Dr. Addis"],
    },
    Tuesday: {
      morning: ["Dr. Wale", "Dr. Samson", "Dr. Alemayehu"],
      afternoon: ["Dr. Bisrat", "Dr. Assaye"],
    },
    Wednesday: {
      morning: ["Dr. Bisrat", "Dr. Wale", "Dr. Oliyad"],
      afternoon: ["Dr. Oliyad", "Dr. Addis"],
    },
    Thursday: {
      morning: ["Dr. Addis", "Dr. Wale", "Dr. Alemayehu"],
      afternoon: ["Dr. Samson", "Dr. Alemayehu"],
    },
    Friday: {
      morning: ["Dr. Wale", "Dr. Assaye"],
      afternoon: ["Dr. Oliyad"],
    },
    Saturday: {
      morning: ["Dr. Bisrat", "Dr. Samson"],
      afternoon: ["Dr. Wale", "Dr. Oliyad"],
    },
  };

  const chunks: ContentChunk[] = [];

  // One chunk per day
  for (const [day, slots] of Object.entries(schedule)) {
    const morningText = slots.morning.join(", ");
    const afternoonText = slots.afternoon.join(", ");
    chunks.push({
      id: makeId("schedule", day.toLowerCase()),
      page: "/contact",
      section: "Doctor Schedule",
      title: `${day} Schedule`,
      content: `${day}: Morning (9:00 AM - 12:00 PM): ${morningText}. Afternoon (2:00 PM - 5:00 PM): ${afternoonText}.`,
      keywords: [
        day,
        "schedule",
        "availability",
        "when",
        ...slots.morning,
        ...slots.afternoon,
      ],
      category: "schedule",
      metadata: { day, morning: slots.morning, afternoon: slots.afternoon },
    });
  }

  // Also create per-doctor availability chunks
  const doctorDays: Record<string, string[]> = {};
  for (const [day, slots] of Object.entries(schedule)) {
    for (const name of [...slots.morning, ...slots.afternoon]) {
      if (!doctorDays[name]) doctorDays[name] = [];
      doctorDays[name].push(day);
    }
  }

  for (const [name, days] of Object.entries(doctorDays)) {
    chunks.push({
      id: makeId("schedule", name.toLowerCase().replace(/[.\s]/g, "-")),
      page: "/contact",
      section: "Doctor Schedule",
      title: `${name} Availability`,
      content: `${name} is available on: ${days.join(", ")}. Please call +251 940 671 111 to confirm availability.`,
      keywords: [name, "schedule", "available", "when", ...days],
      category: "schedule",
      metadata: { doctorName: name, days },
    });
  }

  return chunks;
}

/* ────────────────────────────────────────────────────────── */
/*  Condition Chunks                                           */
/* ────────────────────────────────────────────────────────── */

function extractConditions(): ContentChunk[] {
  const chunks: ContentChunk[] = [];

  // Detailed condition cards from i18n
  const conditionCards = [
    { key: "sinusitis", keywords: ["sinus", "nose", "congestion", "facial pain"] },
    { key: "hearing", keywords: ["ear", "hearing", "deaf", "hearing loss"] },
    { key: "tinnitus", keywords: ["ear", "ringing", "buzzing", "tinnitus"] },
    { key: "allergies", keywords: ["allergy", "nose", "throat", "immunotherapy"] },
    { key: "apnea", keywords: ["sleep", "breathing", "snoring", "apnea"] },
    { key: "tonsillitis", keywords: ["throat", "tonsil", "infection", "adenoid"] },
    { key: "vertigo", keywords: ["ear", "dizzy", "balance", "vertigo"] },
  ];

  for (const card of conditionCards) {
    const title = t(`cond_${card.key}_title`);
    const desc = t(`cond_${card.key}_desc`);
    if (title && desc) {
      chunks.push({
        id: makeId("condition", card.key),
        page: "/ent/conditions",
        section: "Conditions Treated",
        title,
        content: desc,
        keywords: [title, ...card.keywords, "condition", "treatment"],
        category: "condition",
      });
    }
  }

  // Full conditions list (bulk)
  const conditionsText = conditions.join(", ");
  chunks.push({
    id: makeId("condition", "all-conditions"),
    page: "/ent/conditions",
    section: "Conditions Treated",
    title: "All Conditions Treated",
    content: `Oasis ENT Center treats the following conditions: ${conditionsText}`,
    keywords: conditions.slice(0, 20),
    category: "condition",
  });

  return chunks;
}

/* ────────────────────────────────────────────────────────── */
/*  Procedure Chunks                                           */
/* ────────────────────────────────────────────────────────── */

function extractProcedures(): ContentChunk[] {
  const chunks: ContentChunk[] = [];

  // Detailed procedure cards from i18n
  const procCards = [
    { key: "hearing", keywords: ["ear", "hearing", "audiometry"] },
    { key: "nasal", keywords: ["nose", "nasal", "endoscopy", "sinus"] },
    { key: "allergy", keywords: ["allergy", "treatment", "nose"] },
    { key: "sinus", keywords: ["sinus", "CT", "scan", "imaging"] },
    { key: "voice", keywords: ["voice", "laryngoscopy", "throat"] },
    { key: "sleep", keywords: ["sleep", "apnea", "monitoring"] },
  ];

  for (const card of procCards) {
    const title = t(`proc_${card.key}_title`);
    const desc = t(`proc_${card.key}_desc`);
    if (title && desc) {
      chunks.push({
        id: makeId("procedure", card.key),
        page: "/ent/tests-procedures",
        section: "Tests & Procedures",
        title,
        content: desc,
        keywords: [title, ...card.keywords, "procedure", "test", "diagnostic"],
        category: "procedure",
      });
    }
  }

  // Full procedures list
  const proceduresText = procedures.join(", ");
  chunks.push({
    id: makeId("procedure", "all-procedures"),
    page: "/ent/tests-procedures",
    section: "Tests & Procedures",
    title: "All Tests & Procedures",
    content: `Oasis ENT Center offers the following tests and procedures: ${proceduresText}`,
    keywords: procedures.slice(0, 20),
    category: "procedure",
  });

  return chunks;
}

/* ────────────────────────────────────────────────────────── */
/*  Specialty Group Chunks                                     */
/* ────────────────────────────────────────────────────────── */

function extractSpecialtyGroups(): ContentChunk[] {
  return specialtyGroups.map((group) => ({
    id: makeId("specialty", group.slug),
    page: "/ent/specialty-groups",
    section: "Specialty Groups",
    title: group.name,
    content: group.description,
    keywords: [
      group.name,
      "specialty",
      "department",
      "center",
      ...group.name.split(/\s+/),
    ],
    category: "specialty" as const,
  }));
}

/* ────────────────────────────────────────────────────────── */
/*  Contact / Hours / Location Chunks                          */
/* ────────────────────────────────────────────────────────── */

function extractContactInfo(): ContentChunk[] {
  const chunks: ContentChunk[] = [];
  const loc = locations[0];

  // Phone numbers
  chunks.push({
    id: makeId("contact", "phone"),
    page: "/contact",
    section: "Contact Information",
    title: "Phone Numbers",
    content:
      "Contact Oasis ENT Center by phone: +251 940 671 111, +251 940 681 111, or +251 940 691 111. Call us during office hours for appointments and inquiries.",
    keywords: [
      "phone",
      "call",
      "number",
      "contact",
      "telephone",
      "reach",
      "dial",
      "+251 940 671 111",
      "+251 940 681 111",
      "+251 940 691 111",
      "inquiry",
      "inquiries",
    ],
    category: "contact",
  });

  // Email
  chunks.push({
    id: makeId("contact", "email"),
    page: "/contact",
    section: "Contact Information",
    title: "Email Address",
    content:
      "Email Oasis ENT Center at info@oasisentcenter.com for inquiries.",
    keywords: ["email", "mail", "info@oasisentcenter.com", "contact"],
    category: "contact",
  });

  // Location
  chunks.push({
    id: makeId("location", "main"),
    page: "/contact",
    section: "Location",
    title: "Oasis ENT Center Location",
    content: `Oasis ENT Center is located at ${loc.address}, ${loc.city}, ${loc.zip}. Phone: ${loc.phone}. Open in Google Maps: https://maps.app.goo.gl/YfP28mj9JSJd5EPJA`,
    keywords: [
      "location",
      "address",
      "where",
      "directions",
      "EPHA",
      "Kebena",
      "Addis Ababa",
      "map",
    ],
    category: "location",
  });

  // Office hours
  chunks.push({
    id: makeId("hours", "office"),
    page: "/contact",
    section: "Office Hours",
    title: "Office Hours",
    content:
      "Oasis ENT Center office hours: Monday to Friday: 8:00 AM – 5:00 PM. Saturday: 8:00 AM – 5:00 PM. Sunday: Closed. Please call ahead to confirm: +251 940 671 111.",
    keywords: [
      "hours",
      "open",
      "close",
      "time",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
      "schedule",
      "when",
    ],
    category: "hours",
  });

  return chunks;
}

/* ────────────────────────────────────────────────────────── */
/*  Appointment Chunks                                         */
/* ────────────────────────────────────────────────────────── */

function extractAppointment(): ContentChunk[] {
  return [
    {
      id: makeId("appointment", "how-to"),
      page: "/request-appointment",
      section: "Appointments",
      title: "How to Book an Appointment",
      content: t("faq_a2"),
      keywords: [
        "appointment",
        "book",
        "schedule",
        "request",
        "how",
        "visit",
        "consultation",
      ],
      category: "appointment",
    },
    {
      id: makeId("appointment", "what-to-bring"),
      page: "/request-appointment",
      section: "Appointments",
      title: "What to Bring to Your Appointment",
      content: t("faq_a4"),
      keywords: [
        "bring",
        "first visit",
        "appointment",
        "medical records",
        "insurance",
        "registration",
      ],
      category: "appointment",
    },
    {
      id: makeId("appointment", "duration"),
      page: "/request-appointment",
      section: "Appointments",
      title: "Appointment Duration",
      content: t("faq_a5"),
      keywords: [
        "how long",
        "duration",
        "time",
        "minutes",
        "consultation",
        "follow-up",
      ],
      category: "appointment",
    },
  ];
}

/* ────────────────────────────────────────────────────────── */
/*  FAQ Chunks                                                 */
/* ────────────────────────────────────────────────────────── */

function extractFAQs(): ContentChunk[] {
  const chunks: ContentChunk[] = [];

  for (let i = 1; i <= 7; i++) {
    const question = t(`faq_q${i}`);
    const answer = t(`faq_a${i}`);
    if (question && answer) {
      chunks.push({
        id: makeId("faq", `q${i}`),
        page: "/",
        section: "FAQ",
        title: question,
        content: answer,
        keywords: question
          .toLowerCase()
          .replace(/[?]/g, "")
          .split(/\s+/)
          .filter((w) => w.length > 3),
        category: "faq",
      });
    }
  }

  return chunks;
}

/* ────────────────────────────────────────────────────────── */
/*  About / General Info Chunks                                */
/* ────────────────────────────────────────────────────────── */

function extractAboutInfo(): ContentChunk[] {
  const chunks: ContentChunk[] = [];

  chunks.push({
    id: makeId("about", "overview"),
    page: "/about",
    section: "About Us",
    title: "About Oasis ENT Center",
    content: t("about_subtitle"),
    keywords: [
      "about",
      "Oasis",
      "ENT",
      "center",
      "Ethiopia",
      "premier",
      "specialty",
    ],
    category: "about",
  });

  chunks.push({
    id: makeId("about", "vision"),
    page: "/about",
    section: "About Us",
    title: "Our Vision",
    content: t("about_vision_text"),
    keywords: ["vision", "goal", "premier", "excellence"],
    category: "about",
  });

  chunks.push({
    id: makeId("about", "mission"),
    page: "/about",
    section: "About Us",
    title: "Our Mission",
    content: t("about_mission_text"),
    keywords: ["mission", "compassionate", "patient-centered", "education"],
    category: "about",
  });

  chunks.push({
    id: makeId("about", "values"),
    page: "/about",
    section: "About Us",
    title: "Our Values",
    content: t("about_values_list").replace(/•\s*/g, ""),
    keywords: [
      "values",
      "compassion",
      "excellence",
      "innovation",
      "integrity",
      "teamwork",
    ],
    category: "about",
  });

  // "Why choose us" cards
  const whyKeys = [
    "expertise",
    "technology",
    "personalized",
    "research",
    "wait_times",
    "compassion",
  ];
  for (const key of whyKeys) {
    const title = t(`about_${key}_title`);
    const desc = t(`about_${key}_desc`);
    if (title && desc) {
      chunks.push({
        id: makeId("about", key),
        page: "/about",
        section: "Why Choose Us",
        title,
        content: desc,
        keywords: [title.toLowerCase(), "about", "why", "choose"],
        category: "about",
      });
    }
  }

  return chunks;
}

/* ────────────────────────────────────────────────────────── */
/*  Emergency Info                                             */
/* ────────────────────────────────────────────────────────── */

function extractEmergency(): ContentChunk[] {
  const faqContent = t("faq_a6");
  const emergencyContent = faqContent || 
    "For ENT emergencies such as severe nosebleeds, foreign body in the ear/nose/throat, sudden hearing loss, or difficulty breathing, please call us immediately at +251 940 671 111. If after hours, go to the nearest emergency room.";

  return [
    {
      id: makeId("emergency", "info"),
      page: "/contact",
      section: "Emergency",
      title: "Emergency ENT Services",
      content: emergencyContent,
      keywords: [
        "emergency",
        "urgent",
        "after hours",
        "nosebleed",
        "foreign body",
        "acute",
        "immediate",
        "severe",
        "sudden",
        "breathing",
        "choking",
        "bleeding",
        "help",
      ],
      category: "emergency",
    },
  ];
}

/* ────────────────────────────────────────────────────────── */
/*  ENT Overview Page                                          */
/* ────────────────────────────────────────────────────────── */

function extractENTOverview(): ContentChunk[] {
  const chunks: ContentChunk[] = [];

  const p1 = t("ent_overview_p1");
  const p2 = t("ent_overview_p2");

  if (p1) {
    chunks.push({
      id: makeId("general", "ent-overview-1"),
      page: "/ent/overview",
      section: "ENT Overview",
      title: "About Our ENT Department",
      content: p1,
      keywords: [
        "otolaryngology",
        "ENT",
        "head and neck",
        "audiology",
        "neurosurgery",
        "oncology",
        "sleep medicine",
      ],
      category: "general",
    });
  }

  if (p2) {
    chunks.push({
      id: makeId("general", "ent-overview-2"),
      page: "/ent/overview",
      section: "ENT Overview",
      title: "Our Diagnostic & Surgical Capabilities",
      content: p2,
      keywords: [
        "diagnostic",
        "surgical",
        "endoscopic",
        "tympanoplasty",
        "pediatric",
        "procedures",
      ],
      category: "general",
    });
  }

  return chunks;
}

/* ────────────────────────────────────────────────────────── */
/*  Homepage Overview Section                                  */
/* ────────────────────────────────────────────────────────── */

function extractHomepageOverview(): ContentChunk[] {
  const chunks: ContentChunk[] = [];

  const p1 = t("overview_p1");
  const p2 = t("overview_p2");

  if (p1) {
    chunks.push({
      id: makeId("about", "homepage-overview"),
      page: "/",
      section: "Overview",
      title: "Our Approach to Care",
      content: p1,
      keywords: [
        "compassionate",
        "accessible",
        "trustworthy",
        "world-class",
        "ENT",
      ],
      category: "about",
    });
  }

  if (p2) {
    chunks.push({
      id: makeId("about", "homepage-team"),
      page: "/",
      section: "Overview",
      title: "Our Multidisciplinary Team",
      content: p2,
      keywords: [
        "team",
        "multidisciplinary",
        "audiology",
        "neurosurgery",
        "oncology",
        "sleep",
      ],
      category: "about",
    });
  }

  return chunks;
}

/* ════════════════════════════════════════════════════════════ */
/*  PUBLIC API                                                 */
/* ════════════════════════════════════════════════════════════ */

let _cachedChunks: ContentChunk[] | null = null;

/**
 * Returns all searchable content chunks.
 * Result is cached in memory after first call.
 */
export function getAllContentChunks(): ContentChunk[] {
  if (_cachedChunks) return _cachedChunks;

  chunkCounter = 0;

  _cachedChunks = [
    ...extractDoctors(),
    ...extractDoctorSchedule(),
    ...extractConditions(),
    ...extractProcedures(),
    ...extractSpecialtyGroups(),
    ...extractContactInfo(),
    ...extractAppointment(),
    ...extractFAQs(),
    ...extractAboutInfo(),
    ...extractEmergency(),
    ...extractENTOverview(),
    ...extractHomepageOverview(),
  ];

  return _cachedChunks;
}

/**
 * Force re-extraction (useful if content changes at runtime,
 * though for a static site this is rarely needed).
 */
export function invalidateContentCache(): void {
  _cachedChunks = null;
}
