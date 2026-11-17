export const surprisePrices = {
  Essential: 399,
  Premium: 799,
  Signature: 1199,
} as const;

export const surprisePlans = ["Essential", "Basic", "Premium", "Signature", "Luxury", "Custom"] as const;
export const surpriseOccasions = ["birthday", "anniversary", "proposal", "other"] as const;
export type SurpriseOccasion = (typeof surpriseOccasions)[number];

export function surprisePlanPrice(plan: string): number | undefined {
  if (plan === "Basic") return surprisePrices.Essential;
  if (plan === "Luxury") return surprisePrices.Signature;
  return surprisePrices[plan as keyof typeof surprisePrices];
}

export function surpriseEnquiryHref(occasion: SurpriseOccasion = "other", plan = "", source = "") {
  const params = new URLSearchParams({ occasion });
  if (plan) params.set("plan", plan);
  if (source) params.set("source", source);
  return `/contact?${params.toString()}#surprise-enquiry`;
}
