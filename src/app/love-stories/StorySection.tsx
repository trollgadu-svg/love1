import Link from "next/link";
import StoryCard from "@/components/loveStories/StoryCard";

export default function StorySection({
  title,
  description,
  stories,
  viewAllLink,
}: {
  title: string;
  description: string;
  stories: any[];
  viewAllLink: string;
}) {

  return (
    <section className="px-4 sm:px-6 lg:px-10 pb-28">

      <div className="max-w-[1600px] mx-auto">

        {/* HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-16">

          <div>

            <h2 className="text-[48px] sm:text-[76px] leading-[0.92] tracking-[-4px] font-black text-[#09122C] mb-6">

              {title}

            </h2>

            <p className="max-w-3xl text-[#5d6472] text-[18px] sm:text-[22px] leading-[2] font-medium">

              {description}

            </p>

          </div>

          <Link
            href={viewAllLink}
            className="text-pink-500 font-black uppercase tracking-[0.12em]"
          >

            View All Stories

          </Link>

        </div>

        {/* STORIES */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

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