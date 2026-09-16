const steps = ['Start with what she actually enjoys', 'Think about something she mentioned recently', 'Decide whether she prefers things or experiences', 'Match the gift to your budget', 'Add one personal detail'];

export function HowToChooseSection() {
  return <section className="bg-white px-4 py-16 sm:px-6 lg:px-8"><div className="mx-auto max-w-4xl"><h2 className="font-playfair text-4xl text-[#292321]">How to Choose the Right Gift for Your Wife</h2><ol className="mt-8 divide-y divide-[#e8d8d2] border-y border-[#e8d8d2]">{steps.map((step, index) => <li key={step} className="flex gap-5 py-5"><span className="font-playfair text-2xl text-[#b9786e]">0{index + 1}</span><span className="pt-1 text-lg text-[#5d514d]">{step}</span></li>)}</ol></div></section>;
}
