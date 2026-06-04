/**
 * Medical Synonym Dictionary
 *
 * Maps common user language → medical terms that appear in the
 * website content. Used to expand search queries so that
 * "ear doctor" matches "otolaryngologist" and similar.
 */

export const synonymMap: Record<string, string[]> = {
  /* ── Roles / People ──────────────────────────────────── */
  "ear doctor": ["otolaryngologist", "ENT specialist", "otology"],
  "nose doctor": ["otolaryngologist", "ENT specialist", "rhinology"],
  "throat doctor": ["otolaryngologist", "ENT specialist", "laryngology"],
  "ent doctor": ["otolaryngologist", "ENT specialist"],
  "specialist": ["otolaryngologist", "ENT specialist", "doctor"],
  "surgeon": ["otolaryngologist", "head and neck surgery", "doctor"],
  "hearing specialist": ["otolaryngologist", "audiology", "otology", "hearing"],
  "hearing doctor": ["otolaryngologist", "audiology", "otology", "hearing loss"],
  "kids doctor": ["pediatric", "children", "infant"],
  "child doctor": ["pediatric", "children", "infant"],
  "children doctor": ["pediatric", "children", "infant"],

  /* ── Ear ─────────────────────────────────────────────── */
  "ear pain": ["ear infections", "otitis", "middle ear disease"],
  "ear infection": ["recurrent ear infections", "middle ear disease", "otitis"],
  "ear ringing": ["tinnitus", "tinnitus assessment"],
  "ringing in ear": ["tinnitus", "tinnitus assessment"],
  "hearing problem": ["hearing loss", "hearing test", "audiometry"],
  "hearing loss": ["hearing loss", "hearing test", "cochlear implants"],
  "deaf": ["hearing loss", "cochlear implants", "hearing restoration"],
  "dizzy": ["vertigo", "Meniere's disease", "balance disorders"],
  "dizziness": ["vertigo", "Meniere's disease", "balance disorders"],
  "balance problem": ["vertigo", "Meniere's disease", "balance disorders"],
  "ear wax": ["wax removal", "ear irrigation", "aural toileting"],
  "earache": ["ear infections", "middle ear disease", "otitis"],
  "eardrum": ["ruptured eardrum", "tympanoplasty", "myringoplasty"],
  "ear tube": ["tympanostomy tubes", "grommet insertion", "myringotomy"],

  /* ── Nose ────────────────────────────────────────────── */
  "blocked nose": ["nasal obstruction", "deviated septum", "nasal polyps"],
  "stuffy nose": ["nasal obstruction", "deviated septum", "sinusitis"],
  "nose bleed": ["epistaxis", "epistaxis anterior cauterization"],
  "nosebleed": ["epistaxis", "epistaxis anterior cauterization"],
  "runny nose": ["sinusitis", "allergic rhinitis", "nasal"],
  "sinus": ["sinusitis", "sinus surgery", "endoscopic sinus surgery"],
  "sinus problem": ["sinusitis", "sinus surgery", "endoscopic sinus surgery", "chronic sinusitis"],
  "sinus infection": ["sinusitis", "sinus surgery", "nasal polyps"],
  "nose job": ["rhinoplasty", "septoplasty", "nose reconstruction"],
  "nose surgery": ["rhinoplasty", "septoplasty", "nasal septal reconstruction"],
  "allergy": ["allergies", "allergy treatment", "allergic rhinitis"],
  "allergies": ["allergies", "allergy treatment", "allergic rhinitis", "immunotherapy"],
  "snoring": ["snoring", "obstructive sleep apnea", "uvulopalatopharyngoplasty"],
  "polyp": ["nasal polyps", "nasal polypectomy"],
  "polyps": ["nasal polyps", "nasal polypectomy"],

  /* ── Throat ──────────────────────────────────────────── */
  "sore throat": ["tonsillitis", "tonsillectomy", "throat"],
  "throat pain": ["tonsillitis", "tonsillectomy", "throat"],
  "throat issue": ["laryngology", "tonsillitis", "throat"],
  "throat problem": ["laryngology", "tonsillitis", "voice disorders"],
  "tonsil": ["tonsillitis", "tonsillectomy", "adenotonsillectomy"],
  "tonsils": ["tonsillitis", "tonsillectomy", "adenotonsillectomy"],
  "voice problem": ["vocal cord", "laryngology", "voice disorders", "voice analysis"],
  "hoarse voice": ["vocal cord", "laryngology", "voice disorders"],
  "voice loss": ["vocal cord paralysis", "laryngology", "voice"],
  "swallowing problem": ["aerodigestive disorder", "laryngology"],
  "difficulty swallowing": ["aerodigestive disorder", "laryngology"],
  "sleep apnea": ["obstructive sleep apnea", "sleep apnea surgery", "sleep"],
  "sleep problem": ["obstructive sleep apnea", "sleep apnea surgery", "sleep disorders"],
  "cant sleep": ["obstructive sleep apnea", "sleep disorders", "sleep medicine"],

  /* ── Head & Neck ─────────────────────────────────────── */
  "thyroid": ["thyroid cancer", "thyroidectomy", "hemithyroidectomy"],
  "thyroid problem": ["thyroid cancer", "thyroidectomy", "hemithyroidectomy"],
  "neck lump": ["neck masses", "neck dissection", "head and neck"],
  "neck mass": ["neck masses", "neck dissection", "head and neck"],
  "head cancer": ["head and neck cancers", "head and neck oncology"],
  "neck cancer": ["head and neck cancers", "neck dissection", "neck metastasis"],
  "facial surgery": ["facial reconstruction", "facial plastic", "rhinoplasty"],
  "scar": ["scars", "scar revision", "keloid excision"],

  /* ── General / Actions ───────────────────────────────── */
  "appointment": ["request an appointment", "book appointment", "schedule"],
  "book": ["request an appointment", "book appointment", "appointment"],
  "schedule": ["doctor schedule", "appointment", "office hours"],
  "cost": ["costs", "insurance", "pricing"],
  "price": ["costs", "insurance", "pricing"],
  "insurance": ["costs", "insurance"],
  "emergency": ["emergency", "urgent", "after-hours"],
  "urgent": ["emergency", "urgent", "immediate care"],
  "location": ["EPHA Building", "Addis Ababa", "Kebena", "address"],
  "address": ["EPHA Building", "Addis Ababa", "Kebena", "location"],
  "directions": ["EPHA Building", "Addis Ababa", "Google Maps", "location"],
  "phone": ["phone numbers", "+251 940 671 111", "call"],
  "call": ["phone numbers", "+251 940 671 111", "contact"],
  "email": ["info@oasisentcenter.com", "email address"],
  "hours": ["office hours", "8:00 AM", "Monday", "Saturday"],
  "open": ["office hours", "8:00 AM", "Monday", "Saturday"],
  "when": ["office hours", "schedule", "Monday"],
  "where": ["location", "EPHA Building", "Addis Ababa", "Kebena"],
};

/**
 * Expand a user query with synonyms.
 * Returns the original query with additional matching terms appended.
 */
export function expandQuery(query: string): string {
  const lower = query.toLowerCase().trim();
  const expansions = new Set<string>();

  // Check multi-word keys first (longest match wins)
  const sortedKeys = Object.keys(synonymMap).sort(
    (a, b) => b.length - a.length,
  );

  for (const key of sortedKeys) {
    if (lower.includes(key)) {
      for (const synonym of synonymMap[key]) {
        expansions.add(synonym);
      }
    }
  }

  if (expansions.size === 0) return query;
  return `${query} ${[...expansions].join(" ")}`;
}
