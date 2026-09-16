const occasions = [
  ['Birthday Gifts for Wife', 'Focus on her personality, interests, and something she would not necessarily buy for herself. A gift that reflects who she is now will feel more considered than a generic birthday bundle.'],
  ['Anniversary Gifts for Wife', 'Honor shared memories, milestones, and meaningful personalization. Revisit a place, date, or ritual from your relationship and let the gift carry that history forward.'],
  ["Valentine's Day Gifts for Wife", 'Lean into romance with a handwritten message, a private dinner, a small keepsake, or an experience that gives you uninterrupted time together.'],
  ['Just-Because Gifts for Wife', 'Thoughtful surprises do not need a special date. Notice what would make her week easier or brighter, then give it without attaching an expectation to the gesture.'],
];

export function OccasionsSection() {
  return <section className="bg-white px-4 py-16 sm:px-6 lg:px-8"><div className="mx-auto max-w-6xl"><h2 className="font-playfair text-4xl text-[#292321]">Best Gifts for Your Wife by Occasion</h2><div className="mt-8 grid gap-5 md:grid-cols-2">{occasions.map(([title, text]) => <article key={title} className="border border-[#e8d8d2] p-6"><h3 className="font-playfair text-2xl text-[#292321]">{title}</h3><p className="mt-3 leading-7 text-[#5d514d]">{text}</p></article>)}</div></div></section>;
}
