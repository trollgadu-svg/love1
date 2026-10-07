/**
 * LoveVerse - Relationship Advice Hub
 * Article registry only.
 *
 * Article content lives in `./content/**`. Keep this file as a thin,
 * explicit source-of-truth list so routes, SEO, and derived data can be
 * audited without maintaining large embedded article objects here.
 */

import type { Article } from "../types";
import relationshipRedFlags from "./content/red-flags/relationship-red-flags";
import greenFlagsHealthyRelationship from "./content/green-flags/green-flags-healthy-relationship";
import rebuildingTrustAfterBetrayal from "./content/trust/rebuilding-trust-after-betrayal";
import howToCommunicateBetter from "./content/communication/how-to-communicate-better-in-a-relationship";
import howToResolveConflict from "./content/conflict-resolution/how-to-resolve-conflict";
import howToFixRelationship from "./content/problem-solving/how-to-fix-a-relationship";
import signsOfUnhealthyRelationship from "./content/relationship-health/signs-of-unhealthy-relationship";
import howToKeepRelationshipStrong from "./content/maintenance/how-to-keep-a-relationship-strong";
import firstDateQuestions from "./content/first-date/first-date-questions";
import howToPlanFirstDate from "./content/first-date/how-to-plan-a-first-date";
import howToKnowIfSomeoneLovesYou from "./content/love-signs/how-to-know-if-someone-loves-you";
import signsHeLikesYou from "./content/love-signs/signs-he-likes-you";
import signsSheLikesYou from "./content/love-signs/signs-she-likes-you";
import howToBuildTrust from "./content/trust/how-to-build-trust-in-a-relationship";

/* Phase 6 - New Pillar Articles */
import howToFlirt from "./content/dating-tips/how-to-flirt";
import howToTalkToYourCrush from "./content/dating-tips/how-to-talk-to-your-crush";
import signsSomeoneIsLosingInterest from "./content/love-signs/signs-someone-is-losing-interest";
import howToBuildEmotionalIntimacy from "./content/emotional-intimacy/how-to-build-emotional-intimacy";
import healthyRelationshipBoundaries from "./content/boundaries/healthy-relationship-boundaries";
import whyRelationshipsFail from "./content/communication/why-relationships-fail";
import datingTipsForIntroverts from "./content/dating-tips/dating-tips-for-introverts";
import relationshipAnxiety from "./content/trust/relationship-anxiety";
import howToStopOverthinkingInARelationship from "./content/trust/how-to-stop-overthinking-in-a-relationship";

/* Phase 7 — New Pillar Articles */
import howToStrengthenARelationship from "./content/communication/how-to-strengthen-a-relationship";
import loveLanguages from "./content/emotional-intimacy/love-languages";

/* Phase 8 — New Pillar Articles */
import howToKnowIfSomeoneIsYourSoulmate from "./content/love-signs/how-to-know-if-someone-is-your-soulmate";
import healthyRelationshipChecklist from "./content/relationship-health/healthy-relationship-checklist";
import signsOfAToxicRelationship from "./content/red-flags/signs-of-a-toxic-relationship";

/* Phase 9 — Premium Pillar Articles (July 2026) */
import howToSaveARelationship from "./content/communication/how-to-save-a-relationship";
import howToGetOverABreakup from "./content/breakups/how-to-get-over-a-breakup";
import howToKnowIfYouAreInLove from "./content/love-signs/how-to-know-if-you-are-in-love";
import howToApologize from "./content/trust/how-to-apologize";
import howToStopFighting from "./content/communication/how-to-stop-fighting";

/* Phase 10 — Premium Pillar Articles (July 2026) */
import isMyRelationshipHealthy from "./content/healthy-relationships/is-my-relationship-healthy";
import howToBuildTrustModule from "./content/trust/how-to-build-trust";
import howToMakeSomeoneFeelLoved from "./content/emotional-intimacy/how-to-make-someone-feel-loved";
import relationshipGoals from "./content/healthy-relationships/relationship-goals";
import howToBeABetterPartner from "./content/communication/how-to-be-a-better-partner";

/* Phase 11 — Premium Pillar Articles (July 2026) */
import howToDealWithJealousy from "./content/trust/how-to-deal-with-jealousy-in-a-relationship";

/* Phase 12 — Premium Pillar Articles (July 2026) */
import firstDateTips from "./content/dating-tips/first-date-tips";

/* Phase 13 — Premium Pillar Articles (July 2026) */
import whatToTalkAboutOnAFIrstDate from "./content/dating-tips/what-to-talk-about-on-a-first-date";

/* Phase 14 — Premium Pillar Articles (July 2026) */
import noContactRule from "./content/breakups/no-contact-rule";

/* Phase 4 — Expanded pillar articles (consolidated stubs, October 2026) */
import firstRelationshipAdvice from "./content/first-relationships/first-relationship-advice";
import marriageAdviceForLastingLove from "./content/marriage/marriage-advice-for-lasting-love";
import familyRelationshipsForCouples from "./content/family-relationships/family-relationships-for-couples";
import selfLoveInRelationships from "./content/self-love/self-love-in-relationships";
import longDistanceRelationshipAdvice from "./content/long-distance/long-distance-relationship-advice";

export const articles: Article[] = [
  relationshipRedFlags,
  greenFlagsHealthyRelationship,
  rebuildingTrustAfterBetrayal,
  howToCommunicateBetter,
  howToResolveConflict,
  howToFixRelationship,
  signsOfUnhealthyRelationship,
  howToKeepRelationshipStrong,
  howToKnowIfSomeoneLovesYou,
  signsHeLikesYou,
  signsSheLikesYou,
  howToBuildTrust,
  firstDateQuestions,
  howToPlanFirstDate,
  howToFlirt,
  howToTalkToYourCrush,
  signsSomeoneIsLosingInterest,
  howToBuildEmotionalIntimacy,
  healthyRelationshipBoundaries,
  whyRelationshipsFail,
  datingTipsForIntroverts,
  relationshipAnxiety,
howToStopOverthinkingInARelationship,
  howToStrengthenARelationship,
  loveLanguages,
  howToKnowIfSomeoneIsYourSoulmate,
  healthyRelationshipChecklist,
  signsOfAToxicRelationship,
  /* Phase 9 */
  howToSaveARelationship,
  howToGetOverABreakup,
  howToKnowIfYouAreInLove,
  howToApologize,
  howToStopFighting,
  /* Phase 10 */
  isMyRelationshipHealthy,
  howToBuildTrustModule,
  howToMakeSomeoneFeelLoved,
  relationshipGoals,
  howToBeABetterPartner,
  /* Phase 11 */
  howToDealWithJealousy,
  /* Phase 12 */
  firstDateTips,
  /* Phase 13 */
  whatToTalkAboutOnAFIrstDate,
  /* Phase 14 */
  noContactRule,
  /* Phase 4 — expanded pillars */
  firstRelationshipAdvice,
  marriageAdviceForLastingLove,
  familyRelationshipsForCouples,
  selfLoveInRelationships,
  longDistanceRelationshipAdvice,
];

