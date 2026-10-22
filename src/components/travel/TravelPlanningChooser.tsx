import Link from "next/link";
type Intent = "honeymoon" | "proposal" | "romantic" | "overview";
const guidance = {
  honeymoon: [
    ["Recovering after a wedding", "Choose one comfortable base and leave arrival day free. Compare an easy airport transfer with a remote stay before paying for extra seclusion."],
    ["Different travel preferences", "Each partner picks one must-have and one thing to avoid. Compare a beach-focused stay with a city or inland split rather than choosing from photographs alone."],
    ["A limited number of nights", "Count door-to-door travel days separately. A shorter route with fewer hotel changes can give you more time together than a longer destination checklist."]
  ],
  proposal: [
    ["Privacy or an audience", "Discuss marriage first and choose a setting your partner would welcome. A public viewpoint may be scenic without being private or reservable."],
    ["A weather-dependent moment", "Confirm a covered alternative, a supplier contact and the last point at which you can change plans. Keep the proposal separate from a tight arrival connection."],
    ["Photography and decorations", "Ask the venue about permission, access and setup time. Clarify who removes decorations and whether other visitors may be present."]
  ],
  romantic: [
    ["Time together without a schedule", "Choose a base with meals and walks you both enjoy nearby. Check the exact room category, noise and privacy instead of relying on a destination's romantic reputation."],
    ["A shared activity", "Choose one experience you both want and build a relaxed day around it. Ask about accessibility, equipment and cancellation before booking."],
    ["A celebration evening", "Reserve the meal or activity after checking transport and timing. Keep a simpler backup that still feels special if conditions change."]
  ],
  overview: [
    ["Planning a honeymoon", "Start with your available nights, recovery time after the wedding and total spending limit. Then compare the honeymoon guides."],
    ["Planning a proposal trip", "Start with your partner's preferences and the venue's permissions, then arrange a weather backup before booking suppliers."],
    ["Planning a romantic break", "Start with an activity or pace you both enjoy. A well-chosen nearby stay can work better than a long journey squeezed into a weekend."]
  ]
};
export default function TravelPlanningChooser({ intent = "overview" }: { intent?: Intent }) {
  return <section className="bg-[#fff8fb] px-5 py-12 sm:py-16 text-slate-800"><div className="mx-auto max-w-6xl">
    <h2 className="text-2xl sm:text-4xl font-bold text-slate-950">Shortlist a trip around your priorities</h2>
    <p className="mt-4 max-w-3xl leading-8">Choose the trade-offs you can live with before comparing hotels. These are planning prompts, not rankings based on traveller reviews.</p>
    <div className="mt-7 grid gap-5 md:grid-cols-3">{guidance[intent].map(([title, text]) => <article key={title} className="rounded-2xl border border-rose-100 bg-white p-6"><h3 className="text-lg font-semibold text-slate-950">{title}</h3><p className="mt-3 text-sm leading-7">{text}</p></article>)}</div>
    <h3 className="mt-8 text-xl font-semibold">Comparing two options?</h3><nav aria-label="Destination comparisons" className="mt-4 flex flex-wrap gap-3">{["maldives-vs-bali", "goa-vs-maldives", "paris-vs-santorini", "kashmir-vs-manali"].map((slug) => <Link key={slug} href={`/compare/${slug}`} className="inline-flex min-h-11 items-center rounded-full border border-rose-200 bg-white px-4 py-2 text-sm capitalize text-rose-800 hover:bg-rose-50">{slug.replaceAll("-", " ")}</Link>)}</nav>
    <p className="mt-6 max-w-4xl text-sm leading-7">Budget ranges are indicative and may use different trip assumptions. Ask for the total for your exact dates, number of travellers, room type, meals, taxes and transfers. Confirm current entry rules with official sources and venue availability directly; neither weather nor a particular experience is guaranteed.</p>
  </div></section>;
}
