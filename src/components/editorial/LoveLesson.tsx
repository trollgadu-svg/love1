"use client";

interface LoveLessonProps {
  lessons: string[];
  title?: string;
}

export default function LoveLesson({
  lessons,
  title = "What This Story Teaches About Love",
}: LoveLessonProps) {
  return (
    <section className="bg-[#F6EEE7] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20">
      <div className="max-w-[1200px] mx-auto">
        {/* HEADER */}
        <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
          Love Lesson
        </span>

        <h2
          className="text-[#171717] text-[32px] sm:text-[42px] lg:text-[52px] leading-[0.95] tracking-[-0.03em] font-black mt-5 max-w-[600px]"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {title}
        </h2>

        {/* LESSONS */}
        <div className="mt-14 sm:mt-16 lg:mt-20 space-y-8 sm:space-y-10 lg:space-y-12">
          {lessons.map((lesson, index) => (
            <div key={index} className="flex items-start gap-6 sm:gap-10 lg:gap-12">
              <span className="text-[#B76E79] text-[13px] sm:text-[15px] font-bold tracking-[0.15em] font-[Poppins] whitespace-nowrap">
                0{index + 1}
              </span>
              <p
                className="text-[#171717] text-[24px] sm:text-[32px] lg:text-[40px] leading-[1.15] tracking-[-0.02em] font-black max-w-[700px]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {lesson}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}