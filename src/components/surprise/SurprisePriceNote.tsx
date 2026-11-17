import { surprisePlanPrice } from "@/lib/surprise-enquiry";

export function SurpriseUsdPrice({ plan }: { plan: string }) {
  const price = surprisePlanPrice(plan);
  // Indicative conversion only: rounded INR 94/USD reference, 17 November 2026.
  return price ? <span className="mt-2 block text-base font-normal">(approx. US ${ (price / 94).toFixed(2) })</span> : null;
}

export default function SurprisePriceNote() {
  return <p className="mx-auto mt-5 max-w-2xl text-center text-sm leading-7">Prices are in Indian rupees (INR). US dollar amounts in brackets are estimates using ₹94 per US $1, dated November 17, 2026. The final conversion and any payment fees may differ. Confirm delivery, hosting duration, revisions and any custom extras before ordering.</p>;
}
