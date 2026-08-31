// Shared configuration for the Create Your Surprise master page.
// Instagram URL is sourced from the global footer configuration.
export const BASE_URL = "https://www.myloveverse.com";
export const CREATE_SURPRISE_URL = `${BASE_URL}/create-surprise-page`;
export const INSTAGRAM_URL = "https://www.instagram.com/myloveverseofficial/";

export const PRIMARY_CTA = "Start Creating";
export const SECONDARY_CTA = "Explore Experiences";

export const INTERNAL_LINKS = {
  birthdaySurprise: "/birthday-surprise",
  anniversarySurprise: "/anniversary-surprise",
  proposalSurprise: "/proposal-surprise",
  createSurprise: "/create-surprise-page",
} as const;