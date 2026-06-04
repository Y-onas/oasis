/**
 * Response Generator
 *
 * Takes search results + detected intent and builds natural-language
 * responses. Every response uses ONLY website content.
 *
 * Safety: rejects medical advice requests with a standard disclaimer.
 */

import type {
  SearchResult,
  UserIntent,
  ChatMessage,
  MessageSource,
  ContentCategory,
} from "./types";
import { searchContent, getContentByCategory } from "./search-engine";

/* ────────────────────────────────────────────────────────── */
/*  Intent Detection                                           */
/* ────────────────────────────────────────────────────────── */

const INTENT_PATTERNS: [RegExp, UserIntent][] = [
  // Greetings & thanks (check first)
  [/^(hi|hello|hey|good\s*(morning|afternoon|evening)|greetings|selam|ሰላም)/i, "greeting"],
  [/^(thanks|thank you|thx|great|awesome|ok|okay|got it|አመሰግናለሁ)/i, "thanks"],

  // Medical advice (safety — block these)
  [/\b(diagnos|prescri|medicat|medicine|drug|dosage|pill|tablet|treatment plan|cure|remedy|what should i take)\b/i, "medical_advice"],

  // FAQ patterns (check before general intents)
  [/\b(do you|can you|will you).*\b(treat|see|accept|take|help|handle).*\b(child|children|kid|kids|baby|babies|infant|infants|toddler|pediatric|ልጆች|ህፃናት)\b/i, "faq"],
  [/\b(child|children|kid|kids|baby|babies|infant|pediatric|ልጆች|ህፃናት).*\b(treat|care|service|specialist|doctor|ህክምና)\b/i, "faq"],
  [/\b(what should i bring|what to bring|what.*need.*bring|bring.*appointment)\b/i, "faq"],
  [/\b(how long|how much time).*\b(consultation|appointment|visit|wait)\b/i, "faq"],
  [/\b(insurance|cost|price|payment|pay|afford|expensive|ኢንሹራንስ|ዋጋ)\b/i, "faq"],

  // Service/treatment inquiries (what do you treat, what services, what conditions)
  [/\b(what|which).*\b(type|kind|sort).*\b(treat|service|condition|problem|illness|help|care|offer|provide)\b/i, "service_inquiry"],
  [/\b(what|which).*\b(do you|can you|does oasis).*\b(treat|help|handle|cure|fix|care|offer|provide)\b/i, "service_inquiry"],
  [/\b(what.*treat|what.*condition|what.*service|what.*help|list.*service)\b/i, "service_inquiry"],

  // Specific intents (more specific patterns first)
  // Doctor schedule (must come before find_doctor)
  [/\b(schedule|timetable|duty|on duty|roster|shift|working.*day|work.*day|available.*day|who.*available|who.*working|who.*on.*monday|who.*on.*tuesday|who.*on.*wednesday|who.*on.*thursday|who.*on.*friday|who.*on.*saturday|who.*on.*sunday)\b/i, "doctor_schedule"],
  [/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday).*\b(duty|schedule|available|working|doctor|shift)\b/i, "doctor_schedule"],
  [/\b(this|next|tomorrow is|today is).*\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i, "doctor_schedule"],
  [/\b(when.*doctor|which day|what day|ቀጠሮ|መርሐ.*ግብር)\b/i, "doctor_schedule"],
  
  // Doctor search
  [/\b(doctor|dr\.?|specialist|surgeon|physician|ሐኪም|ዶክተር)\b/i, "find_doctor"],
  
  // Appointment
  [/\b(appointment|book|schedule.*visit|request.*visit|make.*appointment|ቀጠሮ.*ያስይዙ)\b/i, "appointment"],
  
  // Opening hours
  [/\b(hour|open|close|time|when.*open|working.*hour|office.*hour|ሰዓት)\b/i, "opening_hours"],
  
  // Emergency
  [/\b(emergency|urgent|immediate|critical|asap|ድንገተኛ)\b/i, "emergency"],
  
  // Location
  [/\b(where|location|address|direction|map|find.*us|how.*get|አድራሻ|ቦታ)\b/i, "location"],
  
  // Contact info
  [/\b(phone|call|contact|email|reach|number|tel|telephone|ስልክ|ያግኙን)\b/i, "contact_info"],
  
  // Conditions
  [/\b(condition|disease|disorder|symptom|illness|problem|issue|suffering|ያክማል)\b/i, "condition_inquiry"],
  
  // Procedures
  [/\b(procedure|test|surgery|operation|diagnostic|examination|ምርመራ|ቀዶ)\b/i, "procedure_inquiry"],
  
  // Services
  [/\b(service|department|specialty|center|clinic|facility|ክፍል|አገልግሎት)\b/i, "service_inquiry"],
  
  // About
  [/\b(about|who|mission|vision|value|history|team|ስለ)\b/i, "about"],
  
  // FAQ
  [/\b(faq|question|frequently|common|help)\b/i, "faq"],
];

export function detectIntent(query: string): UserIntent {
  const cleaned = query.toLowerCase().trim();

  for (const [pattern, intent] of INTENT_PATTERNS) {
    if (pattern.test(cleaned)) return intent;
  }

  return "general";
}

/* ────────────────────────────────────────────────────────── */
/*  Safety Rules                                               */
/* ────────────────────────────────────────────────────────── */

const MEDICAL_DISCLAIMER =
  "I'm not able to provide medical diagnoses, treatment recommendations, or medication advice. For medical concerns, please consult with one of our ENT specialists.\n\n📞 Call us at **+251 940 671 111** or [request an appointment](/request-appointment).";

const NOT_FOUND_RESPONSE =
  "I couldn't find that information on the Oasis ENT website. You can:\n\n📞 Call us at **+251 940 671 111**\n📧 Email **info@oasisentcenter.com**\n🏥 Visit us at EPHA Building, 2nd Floor, Addis Ababa";

/* ────────────────────────────────────────────────────────── */
/*  Input Sanitization                                         */
/* ────────────────────────────────────────────────────────── */

export function sanitizeInput(raw: string): string {
  return raw
    .replace(/<[^>]*>/g, "")        // Strip HTML tags
    .replace(/[<>"'&]/g, "")         // Remove dangerous chars
    .trim()
    .slice(0, 500);                  // Length limit
}

/* ────────────────────────────────────────────────────────── */
/*  Response Builder                                           */
/* ────────────────────────────────────────────────────────── */

interface GeneratedResponse {
  text: string;
  sources: MessageSource[];
  confidence: "high" | "medium" | "low";
  intent: UserIntent;
  topicTitle: string | null;
  category: ContentCategory | null;
  quickActions?: string[];
}

export function generateResponse(
  query: string,
  lang: "en" | "am" = "en",
): GeneratedResponse {
  const intent = detectIntent(query);

  // ── Safety gate ───────────────────────────────────────
  if (intent === "medical_advice") {
    return {
      text: lang === "am"
        ? "የሕክምና ምርመራ፣ የሕክምና ምክር ወይም የመድኃኒት አማራጮችን ለመስጠት አልችልም። እባክዎ ከ ENT ስፔሻሊስቶቻችን ጋር ይማከሩ።\n\n📞 ይደውሉ **+251 940 671 111**"
        : MEDICAL_DISCLAIMER,
      sources: [],
      confidence: "high",
      intent,
      topicTitle: null,
      category: null,
    };
  }

  // ── Greeting ──────────────────────────────────────────
  if (intent === "greeting") {
    return {
      text: lang === "am"
        ? "ሰላም! 👋 ወደ ኦአሲስ ENT ማዕከል እንኳን ደህና መጡ። ስለ ሐኪሞቻችን፣ አገልግሎቶቻችን፣ የሥራ ሰዓታት ወይም ሌላ ማንኛውንም ጥያቄ ልረዳዎት እችላለሁ!"
        : "Hello! 👋 Welcome to Oasis ENT Center. I can help you with information about our doctors, services, opening hours, appointments, and more. What would you like to know?",
      sources: [],
      confidence: "high",
      intent,
      topicTitle: null,
      category: null,
      quickActions: ["ENT Services", "Find a Doctor", "Opening Hours", "Contact Us"],
    };
  }

  // ── Thanks ────────────────────────────────────────────
  if (intent === "thanks") {
    return {
      text: lang === "am"
        ? "እናመሰግናለን! 😊 ሌላ ጥያቄ ካለዎት ይጠይቁኝ።"
        : "You're welcome! 😊 Feel free to ask if you have any other questions.",
      sources: [],
      confidence: "high",
      intent,
      topicTitle: null,
      category: null,
    };
  }

  // ── Search-based intents ──────────────────────────────
  const categoryMap: Partial<Record<UserIntent, ContentCategory>> = {
    find_doctor: "doctor",
    doctor_schedule: "schedule",
    contact_info: "contact",
    opening_hours: "hours",
    location: "location",
    appointment: "appointment",
    emergency: "emergency",
    condition_inquiry: "condition",
    procedure_inquiry: "procedure",
    service_inquiry: "specialty",
    about: "about",
    faq: "faq",
  };

  const targetCategory = categoryMap[intent];

  // Try category-specific search first, then general
  let results = searchContent(query, {
    limit: 5,
    category: targetCategory,
    minConfidence: "low",
  });

  // Fallback: search without category constraint
  if (results.length === 0) {
    results = searchContent(query, { limit: 5, minConfidence: "low" });
  }

  // Fallback: if intent maps to a category, directly fetch all content
  // This ensures hours/contact/location/emergency ALWAYS work
  if (results.length === 0 && targetCategory) {
    const directChunks = getContentByCategory(targetCategory);
    if (directChunks.length > 0) {
      results = directChunks.slice(0, 3).map((chunk) => ({
        chunk,
        score: 0.1,
        confidence: "high" as const,
      }));
    }
  }

  // ── No results ────────────────────────────────────────
  if (results.length === 0) {
    return {
      text: lang === "am"
        ? "ይህን መረጃ በኦአሲስ ENT ድረ-ገጽ ላይ ማግኘት አልቻልኩም።\n\n📞 ይደውሉ **+251 940 671 111**\n📧 ኢሜይል **info@oasisentcenter.com**"
        : NOT_FOUND_RESPONSE,
      sources: [],
      confidence: "low",
      intent,
      topicTitle: null,
      category: null,
      quickActions: ["ENT Services", "Find a Doctor", "Contact Us"],
    };
  }

  // ── Build response from results ───────────────────────
  const bestResult = results[0];
  const sources: MessageSource[] = results.map((r) => ({
    page: r.chunk.page,
    section: r.chunk.section,
    label: `${r.chunk.section} → ${r.chunk.title}`,
  }));

  let text = "";

  // Format based on category/intent
  switch (bestResult.chunk.category) {
    case "doctor": {
      text = formatDoctorResponse(results, lang);
      break;
    }
    case "schedule": {
      text = formatScheduleResponse(results, lang);
      break;
    }
    case "contact": {
      text = formatContactResponse(results, lang);
      break;
    }
    case "hours": {
      text = formatHoursResponse(results, lang);
      break;
    }
    case "location": {
      text = formatLocationResponse(results, lang);
      break;
    }
    case "appointment": {
      text = formatAppointmentResponse(results, lang);
      break;
    }
    case "emergency": {
      text = formatEmergencyResponse(results, lang);
      break;
    }
    default: {
      text = formatGenericResponse(results, lang);
      break;
    }
  }

  // Add clarification for medium confidence
  if (bestResult.confidence === "medium") {
    text += lang === "am"
      ? "\n\nየበለጠ ለማብራራት ይፈልጋሉ? እባክዎ ጥያቄዎን ያሻሽሉ ወይም ይደውሉልን።"
      : "\n\n*This is the closest match I found. Could you rephrase your question for a more specific answer?*";
  }

  return {
    text,
    sources,
    confidence: bestResult.confidence,
    intent,
    topicTitle: bestResult.chunk.title,
    category: bestResult.chunk.category,
  };
}

/* ────────────────────────────────────────────────────────── */
/*  Category-specific formatters                               */
/* ────────────────────────────────────────────────────────── */

function formatDoctorResponse(results: SearchResult[], lang: string): string {
  if (results.length === 1) {
    const r = results[0].chunk;
    const prefix = lang === "am" ? "ስለዚህ ሐኪም ያገኘሁት መረጃ:" : "Here's what I found:";
    return `${prefix}\n\n**${r.title}**\n${r.content}\n\n📄 [View full profile](${r.page})`;
  }

  const prefix = lang === "am" ? "የሚመለከቱ ሐኪሞች:" : "Here are the matching doctors:";
  const list = results
    .map((r) => `• **${r.chunk.title}** — ${r.chunk.content.slice(0, 120)}… [View profile](${r.chunk.page})`)
    .join("\n");
  return `${prefix}\n\n${list}`;
}

function formatScheduleResponse(results: SearchResult[], lang: string): string {
  const prefix = lang === "am" ? "📅 የሐኪሞች መርሃ-ግብር:" : "📅 Doctor Schedule:";
  
  // Check if we have day-based schedule (with metadata)
  const daySchedule = results.find(r => r.chunk.metadata?.morning && r.chunk.metadata?.afternoon);
  
  if (daySchedule && daySchedule.chunk.metadata) {
    const { day, morning, afternoon } = daySchedule.chunk.metadata as { day: string; morning: string[]; afternoon: string[] };
    
    const morningList = morning.map(dr => `   • ${dr}`).join("\n");
    const afternoonList = afternoon.map(dr => `   • ${dr}`).join("\n");
    
    const schedule = lang === "am" 
      ? `**${day}**\n\n🌅 ጥዋት (9:00 AM - 12:00 PM):\n${morningList}\n\n🌆 ከሰዓት በኋላ (2:00 PM - 5:00 PM):\n${afternoonList}`
      : `**${day}**\n\n🌅 Morning (9:00 AM - 12:00 PM):\n${morningList}\n\n🌆 Afternoon (2:00 PM - 5:00 PM):\n${afternoonList}`;
    
    const note = lang === "am"
      ? "\n\n⚠️ መርሃ-ግብሮች ሊለወጡ ይችላሉ። ለማረጋገጥ ይደውሉ **+251 940 671 111**"
      : "\n\n⚠️ Schedules may change. Please call **+251 940 671 111** to confirm.";
    
    return `${prefix}\n\n${schedule}${note}`;
  }
  
  // Fallback to doctor-based availability
  const entries = results.map((res) => `• ${res.chunk.content}`).join("\n");
  const note = lang === "am"
    ? "\n\n⚠️ መርሃ-ግብሮች ሊለወጡ ይችላሉ። ለማረጋገጥ ይደውሉ **+251 940 671 111**"
    : "\n\n⚠️ Schedules may change. Please call **+251 940 671 111** to confirm.";
  return `${prefix}\n\n${entries}${note}`;
}

function formatContactResponse(results: SearchResult[], lang: string): string {
  const prefix = lang === "am" ? "📞 የእኛ የመገኛ መረጃ:" : "📞 Contact Information:";
  const entries = results.map((r) => r.chunk.content).join("\n\n");
  return `${prefix}\n\n${entries}`;
}

function formatHoursResponse(results: SearchResult[], lang: string): string {
  const r = results[0].chunk;
  const prefix = lang === "am" ? "🕐 የሥራ ሰዓታት:" : "🕐 Office Hours:";
  return `${prefix}\n\n${r.content}`;
}

function formatLocationResponse(results: SearchResult[], lang: string): string {
  const r = results[0].chunk;
  const prefix = lang === "am" ? "📍 አድራሻችን:" : "📍 Our Location:";
  return `${prefix}\n\n${r.content}`;
}

function formatAppointmentResponse(results: SearchResult[], lang: string): string {
  const r = results[0].chunk;
  const prefix = lang === "am" ? "📋 ስለ ቀጠሮ:" : "📋 Appointment Information:";
  return `${prefix}\n\n${r.content}\n\n➡️ [Request an Appointment](/request-appointment)`;
}

function formatEmergencyResponse(results: SearchResult[], lang: string): string {
  const r = results[0].chunk;
  const prefix = lang === "am" ? "🚨 የድንገተኛ ጊዜ መረጃ:" : "🚨 Emergency Information:";
  return `${prefix}\n\n${r.content}\n\n📞 Emergency line: **+251 940 671 111**`;
}

function formatGenericResponse(results: SearchResult[], lang: string): string {
  if (results.length === 1) {
    const r = results[0].chunk;
    return `**${r.title}**\n\n${r.content}`;
  }

  const prefix = lang === "am" ? "ያገኘሁት መረጃ:" : "Here's what I found:";
  const list = results
    .map((r) => `**${r.chunk.title}**\n${r.chunk.content.slice(0, 200)}${r.chunk.content.length > 200 ? "…" : ""}`)
    .join("\n\n---\n\n");
  return `${prefix}\n\n${list}`;
}

/* ────────────────────────────────────────────────────────── */
/*  Quick Action Handlers                                      */
/* ────────────────────────────────────────────────────────── */

export function handleQuickAction(
  action: string,
  lang: "en" | "am" = "en",
): GeneratedResponse {
  switch (action) {
    case "ENT Services": {
      const groups = getContentByCategory("specialty");
      const prefix = lang === "am" ? "🏥 የ ENT አገልግሎቶቻችን:" : "🏥 Our ENT Specialty Groups:";
      const list = groups
        .map((g) => `• **${g.title}** — ${g.content}`)
        .join("\n");
      return {
        text: `${prefix}\n\n${list}\n\n📄 [View all services](/ent/specialty-groups)`,
        sources: groups.map((g) => ({
          page: g.page,
          section: g.section,
          label: g.title,
        })),
        confidence: "high",
        intent: "service_inquiry",
        topicTitle: "ENT Services",
        category: "specialty",
      };
    }

    case "Find a Doctor": {
      const docs = getContentByCategory("doctor");
      const prefix = lang === "am" ? "👨‍⚕️ ሐኪሞቻችን:" : "👨‍⚕️ Our Doctors:";
      const list = docs
        .map((d) => {
          const bio = d.content.split(". ").slice(0, 1).join(". ");
          return `• **${d.title}** — ${bio}. [View profile](${d.page})`;
        })
        .join("\n");
      return {
        text: `${prefix}\n\n${list}\n\n📄 [View all doctors](/ent/doctors)`,
        sources: docs.map((d) => ({
          page: d.page,
          section: d.section,
          label: d.title,
        })),
        confidence: "high",
        intent: "find_doctor",
        topicTitle: "Doctors",
        category: "doctor",
      };
    }

    case "Opening Hours": {
      const hoursChunks = getContentByCategory("hours");
      if (hoursChunks.length > 0) {
        const prefix = lang === "am" ? "🕐 የሥራ ሰዓታት:" : "🕐 Office Hours:";
        const hoursText = hoursChunks.map((h) => h.content).join("\n\n");
        return {
          text: `${prefix}\n\n${hoursText}`,
          sources: hoursChunks.map((h) => ({
            page: h.page,
            section: h.section,
            label: h.title,
          })),
          confidence: "high",
          intent: "opening_hours",
          topicTitle: "Office Hours",
          category: "hours",
        };
      }
      return generateResponse("office hours", lang);
    }

    case "Contact Us": {
      const contacts = getContentByCategory("contact");
      const loc = getContentByCategory("location");
      const all = [...contacts, ...loc];
      const prefix = lang === "am" ? "📞 ያግኙን:" : "📞 Contact Us:";
      const list = all.map((c) => c.content).join("\n\n");
      return {
        text: `${prefix}\n\n${list}`,
        sources: all.map((c) => ({
          page: c.page,
          section: c.section,
          label: c.title,
        })),
        confidence: "high",
        intent: "contact_info",
        topicTitle: "Contact",
        category: "contact",
      };
    }

    case "Emergency": {
      const emergencyChunks = getContentByCategory("emergency");
      if (emergencyChunks.length > 0) {
        const prefix = lang === "am" ? "🚨 የድንገተኛ ጊዜ መረጃ:" : "🚨 Emergency Information:";
        const emergText = emergencyChunks.map((e) => e.content).join("\n\n");
        return {
          text: `${prefix}\n\n${emergText}\n\n📞 Emergency line: **+251 940 671 111**`,
          sources: emergencyChunks.map((e) => ({
            page: e.page,
            section: e.section,
            label: e.title,
          })),
          confidence: "high",
          intent: "emergency",
          topicTitle: "Emergency",
          category: "emergency",
        };
      }
      return generateResponse("emergency", lang);
    }

    default:
      return generateResponse(action, lang);
  }
}
