import Link from "next/link";
import { surprisePrices } from "@/lib/surprise-enquiry";

export default function SurpriseLeadCTA({ proposal = false }: { proposal?: boolean }) {
  return <aside className="mx-auto my-12 max-w-5xl rounded-3xl border border-rose-200 bg-rose-50 p-6 text-slate-800 sm:p-9" aria-label="Personalized digital surprise">
    <h2 className="text-2xl font-bold text-slate-950">{proposal ? "Add a personal digital reveal to your proposal" : "Add a digital reveal to your surprise box"}</h2>
    <p className="mt-4 leading-8">{proposal ? "Pair your proposal plan with a page of shared memories and a message in your own words. Explore the demo, then discuss your date, style and preview with the team. The website service does not arrange the venue, ring or photographer." : "Place a QR code or a short link inside the box so your recipient can open a page of photos and a personal letter. Review the birthday and anniversary demos, and confirm the finished link before printing a card. Physical gifts and shipping are separate."}</p>
    <p className="mt-3 text-sm leading-7">Digital surprise packages start at ₹{surprisePrices.Essential}. Confirm delivery and hosting details before ordering.</p>
    <Link href={proposal ? "/proposal-surprise" : "/create-surprise-page"} className="mt-5 inline-flex min-h-12 items-center rounded-full bg-rose-700 px-6 py-3 font-semibold text-white hover:bg-rose-800">{proposal ? "Explore the proposal website" : "Explore digital surprise packages"}</Link>
  </aside>;
}
