const categories = [
  "Luxury",
  "Sunset",
  "Beach",
  "Anniversary",
  "Adventure",
  "Nature",
];

export default function DateCategories() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="grid md:grid-cols-3 gap-6">
        {categories.map((item) => (
          <div
            key={item}
            className="rounded-[32px] border border-slate-200 p-8 hover:shadow-2xl transition-all"
          >
            <h3 className="text-2xl">{item}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}