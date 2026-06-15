"use client";

import StoryCard from "./StoryCard";

export default function LoveStoriesGrid({
  stories,
}: {
  stories: any[];
}) {

  return (
    <section className="relative bg-[#fff8fb] pb-16 sm:pb-24 lg:pb-32">

  <div className="max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10">

    <div
      className="
      grid
      grid-cols-1
      sm:grid-cols-2
      xl:grid-cols-3
      gap-5
      sm:gap-6
      lg:gap-8
      xl:gap-10
    "
    >
      {stories.map((story, index) => (
        <StoryCard
          key={index}
          story={story}
        />
      ))}
    </div>

  </div>

</section>
  );
}