/**
 * Conversation Memory
 *
 * Lightweight session-level memory that tracks context across
 * messages so the bot can resolve pronouns ("they", "there", "it")
 * and follow-up questions without re-stating the topic.
 */

import type { ConversationState, ChatMessage, UserIntent, ContentCategory } from "./types";

/* ────────────────────────────────────────────────────────── */
/*  State Factory                                              */
/* ────────────────────────────────────────────────────────── */

export function createInitialState(): ConversationState {
  return {
    lastTopic: null,
    lastDoctor: null,
    lastService: null,
    lastIntent: null,
    lastCategory: null,
    messageCount: 0,
  };
}

/* ────────────────────────────────────────────────────────── */
/*  State Update                                               */
/* ────────────────────────────────────────────────────────── */

export function updateState(
  state: ConversationState,
  intent: UserIntent,
  category: ContentCategory | null,
  topicTitle: string | null,
): ConversationState {
  const next = { ...state, messageCount: state.messageCount + 1 };

  next.lastIntent = intent;

  if (category) next.lastCategory = category;
  if (topicTitle) next.lastTopic = topicTitle;

  if (category === "doctor" && topicTitle) {
    next.lastDoctor = topicTitle;
  }
  if (
    (category === "service" ||
      category === "specialty" ||
      category === "procedure" ||
      category === "condition") &&
    topicTitle
  ) {
    next.lastService = topicTitle;
  }

  return next;
}

/* ────────────────────────────────────────────────────────── */
/*  Pronoun / Context Resolution                               */
/* ────────────────────────────────────────────────────────── */

const PRONOUN_PATTERNS =
  /\b(they|them|their|there|it|its|that|this|the doctor|the service|those|these|he|she|him|her|his)\b/i;

const LOCATION_FOLLOW_UPS =
  /\b(where|location|address|directions|located|find them|find it)\b/i;

const SCHEDULE_FOLLOW_UPS =
  /\b(when|schedule|available|availability|hours|time|open|what day|which day)\b/i;

const CONTACT_FOLLOW_UPS =
  /\b(phone|call|contact|email|reach|number)\b/i;

/**
 * Enrich a user query with context from previous messages.
 *
 * Example:
 *   User: "Tell me about Dr. Oliyad"
 *   User: "When is he available?"
 *   → Enriched: "When is Dr. Oliyad Tarekegn available? schedule doctor"
 */
export function enrichQueryWithContext(
  query: string,
  state: ConversationState,
  _recentMessages: ChatMessage[],
): string {
  const lowerQuery = query.toLowerCase();
  const hasPronoun = PRONOUN_PATTERNS.test(query);
  const isLocationQ = LOCATION_FOLLOW_UPS.test(query);
  const isScheduleQ = SCHEDULE_FOLLOW_UPS.test(query);
  const isContactQ = CONTACT_FOLLOW_UPS.test(query);

  // Check if this is a NEW topic question (not a follow-up)
  const isNewTopicQuestion = 
    lowerQuery.includes("what") ||
    lowerQuery.includes("who") ||
    lowerQuery.includes("tell me about") ||
    lowerQuery.includes("about oasis") ||
    lowerQuery.includes("oasis ent") ||
    lowerQuery.includes("your center") ||
    lowerQuery.includes("your clinic") ||
    lowerQuery.includes("mission") ||
    lowerQuery.includes("vision") ||
    lowerQuery.includes("find a doctor") ||
    lowerQuery.includes("show me") ||
    lowerQuery.includes("list");

  // Don't enrich if it's a new topic question
  if (isNewTopicQuestion && !hasPronoun) {
    return query;
  }

  // Short query that looks like a follow-up
  const isShortFollowUp = query.split(/\s+/).length <= 5;

  let enriched = query;

  if (hasPronoun || (isShortFollowUp && state.lastTopic && !isNewTopicQuestion)) {
    // Replace pronouns with the last topic
    if (state.lastDoctor && (hasPronoun || isScheduleQ || isLocationQ)) {
      enriched = `${query} ${state.lastDoctor}`;
    } else if (state.lastService && hasPronoun) {
      enriched = `${query} ${state.lastService}`;
    } else if (state.lastTopic && hasPronoun) {
      enriched = `${query} ${state.lastTopic}`;
    }
  }

  // Add category hint for follow-up questions (only if using pronouns)
  if (hasPronoun) {
    if (isLocationQ && !enriched.toLowerCase().includes("location")) {
      enriched += " location address";
    }
    if (isScheduleQ && !enriched.toLowerCase().includes("schedule")) {
      enriched += " schedule availability";
    }
    if (isContactQ && !enriched.toLowerCase().includes("contact")) {
      enriched += " contact phone";
    }
  }

  return enriched;
}
