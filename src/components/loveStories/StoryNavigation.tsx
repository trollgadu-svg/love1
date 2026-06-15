"use client";

interface Story {
  slug: string;
  title: string;
  category: string;
}

interface StoryNavigationProps {
  stories: Story[];
  currentSlug: string;
}

export default function StoryNavigation({
  stories,
  currentSlug,
}: StoryNavigationProps) {
  const currentIndex = stories.findIndex((s) => s.slug === currentSlug);
  const prevStory = currentIndex > 0 ? stories[currentIndex - 1] : null;
  const nextStory =
    currentIndex < stories.length - 1 ? stories[currentIndex + 1] : null;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20 border-t border-gray-200">
      <div className="grid md:grid-cols-2 gap-8">
        {prevStory ? (
          <a
            href={`/love-stories/${prevStory.slug}`}
            className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition border border-gray-100 flex flex-col justify-between"
          >
            <div>
              <div className="text-pink-500 font-bold uppercase tracking-[0.1em] text-[11px] mb-3">
                ← Previous Story
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#09122C] group-hover:text-pink-500 transition">
                {prevStory.title}
              </h3>
              <p className="text-gray-600 text-sm mt-2">{prevStory.category}</p>
            </div>
          </a>
        ) : (
          <div></div>
        )}

        {nextStory ? (
          <a
            href={`/love-stories/${nextStory.slug}`}
            className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition border border-gray-100 flex flex-col justify-between md:text-right"
          >
            <div>
              <div className="text-pink-500 font-bold uppercase tracking-[0.1em] text-[11px] mb-3 md:flex md:justify-end">
                Next Story →
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-[#09122C] group-hover:text-pink-500 transition">
                {nextStory.title}
              </h3>
              <p className="text-gray-600 text-sm mt-2 md:text-right">
                {nextStory.category}
              </p>
            </div>
          </a>
        ) : (
          <div></div>
        )}
      </div>
    </section>
  );
}
