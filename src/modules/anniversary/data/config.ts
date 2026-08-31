// Shared configuration for the Anniversary Surprise page.
// The Instagram URL is sourced from the global footer configuration
// (src/components/landing/Footer.tsx => https://www.instagram.com/myloveverseofficial/).

export const BASE_URL = "https://www.myloveverse.com";
export const ANNI_URL = `${BASE_URL}/anniversary-surprise`;
export const INSTAGRAM_URL = "https://www.instagram.com/myloveverseofficial/";

export const PRIMARY_CTA = "Create Your Anniversary Surprise";
export const SECONDARY_CTA = "Explore The Experience";

// Internal LoveVerse routes used for contextual linking.
export const INTERNAL_LINKS = {
  birthdaySurprise: `${BASE_URL}/birthday-surprise`,
  proposalSurprise: `${BASE_URL}/proposal-surprise`,
  loveStories: `${BASE_URL}/love-stories`,
  loveLetters: `${BASE_URL}/love-letters`,
  relationshipAdvice: `${BASE_URL}/relationship-advice`,
  anniversaryGifts: `${BASE_URL}/gifts/anniversary-gifts`,
  contact: `${BASE_URL}/contact`,
} as const;