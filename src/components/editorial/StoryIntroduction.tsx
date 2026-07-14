"use client";

interface StoryIntroductionProps {
  introduction: string;
}

export default function StoryIntroduction({ introduction }: StoryIntroductionProps) {
  return (
    <section className="bg-[#FFFDF9] px-6 sm:px-12 lg:px-20 py-0">
      <div className="max-w-[1300px] mx-auto">
        <div className="border-t border-[rgba(183,110,121,0.2)] pt-10 sm:pt-14">
          <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
            Before You Read
          </span>
          <div className="mt-6 sm:mt-8 relative pl-6 sm:pl-8 border-l-2 border-[#B76E79]/30">
            <p className="text-[#5A5552] text-[15px] sm:text-[17px] leading-[1.8] font-[Poppins] font-light italic">
              {introduction}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}