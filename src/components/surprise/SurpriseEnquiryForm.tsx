"use client";

import Link from "next/link";
import { Suspense, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { surpriseOccasions, surprisePlans, surprisePlanPrice } from "@/lib/surprise-enquiry";
import { exampleHref, surpriseExamples } from "@/modules/surprise-examples/data";

const supportEmail = "loveverse.support@gmail.com";
const fieldClass = "mt-2 w-full rounded-xl border border-rose-200 bg-white p-3 text-slate-900 focus:outline-2 focus:outline-rose-700";

function EnquiryFields({ occasion = "", plan = "", source = "direct", template = "", disabled = false }: { occasion?: string; plan?: string; source?: string; template?: string; disabled?: boolean }) {
  const [draft, setDraft] = useState<{ text: string; href: string } | null>(null);
  const [copyStatus, setCopyStatus] = useState("");

  function prepareEnquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const selectedOccasion = String(values.get("occasion"));
    const selectedPlan = String(values.get("plan"));
    const price = surprisePlanPrice(selectedPlan);
    const text = [
      "Hello LoveVerse, I'd like to discuss a digital surprise website.",
      `Occasion: ${selectedOccasion}`,
      ...(template ? [`Example style: ${surpriseExamples.find(example => example.slug === template)?.name}`] : []),
      `Package: ${selectedPlan || "Please help me choose"}${price ? ` (INR ${price})` : ""}`,
      `Requested reveal date: ${values.get("date")}`,
      `Recipient's time zone: ${values.get("timezone")}`,
      `Brief: ${values.get("message") || "I'd like help planning the details."}`,
      "Please confirm availability, the final quote, preview/revision process, hosting duration and privacy options before I order.",
      `Page: https://www.myloveverse.com/${source === "home" ? "" : source === "direct" ? "contact" : source}`,
    ].join("\n\n");
    setDraft({ text, href: `mailto:${supportEmail}?subject=${encodeURIComponent(`Digital ${selectedOccasion} surprise enquiry`)}&body=${encodeURIComponent(text)}` });
    setCopyStatus("");
  }

  function trackEmailIntent() {
    // Record email intent only, never a confirmed lead or the personal brief.
    try {
      if (localStorage.getItem("loveverse-analytics-consent-v1") !== "accepted") return;
      const analyticsWindow = window as Window & { gtag?: (command: string, event: string, params: Record<string, string>) => void };
      analyticsWindow.gtag?.("event", "surprise_enquiry_email_opened", { source });
    } catch { /* Email remains available when storage or analytics is blocked. */ }
  }

  const availablePlans = occasion === "birthday" ? surprisePlans.filter(value => value !== "Essential" && value !== "Signature") : surprisePlans.filter(value => value !== "Basic" && value !== "Luxury");

  return <>
    {template && <p className="mt-5 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-slate-800">Example style: <strong>{surpriseExamples.find(example => example.slug === template)?.name}</strong>. We’ll include this starting point in your enquiry.</p>}
    <form onSubmit={prepareEnquiry} onChange={() => setDraft(null)} className="mt-7 grid gap-5 sm:grid-cols-2">
      <label className="font-medium">Occasion <span aria-hidden="true">*</span>
        <select name="occasion" defaultValue={occasion} required className={fieldClass}>
          <option value="" disabled>Choose an occasion</option>
          {surpriseOccasions.map(value => <option key={value} value={value}>{value.charAt(0).toUpperCase() + value.slice(1)}</option>)}
        </select>
      </label>
      <label className="font-medium">Package
        <select name="plan" defaultValue={plan} className={fieldClass}>
          <option value="">Help me choose</option>
          {availablePlans.map(value => <option key={value} value={value}>{value}{surprisePlanPrice(value) ? ` — ₹${surprisePlanPrice(value)?.toLocaleString("en-IN")}` : " — quote on request"}</option>)}
        </select>
      </label>
      <label className="font-medium">Requested reveal date <span aria-hidden="true">*</span><input type="date" name="date" required className={fieldClass} /></label>
      <label className="font-medium">Recipient&apos;s time zone <span aria-hidden="true">*</span><input name="timezone" required maxLength={80} placeholder="e.g. New York (Eastern) or India (IST)" className={fieldClass} /></label>
      <label className="font-medium sm:col-span-2">What would you like to create?<textarea name="message" rows={4} maxLength={700} placeholder="Who is it for? What style, memories or features would make it personal?" className={fieldClass} /></label>
      <p className="text-sm leading-7 sm:col-span-2">Required fields are marked *. Please leave out passwords, private photos and payment details. Your brief stays in this browser until you choose to email it. Read our <Link href="/privacy-policy" className="underline">Privacy Policy</Link>.</p>
      <button type="submit" disabled={disabled} className="min-h-12 rounded-full bg-rose-700 px-6 py-3 font-semibold text-white hover:bg-rose-800 disabled:opacity-60 sm:col-span-2">{disabled ? "Loading enquiry form…" : "Prepare my enquiry"}</button>
    </form>
    {draft && <div role="status" className="mt-6 rounded-2xl border border-rose-200 bg-white p-5">
      <h3 className="text-xl font-semibold">Your enquiry is ready to email</h3>
      <p className="mt-3 text-sm leading-7">Open the draft in your email app, review it and send it. Nothing has been sent yet. If your email app does not open, copy the brief and email {supportEmail}. We aim to reply within 1–2 business days; a requested date is subject to confirmation.</p>
      <label className="mt-4 block text-sm font-medium">Your brief<textarea readOnly value={draft.text} rows={9} className={fieldClass} /></label>
      <div className="mt-4 flex flex-wrap gap-3">
        <a href={draft.href} onClick={trackEmailIntent} className="rounded-full bg-rose-700 px-5 py-3 font-semibold text-white">Open email draft</a>
        <button type="button" className="rounded-full border border-rose-300 px-5 py-3 font-semibold" onClick={async () => {
          try { await navigator.clipboard.writeText(draft.text); setCopyStatus("Brief copied. Paste it into an email to LoveVerse."); }
          catch { setCopyStatus("Select and copy the brief above, then paste it into your email."); }
        }}>Copy brief</button>
      </div><p aria-live="polite" className="mt-3 text-sm">{copyStatus}</p>
    </div>}
  </>;
}

function PrefilledEnquiry() {
  const params = useSearchParams();
  const occasion = surpriseOccasions.find(value => value === params.get("occasion")) || "";
  const plan = surprisePlans.find(value => value === params.get("plan")) || "";
  const allowedSources = ["home", "create-surprise-page", "birthday-surprise", "anniversary-surprise", "proposal-surprise", "contact-us-surprise", ...surpriseExamples.map(example => exampleHref(example.slug).slice(1))];
  const source = allowedSources.find(value => value === params.get("source")) || "direct";
  const template = surpriseExamples.find(example => example.slug === params.get("template"))?.slug || "";
  return <EnquiryFields key={`${occasion}-${plan}-${source}-${template}`} occasion={occasion} plan={plan} source={source} template={template} />;
}

export default function SurpriseEnquiryForm() {
  return <section id="surprise-enquiry" aria-labelledby="surprise-enquiry-title" className="scroll-mt-24 bg-[#fff8fb] px-5 py-12 text-slate-800 sm:py-16">
    <div className="mx-auto max-w-3xl">
      <h2 id="surprise-enquiry-title" className="text-3xl font-bold text-slate-950">Request your personalized surprise website</h2>
      <p className="mt-4 leading-8">Tell us your occasion, preferred package and reveal date. Whether you are in the USA, India or elsewhere, include the recipient&apos;s time zone so we can discuss the right timing. This prepares an email enquiry; it does not place an order or take payment.</p>
      <Suspense fallback={<EnquiryFields disabled />}><PrefilledEnquiry /></Suspense>
      <noscript><p>Email your occasion, package, requested date and time zone to <a href={`mailto:${supportEmail}`} className="underline">{supportEmail}</a>.</p></noscript>
    </div>
  </section>;
}
