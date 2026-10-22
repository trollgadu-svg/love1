const checks = {
  beach: "Ask who manages the beach and what is permitted: an attractive stretch of sand is not automatically reservable. Check tides, wind, safe access and cleanup requirements with the venue or operator. Use a covered backup rather than depending on a particular sunset.",
  adventure: "Keep the activity within both partners' comfort and ability. Discuss conditions and equipment with a qualified activity provider, secure the ring during movement, and place the proposal at a safe stopping point where neither person has to manage a hazard while responding.",
  destination: "Confirm passports, entry requirements and the actual travel connections before paying for a setup. Ask the venue about photography, decorations and exclusive use in writing. Leave the arrival day flexible and price a backup if transport or weather changes.",
  romantic: "Choose details from your shared life instead of copying a large production. Confirm whether the setting is private, check accessibility and food preferences, and keep a simple alternative that still feels personal if a supplier cancels.",
  surprise: "Keep the timing or presentation a surprise, not the question of whether you both want marriage. Ask a trusted helper to manage logistics without sharing private details widely. Avoid a crowd, livestream or hidden audience unless your partner would welcome it."
};
export default function ProposalReadiness({ category }: { category: string }) {
  const detail = checks[category as keyof typeof checks] ?? checks.romantic;
  return <section className="mx-auto max-w-6xl my-10 rounded-2xl border border-rose-100 bg-[#fff8fb] p-6 sm:p-9 text-slate-800"><h2 className="text-2xl font-semibold text-slate-950 mb-4">Before you commit to the setup</h2><p className="leading-8">{detail}</p><p className="mt-4 text-sm leading-7">A proposal idea is inspiration, not a confirmed venue package. Agree a realistic total, written supplier terms and a backup. Give your partner time and freedom to respond; the cost or size of the occasion should not create pressure.</p></section>;
}
