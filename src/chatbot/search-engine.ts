/**
 * Search Engine
 *
 * Client-side search powered by Fuse.js with synonym expansion,
 * typo tolerance, weighted fields, and confidence scoring.
 *
 * The Fuse index is built lazily on first search and cached
 * in memory for all subsequent queries.
 */

import Fuse from "fuse.js";
import type { ContentChunk, SearchResult, ConfidenceLevel } from "./types";
import { getAllContentChunks } from "./content";
import { expandQuery } from "./synonyms";

/* ────────────────────────────────────────────────────────── */
/*  Fuse.js Configuration                                     */
/* ────────────────────────────────────────────────────────── */

const FUSE_OPTIONS: Fuse.IFuseOptions<ContentChunk> = {
  keys: [
    { name: "title", weight: 3 },
    { name: "keywords", weight: 2.5 },
    { name: "section", weight: 1.5 },
    { name: "content", weight: 1 },
    { name: "category", weight: 0.8 },
  ],
  threshold: 0.6,
  distance: 300,
  ignoreLocation: true,
  includeScore: true,
  minMatchCharLength: 2,
  shouldSort: true,
  findAllMatches: true,
};


/* ────────────────────────────────────────────────────────── */
/*  Confidence Scoring                                         */
/* ────────────────────────────────────────────────────────── */

function getConfidence(score: number): ConfidenceLevel {
  if (score <= 0.35) return "high";
  if (score <= 0.6) return "medium";
  return "low";
}

/* ────────────────────────────────────────────────────────── */
/*  Singleton Index                                            */
/* ────────────────────────────────────────────────────────── */

let _fuseInstance: Fuse<ContentChunk> | null = null;

function getFuse(): Fuse<ContentChunk> {
  if (!_fuseInstance) {
    const chunks = getAllContentChunks();
    _fuseInstance = new Fuse(chunks, FUSE_OPTIONS);
  }
  return _fuseInstance;
}

/** Force rebuild (call after content changes) */
export function invalidateSearchIndex(): void {
  _fuseInstance = null;
}

/* ────────────────────────────────────────────────────────── */
/*  Search API                                                 */
/* ────────────────────────────────────────────────────────── */

export interface SearchOptions {
  /** Max results to return (default 5) */
  limit?: number;
  /** Filter to a specific category */
  category?: ContentChunk["category"];
  /** Minimum confidence level to include */
  minConfidence?: ConfidenceLevel;
}

/**
 * Search the website content index.
 *
 * 1. Expands the query with medical synonyms
 * 2. Runs Fuse.js fuzzy search
 * 3. Filters by category / confidence
 * 4. Returns ranked results with scores
 */
export function searchContent(
  query: string,
  options: SearchOptions = {},
): SearchResult[] {
  const { limit = 5, category, minConfidence } = options;

  if (!query.trim()) return [];

  const fuse = getFuse();

  // Expand with synonyms for better recall
  const expandedQuery = expandQuery(query);

  let results = fuse.search(expandedQuery, { limit: limit * 3 });

  // Category filter
  if (category) {
    results = results.filter((r) => r.item.category === category);
  }

  // Confidence filter
  const minLevel = minConfidence ?? "low";
  const confidenceOrder: ConfidenceLevel[] = ["high", "medium", "low"];
  const minIdx = confidenceOrder.indexOf(minLevel);

  const mapped: SearchResult[] = results
    .map((r) => ({
      chunk: r.item,
      score: r.score ?? 1,
      confidence: getConfidence(r.score ?? 1),
    }))
    .filter((r) => confidenceOrder.indexOf(r.confidence) <= minIdx);

  return mapped.slice(0, limit);
}

/**
 * Quick lookup for a specific category.
 * Useful for quick actions like "show all doctors".
 */
export function getContentByCategory(
  category: ContentChunk["category"],
): ContentChunk[] {
  const chunks = getAllContentChunks();
  return chunks.filter((c) => c.category === category);
}

/**
 * Find a specific doctor by name (partial match).
 */
export function findDoctor(nameQuery: string): ContentChunk | undefined {
  const doctors = getContentByCategory("doctor");
  const lower = nameQuery.toLowerCase();
  return doctors.find(
    (d) =>
      d.title.toLowerCase().includes(lower) ||
      d.content.toLowerCase().includes(lower),
  );
}
