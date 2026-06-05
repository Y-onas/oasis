/**
 * Chatbot Type Definitions
 *
 * Shared types for content chunks, search results, messages,
 * and conversation state throughout the chatbot system.
 */

/* ─── Content Chunk ─────────────────────────────────────── */

export interface ContentChunk {
  /** Deterministic ID, e.g. "doctor_oliyad-tarekegn" */
  id: string;
  /** Page path, e.g. "/ent/doctors/oliyad-tarekegn" */
  page: string;
  /** Logical section, e.g. "Doctors" */
  section: string;
  /** Human-readable title */
  title: string;
  /** Full searchable text */
  content: string;
  /** Search keywords for boosting */
  keywords: string[];
  /** Content category for intent matching */
  category: ContentCategory;
  /** Optional structured metadata */
  metadata?: Record<string, unknown>;
}

export type ContentCategory =
  | "doctor"
  | "condition"
  | "procedure"
  | "specialty"
  | "contact"
  | "hours"
  | "location"
  | "appointment"
  | "faq"
  | "about"
  | "service"
  | "emergency"
  | "schedule"
  | "general";

/* ─── Search ────────────────────────────────────────────── */

export type ConfidenceLevel = "high" | "medium" | "low";

export interface SearchResult {
  chunk: ContentChunk;
  /** Fuse.js score (0 = perfect match, 1 = no match) */
  score: number;
  confidence: ConfidenceLevel;
}

/* ─── Intent ────────────────────────────────────────────── */

export type UserIntent =
  | "find_doctor"
  | "doctor_schedule"
  | "service_inquiry"
  | "condition_inquiry"
  | "procedure_inquiry"
  | "contact_info"
  | "opening_hours"
  | "location"
  | "appointment"
  | "emergency"
  | "faq"
  | "about"
  | "greeting"
  | "thanks"
  | "medical_advice"
  | "general";

/* ─── Messages ──────────────────────────────────────────── */

export interface ChatMessage {
  id: string;
  role: "user" | "bot";
  text: string;
  timestamp: number;
  /** Source attribution for bot messages */
  sources?: MessageSource[];
  confidence?: ConfidenceLevel;
  /** Quick actions to show after this message */
  quickActions?: string[];
}

export interface MessageSource {
  page: string;
  section: string;
  label: string;
}

/* ─── Conversation Memory ───────────────────────────────── */

export interface ConversationState {
  lastTopic: string | null;
  lastDoctor: string | null;
  lastService: string | null;
  lastIntent: UserIntent | null;
  lastCategory: ContentCategory | null;
  messageCount: number;
}
