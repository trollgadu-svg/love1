import type { ProposalSpeech } from "./romanticProposalSpeeches";
import { romanticProposalSpeeches } from "./romanticProposalSpeeches";
import { shortSpeeches } from "./shortSpeeches";
import { classicSpeeches } from "./classicSpeeches";
import { deepSpeeches } from "./deepSpeeches";
import { luxurySpeeches } from "./luxurySpeeches";
import { beachSpeeches } from "./beachSpeeches";
import { longDistanceSpeeches } from "./longDistanceSpeeches";
import { soulmateSpeeches } from "./soulmateSpeeches";
import { foreverSpeeches } from "./foreverSpeeches";

export { romanticProposalSpeeches };
export type { ProposalSpeech, SpeechCategory, SpeechCategoryInfo } from "./romanticProposalSpeeches";
export { speechCategories } from "./romanticProposalSpeeches";

export const allProposalSpeeches: ProposalSpeech[] = [
  ...shortSpeeches,
  ...classicSpeeches,
  ...deepSpeeches,
  ...luxurySpeeches,
  ...beachSpeeches,
  ...longDistanceSpeeches,
  ...soulmateSpeeches,
  ...foreverSpeeches,
];

export const totalSpeeches = allProposalSpeeches.length;