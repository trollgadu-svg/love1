const types = [
  ['Romantic', 'Choose something that creates a moment rather than simply filling a shelf. A handwritten letter, planned surprise day, romantic dinner, or meaningful keepsake can make the occasion feel personal.'],
  ['Personalized', 'If she values memories and sentimental details, consider jewelry, photobooks, artwork, or travel keepsakes customized around something meaningful to both of you.'],
  ['Luxury', 'For a milestone occasion, look for quality rather than quantity: a refined handbag, elegant watch, premium fragrance, or carefully planned luxury experience.'],
  ['Practical', 'If she prefers useful gifts, choose something that improves part of her daily routine while still reflecting her personal style.'],
];

export function GiftTypesSection() {
  return <section className="bg-[#f6eee9] px-4 py-16 sm:px-6 lg:px-8"><div className="mx-auto max-w-6xl"><h2 className="font-playfair text-4xl text-[#292321]">Choose a Gift Based on Her Style</h2><div className="mt-8 grid gap-5 md:grid-cols-2">{types.map(([title, text]) => <article key={title} className="border-l-2 border-[#b9786e] bg-white p-6"><h3 className="font-playfair text-2xl text-[#292321]">{title}</h3><p className="mt-3 leading-7 text-[#5d514d]">{text}</p></article>)}</div></div></section>;
}
