export default function SeoContent() {
  const quotes = [
    "Every love story is beautiful, but ours is my favorite.",
    "You are my today and all of my tomorrows.",
    "Love is not finding someone to live with, it is finding someone you cannot live without.",
    "Together is a beautiful place to be.",
    "You make my heart smile every single day.",
    "Forever starts with you ❤️",
  ];

  return (
    <section className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-20">
          <span className="bg-pink-100 text-pink-600 px-5 py-2 rounded-full font-semibold inline-block mb-6">
            Romantic Quotes & Proposal Ideas
          </span>

          <h2 className="text-6xl font-black text-gray-900 mb-8 leading-tight">
            Best Romantic Love
            <span className="block text-pink-500">
              Quotes & Messages ❤️
            </span>
          </h2>

          <p className="text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Discover beautiful romantic quotes, proposal ideas,
            anniversary wishes, relationship messages,
            and magical love page inspiration.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {quotes.map((quote, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-[30px] p-10 border border-pink-100 hover:-translate-y-2 transition duration-300 shadow-lg"
            >
              <div className="text-5xl mb-6">
                ❤️
              </div>

              <p className="text-2xl leading-relaxed text-gray-700 font-medium">
                “{quote}”
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}