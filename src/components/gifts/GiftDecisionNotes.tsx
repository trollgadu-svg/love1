type GiftNote = [string, string, string];
const notes: Record<string, GiftNote> = {
  "anniversary-gifts": [
    "Choose a gift around a memory, not just a milestone number",
    "For a printed photo book, pick a few moments your partner would enjoy revisiting and add your own captions. For a shared experience, check both calendars before booking. A traditional material can be a theme without becoming an obligation.",
    "Check the final layout, names and anniversary date before approving production. Compare delivery time with the actual celebration and keep a handwritten note ready if the item arrives later."
  ],
  "apology-gifts": [
    "An apology needs more than a purchase",
    "If you missed an important event, acknowledge the hurt and explain the practical change you will make before offering a gift. Choose a modest gesture only if the recipient welcomes it. An expensive surprise can create pressure when someone wants space.",
    "Do not send repeated deliveries after a request for no contact. A gift does not buy forgiveness, replace repair or settle a boundary disagreement."
  ],
  "birthday-gifts": [
    "Choose for the birthday they want",
    "Ask whether the recipient prefers a private evening, an activity or a useful item. A surprise party is a poor substitute for a quiet day they explicitly requested. Use something they already enjoy as the starting point.",
    "For clothing, check size and exchange terms. For tickets, check dates and accessibility. Keep a gift receipt when possible rather than assuming an uncertain choice must be kept."
  ],
  "christmas-gifts": [
    "Plan the handover as well as the present",
    "Agree a comfortable spending range when exchanging gifts. For someone travelling over the holidays, a fragile or bulky item may be less useful than a small gift, a local experience or a present delivered after they return.",
    "Check holiday dispatch deadlines, the extended return window if offered, and whether gift wrapping hides the contents. Do not assume a displayed delivery estimate is guaranteed."
  ],
  "experience-gifts": [
    "Check whether the experience is usable",
    "A cooking class works best when both people enjoy participating and the menu fits their dietary needs. A spa day needs a convenient location and comfortable treatment choices. The value is time they want to spend, not the number of inclusions.",
    "Confirm voucher expiry, booking restrictions, rescheduling fees, accessibility and whether the price covers one or two people. Ask who pays for transport and any required equipment."
  ],
  "gifts-for-boyfriend": [
    "Start with an interest he has actually mentioned",
    "If he cooks often, an item that solves a problem in his kitchen may be more useful than a novelty labelled for boyfriends. For a hobby you do not know well, ask for a shortlist instead of buying an expensive specialist item blindly.",
    "Check model compatibility, size, existing equipment and return terms. Add a note explaining the detail you noticed; avoid assuming every boyfriend wants the same style of gift."
  ],
  "gifts-for-girlfriend": [
    "Use her preferences rather than a gift stereotype",
    "Choose a detail she has shared, such as a favourite author or an outing she wants to try. Jewellery, flowers and beauty products are only suitable when they fit her taste, routines and comfort, not simply because the recipient is a girlfriend.",
    "Check metal sensitivities, fragrance preferences and sizing where relevant. Ask before booking a public surprise, and include an exchange option for a choice you cannot verify."
  ],
  "gifts-for-husband": [
    "Distinguish a personal gift from a household purchase",
    "A useful appliance may be welcome if he has asked for it, but shared chores are not automatically a personal interest. Choose something for his own time or plan an activity he enjoys without giving him all the organising work.",
    "Check whether the gift needs accessories, subscriptions or installation. Include those costs in the budget and confirm that the item works with equipment he already owns."
  ],
  "gifts-for-wife": [
    "Make the gift fit her own time and interests",
    "A relaxing experience is easier to enjoy when the booking, travel and any household arrangements are already considered. Ask which date works and what she would find restorative rather than assuming a particular activity suits everyone.",
    "For a physical gift, check her existing preferences and the exchange policy. Avoid turning the occasion into an expectation that she must organise or use the gift in a particular way."
  ],
  "long-distance-gifts": [
    "Check the destination before ordering",
    "For someone in another country, a local retailer may simplify delivery and returns. A shared digital activity can work well when you agree a time across both time zones and choose something neither person needs special equipment to access.",
    "Check the complete address privately, customs restrictions, import charges and delivery estimates. Do not expose an address on a public gift page or send an unexpected parcel to a workplace without asking."
  ],
  "luxury-romantic-gifts": [
    "Verify the item behind the luxury label",
    "Compare craftsmanship, materials, provenance and aftercare rather than using a high price as the reason to buy. A recognisable brand can still be the wrong choice if the recipient would prefer a different style or a less conspicuous gift.",
    "Buy through a seller whose authenticity, warranty and returns you can verify. Confirm insurance and delivery requirements for a valuable parcel, and avoid stretching a shared budget for a surprise."
  ],
  "personalized-romantic-gifts": [
    "Approve the personal details before production",
    "Prepare the exact spelling, date and image crop in one message to the maker. A private joke can make an engraving meaningful, but check that the recipient would be comfortable showing it to other people.",
    "Ask for a proof, a production deadline and the policy for errors or damage. Personalised items can have different return terms; confirm them before you approve the design."
  ],
  "proposal-gifts": [
    "Keep the gift separate from the answer",
    "A proposal gift should support a conversation about your future that you have already had. A letter or modest keepsake can mark the moment without making the other person feel indebted or watched.",
    "Check ring sizing and exchange options if relevant. Obtain permission for venue decorations and photography, and plan a private alternative if your partner dislikes public attention."
  ],
  "romantic-surprise-box-ideas": [
    "Build a box that travels well",
    "Choose a small number of items around one shared memory or activity. A note explaining each choice can be more personal than filling the box with unrelated objects. Keep food separate from scented products.",
    "Check allergies, freshness, breakage risk and shipping restrictions. Do not pack batteries, liquids or perishable items without confirming the carrier rules and delivery time."
  ],
  "soulmate-gifts": [
    "Explain the meaning instead of promising destiny",
    "Use the idea of a soulmate as a personal expression, not proof about a relationship. A map of a meaningful place, a letter about ordinary life together or a shared activity can carry the message without needing a compatibility score.",
    "Ask whether the recipient likes public romantic labels and personalised objects. Check permissions for photographs and private details before putting them on a shareable page or engraved item."
  ],
  "valentines-day-gifts": [
    "Agree the scale of the occasion",
    "Ask whether you both want to exchange gifts, plan a date or keep the day simple. A new relationship may call for a small, low-pressure gesture; a long relationship still benefits from checking current preferences.",
    "Confirm the actual restaurant or delivery slot instead of relying on a seasonal promotion. Have an alternative you would both enjoy if flowers, tickets or a reservation are unavailable."
  ],
  "wedding-gifts": [
    "Check the registry and the couple's living situation",
    "Start with the couple's stated preferences. If they are moving or travelling after the wedding, a large physical item may create work. A shared household purchase should fit both people, rather than only the guest's taste.",
    "Check whether another guest is coordinating the same gift, include a gift receipt, and confirm the delivery address privately. Avoid sending a costly item to an unattended venue."
  ]
};
export default function GiftDecisionNotes({ category }: { category: string }) {
  const cap = category.startsWith("under-") ? Number(category.slice(6)) : null;
  const note: GiftNote | undefined = cap ? [
    `Keep the final cost within your ${cap.toLocaleString("en-IN")} rupee budget`,
    "Compare the checkout total, including delivery, wrapping and personalisation. A low item price can become a different budget once extras are added. Prefer one well-chosen item with a personal note over several fillers the recipient will not use.",
    "Before ordering, check materials, size, seller details and return costs. Product prices and currency conversions can change; the guide is an idea shortlist, not a promise that a particular item is available at the stated price."
  ] : notes[category];
  if (!note) return null;
  return <section className="bg-[#fffaf7] px-5 py-12 text-slate-800"><div className="mx-auto max-w-5xl rounded-2xl border border-rose-100 bg-white p-6 sm:p-9">
    <h2 className="text-2xl sm:text-3xl font-semibold text-slate-950 mb-5">{note[0]}</h2>
    <p className="text-base leading-8">{note[1]}</p><h3 className="mt-6 mb-3 text-lg font-semibold">Before you order</h3><p className="text-base leading-8">{note[2]}</p>
  </div></section>;
}
