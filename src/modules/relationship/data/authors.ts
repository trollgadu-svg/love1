/**
 * LoveVerse — Relationship Advice Hub
 * Author registry. Authors power E-E-A-T signals, author cards, and
 * Person / author schema across every article.
 */

import type { Author } from "../types";

export const authors: Record<string, Author> = {
  "dr-elena-rivera": {
    id: "dr-elena-rivera",
    name: "Dr. Elena Rivera",
    title: "Licensed Marriage & Family Therapist (LMFT)",
    credentials: "PhD in Clinical Psychology · LMFT",
    bio: "Dr. Elena Rivera is a licensed marriage and family therapist with over 15 years of clinical experience helping couples rebuild trust, communicate with intention, and recognise unhealthy patterns early. She blends evidence-based therapy with compassionate, real-world guidance.",
    avatar:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=400&auto=format&fit=crop",
    expertise: [
      "Couples Therapy",
      "Communication",
      "Trust & Repair",
      "Conflict Resolution",
    ],
    yearsExperience: 15,
    socialLinks: {
      linkedin: "https://www.linkedin.com/company/myloveverse",
      website: "https://www.myloveverse.com/about",
    },
  },
  "marcus-bennett": {
    id: "marcus-bennett",
    name: "Marcus Bennett",
    title: "Certified Relationship Coach",
    credentials: "ICF-Certified Coach · Attachment Specialist",
    bio: "Marcus Bennett is a certified relationship coach specialising in attachment theory, modern dating, and emotional intimacy. He has coached thousands of singles and couples toward secure, fulfilling relationships through practical, judgement-free frameworks.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    expertise: [
      "Attachment Styles",
      "Dating",
      "Emotional Intimacy",
      "Self Love",
    ],
    yearsExperience: 12,
    socialLinks: {
      instagram: "https://instagram.com/myloveverseofficial",
      website: "https://www.myloveverse.com/about",
    },
  },
  "sophia-laurent": {
    id: "sophia-laurent",
    name: "Sophia Laurent",
    title: "Relationship Writer & Editor",
    credentials: "MA in Counselling Psychology",
    bio: "Sophia Laurent is a relationship writer and editor with a background in counselling psychology. She translates research on boundaries, breakups, and long-distance love into warm, actionable guidance that readers can use the same day.",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop",
    expertise: [
      "Boundaries",
      "Breakups",
      "Long Distance",
      "Family Relationships",
    ],
    yearsExperience: 9,
    socialLinks: {
      twitter: "https://twitter.com/myloveverse",
      website: "https://www.myloveverse.com/about",
    },
  },
};

/** Resolve an author by id, falling back to the lead therapist. */
export function getAuthor(id: string): Author {
  return authors[id] ?? authors["dr-elena-rivera"];
}

export const allAuthors: Author[] = Object.values(authors);
