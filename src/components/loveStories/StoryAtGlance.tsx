interface StoryAtGlanceProps {
  category: string;
  readingTime: string;
  title: string;
}

export default function StoryAtGlance({
  category,
  readingTime,
  title,
}: StoryAtGlanceProps) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
      <h2 className="text-2xl sm:text-3xl font-black text-[#09122C] mb-10">
        Story At A Glance
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition border border-pink-50">
          <div className="text-pink-500 font-bold uppercase tracking-[0.1em] text-[11px] sm:text-[12px] mb-3">
            Category
          </div>
          <div className="text-lg sm:text-xl font-semibold text-[#09122C]">
            {category}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition border border-pink-50">
          <div className="text-pink-500 font-bold uppercase tracking-[0.1em] text-[11px] sm:text-[12px] mb-3">
            Reading Time
          </div>
          <div className="text-lg sm:text-xl font-semibold text-[#09122C]">
            {readingTime}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition border border-pink-50">
          <div className="text-pink-500 font-bold uppercase tracking-[0.1em] text-[11px] sm:text-[12px] mb-3">
            Story Type
          </div>
          <div className="text-lg sm:text-xl font-semibold text-[#09122C]">
            Real Love Story
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-md transition border border-pink-50">
          <div className="text-pink-500 font-bold uppercase tracking-[0.1em] text-[11px] sm:text-[12px] mb-3">
            Emotion
          </div>
          <div className="text-lg sm:text-xl font-semibold text-[#09122C]">
            Romantic
          </div>
        </div>
      </div>
    </section>
  );
}
