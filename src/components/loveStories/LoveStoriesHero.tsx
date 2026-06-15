"use client";

export default function LoveStoriesHero() {
  return (
<section className="relative overflow-hidden bg-[#fff8fb] pt-20 sm:pt-28 lg:pt-40 pb-12 sm:pb-20 lg:pb-24">
      {/* BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden">

        {/* LEFT GLOW */}
        <div className="absolute top-[-120px] left-[-120px] w-[500px] h-[500px] bg-pink-100/60 blur-[160px] rounded-full" />

        {/* RIGHT GLOW */}
        <div className="absolute bottom-[-120px] right-[-120px] w-[500px] h-[500px] bg-rose-100/60 blur-[160px] rounded-full" />

        {/* CENTER LIGHT */}
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-white/40 blur-[120px]" />

      </div>

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col items-center text-center">

        {/* BADGE */}
       <div
  className="
  inline-flex
  items-center
  gap-2
  px-4
  sm:px-5
  py-2
  rounded-full
  bg-white/80
  backdrop-blur-md
  border
  border-pink-100
  shadow-[0_4px_30px_rgba(255,105,180,0.08)]
  text-pink-500
  text-[9px]
  sm:text-[11px]
  font-bold
  tracking-[0.15em]
  uppercase
  mb-6
  sm:mb-8
"
>
  ❤️ LoveVerse Editorial Collection
</div>

        {/* TITLE */}
        <h1
  className="
  w-full
  text-center
  text-[#09122C]
  text-[32px]
  sm:text-[60px]
  md:text-[80px]
  lg:text-[92px]
  leading-[0.95]
  tracking-[-2px]
  sm:tracking-[-4px]
  lg:tracking-[-5px]
  font-semibold
  mb-6
  sm:mb-8
"
  style={{ fontFamily: "'Playfair Display', serif" }}
>
  <span className="block">
    LoveVerse
  </span>

  <span className="block text-pink-500 italic">
    Love Stories
  </span>
</h1>
        {/* DECORATIVE LINE */}
      <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-10">

  <div className="w-10 sm:w-16 h-[1px] bg-pink-200" />

  <div className="w-2 h-2 rounded-full bg-pink-400" />

  <div className="w-10 sm:w-16 h-[1px] bg-pink-200" />

</div>
        {/* SUBTEXT */}
        <p
  className="
  max-w-4xl
  mx-auto
  text-center
  text-[#5f6675]
  text-[15px]
  sm:text-[15px]
  md:text-[18px]
  lg:text-[20px]
  leading-[1.7]
  sm:leading-[1.8]
  px-2
"
  style={{ fontFamily: "'Cormorant Garamond', serif" }}
>
  Discover emotional soulmate journeys, unforgettable proposal memories,
  heartbreak stories, and timeless romantic moments beautifully written
  for modern lovers.
</p>

      </div>
    </section>
  );
}