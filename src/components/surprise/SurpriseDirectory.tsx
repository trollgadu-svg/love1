import Link from "next/link";
export const surpriseServices = [
  { href: "/birthday-surprise", title: "Birthday surprise website", description: "Build a birthday greeting around photos, a personal message and a reveal planned for the right date and time.", detail: "Prepare: recipient name, birthday date, greeting and approved photos." },
  { href: "/anniversary-surprise", title: "Anniversary surprise website", description: "Tell your shared story with meaningful dates, a memory timeline and a letter about the life you are building together.", detail: "Prepare: anniversary date, a few shared memories and a personal letter." },
  { href: "/proposal-surprise", title: "Proposal surprise website", description: "Explore a digital proposal presentation with your words and memories, designed around a future you have already discussed.", detail: "Prepare: your message, media permissions and a private reveal plan." },
];
export default function SurpriseDirectory() {
  return <section id="surprise-options" className="relative z-10 scroll-mt-24 bg-[#fff8fb] px-5 py-12 sm:py-16 text-slate-800"><div className="mx-auto max-w-6xl">
    <h2 className="text-3xl sm:text-4xl font-bold text-slate-950">Choose your digital surprise</h2>
    <p className="mt-4 max-w-3xl leading-8">Compare the birthday, anniversary and proposal pages, try their demos, then contact the team about your occasion. These are digital experiences; physical event planning is a separate requirement.</p>
    <div className="mt-8 grid gap-5 md:grid-cols-3">{surpriseServices.map(service=><article key={service.href} className="flex flex-col rounded-2xl border border-rose-100 bg-white p-6 shadow-sm"><h3 className="text-xl font-semibold text-slate-950">{service.title}</h3><p className="mt-4 text-sm leading-7">{service.description}</p><p className="mt-4 text-sm leading-7 text-slate-600">{service.detail}</p><Link href={service.href} className="mt-6 inline-flex min-h-11 items-center self-start rounded-full bg-rose-700 px-5 py-3 text-sm font-semibold text-white hover:bg-rose-800">Explore this surprise</Link></article>)}</div>
    <p className="mt-6 text-sm leading-7"><Link href="/create-surprise-page" className="underline text-rose-700">Explore personalized surprise website demos and packages</Link> for a birthday, anniversary, proposal or another occasion.</p>
    <p className="mt-6 text-sm leading-7">For an inquiry, include your deadline and time zone. Confirm the quote, hosting period, revisions, delivery and access settings before sharing personal media. <Link href="/contact" className="underline text-rose-700">Contact LoveVerse</Link>.</p>
  </div></section>;
}
