const mistakes = ['Buying something because it is expensive rather than because it suits her', 'Choosing a generic gift without a personal detail', 'Giving too many small gifts instead of one thoughtful choice', 'Waiting until the last minute and choosing whatever is available'];

export function MistakesSection() {
  return <section className="bg-[#f6eee9] px-4 py-16 sm:px-6 lg:px-8"><div className="mx-auto max-w-4xl"><h2 className="font-playfair text-4xl text-[#292321]">Common Gift-Giving Mistakes to Avoid</h2><ul className="mt-8 grid gap-4 sm:grid-cols-2">{mistakes.map((mistake) => <li key={mistake} className="border border-[#e8d8d2] bg-white p-5 text-[#5d514d]"><span className="mr-3 text-[#9b4d58]">×</span>{mistake}</li>)}</ul></div></section>;
}
