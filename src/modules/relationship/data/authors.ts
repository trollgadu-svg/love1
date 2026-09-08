/**
 * LoveVerse — Relationship Advice Hub
 * Author registry. Authors power E-E-A-T signals, author cards, and
 * author schema across every article.
 *
 * Attribution policy (2026):
 * LoveVerse's relationship articles are written and reviewed by the
 * LoveVerse Editorial Team. We do not claim individual expert credentials
 * (therapist, coach, psychologist, etc.) that we cannot verify, and we do not
 * fabricate authors. Where an article cites research, clinical frameworks, or
 * published sources, the citations are listed on the article and reviewed by
 * the editorial team before publication.
 *
 * Keep this registry honest: no invented degrees, licenses, or personas.
 */
import type { Author } from "../types";

export const authors: Record<string, Author> = {
  editorial: {
    id: "loveverse-editorial-team",
    name: "LoveVerse Editorial Team",
    title: "Relationship Editorial Team",
    credentials: "",
    bio: "The LoveVerse Editorial Team researches, writes, and reviews every relationship guide on this site. Our content is informational and educational: we synthesize widely published relationship frameworks (including attachment theory and Gottman research) into practical, plain-language guidance. We do not provide therapy, counseling, or medical advice, and our articles are not a substitute for care from a qualified professional.",
    avatar: "",
    expertise: [
      "Communication",
      "Trust & Repair",
      "Conflict Resolution",
      "Dating & Intimacy",
      "Relationship Health",
    ],
    socialLinks: {
      website: "https://www.myloveverse.com/about",
    },
  },
};

/**
 * Resolve an author by id.
 *
 * Historical content files pass legacy author ids (e.g. "dr-elena-rivera",
 * "marcus-bennett", "sophia-laurent", "elena-rodriguez"). All of them resolve
 * to the single honest editorial attribution above so no page ever displays a
 * fabricated contributor.
 */
export function getAuthor(_id: string): Author {
  return authors.editorial;
}

export const allAuthors: Author[] = Object.values(authors);
