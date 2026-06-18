import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Sparkles,
  Sunrise,
  Gift,
  Plane,
  MessageCircleHeart,
} from "lucide-react";

const featuredQuotes = [
  {
    
    title: "Heart Touching Quotes",
    href: "/quotes/heart-touching-love-quotes/1",
    image:
      "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=1400&auto=format&fit=crop",
    quote:
      "Some souls stay connected no matter the distance.",
    tag: "Emotional Love",
    gradient: "from-rose-50 to-pink-50",
  },

  {
    title: "Good Morning Quotes",
    href: "/quotes/good-morning-love-quotes/1",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1400&auto=format&fit=crop",
    quote:
      "Every morning feels beautiful because of you.",
    tag: "Morning Romance",
    gradient: "from-orange-400 to-pink-500",
  },

  {
    title: "Long Distance Quotes",
    href: "/quotes/long-distance-love-quotes/1",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1400&auto=format&fit=crop",
    quote:
      "Distance means so little when someone means everything.",
    tag: "Distance Love",
    gradient: "from-violet-500 to-indigo-500",
  },
];

const quoteCategories = [
{
title: "Friendship",
href: "/quotes/friendship-love-quotes/1",
icon: Heart,
count: "1200+ Quotes",
},
{
title: "Proposal",
href: "/quotes/love-proposal-quotes/1",
icon: Gift,
count: "500+ Quotes",
},
{
title: "Long Distance",
href: "/quotes/long-distance-love-quotes/1",
icon: Plane,
count: "800+ Quotes",
},
{
title: "Morning Romance",
href: "/quotes/good-morning-love-quotes/1",
icon: Sunrise,
count: "600+ Quotes",
},
{
title: "Cute Love",
href: "/quotes/cute-love-quotes/1",
icon: Gift,
count: "500+ Quotes",
},
{
title: "Marriage Anniversary",
href: "/quotes/anniversary-quotes/1",
icon: MessageCircleHeart,
count: "700+ Quotes",
},
];

export default function QuotesPreviewSection() {
  return (
    <section className="relative overflow-hidden mt-10 sm:mt-24 lg:mt-32 py-12 sm:py-24 lg:py-32 bg-white">

      {/* BACKGROUND GLOWS */}
      
      <div className="absolute top-0 left-[-120px] h-[400px] w-[400px] rounded-full bg-pink-200/20 blur-[120px]" />
      <div className="absolute bottom-0 right-[-120px] h-[400px] w-[400px] rounded-full bg-rose-200/20 blur-[120px]" />

      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">

        {/* HEADER */}
        <div className="text-center max-w-[1200px] mx-auto">

          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#FFF5F8] border border-[#F7D7E1] text-[#D16D8A] text-[9px] sm:text-xs uppercase tracking-[0.3em]">
            <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
            Romantic Quote Collections
          </div>

          <h2 className="mt-4 text-[32px] sm:text-[48px] lg:text-[64px] xl:text-[76px] leading-[0.95] sm:leading-[0.92] tracking-[-0.04em] sm:tracking-[-0.05em] font-black text-[#09122C]">

            Beautiful Words

            <span className="block bg-gradient-to-r from-[#D16D8A] via-[#B76E79] to-[#E8A0BF] bg-clip-text text-transparent">
              For Every Feeling
            </span>

          </h2>

         <p className="
mt-3
max-w-[320px]
sm:max-w-[1400px]
mx-auto
text-[#5d6472]
text-[12px]
sm:text-[18px]
lg:text-[21px]
leading-[1.5]
sm:leading-[1.7]
text-center
">
  Explore romantic quotes, heartfelt messages and beautiful love words for every relationship.
</p>

          <Link
            href="/quotes"
            className="mt-5 sm:mt-10 mx-auto inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-[#09122C] px-5 sm:px-8 py-3 sm:py-5 text-white text-[11px] sm:text-base font-medium tracking-[0.08em] uppercase shadow-[0_16px_40px_rgba(9,18,44,0.18)] transition-all duration-500 hover:scale-105"
          >
            Explore All Quotes

            <ArrowRight
              className="w-3 h-4 sm:w-5"
              strokeWidth={2.5}
            />
          </Link>

        </div>
{/* BROWSE BY EMOTION */}

<div className="mt-10 sm:mt-24">

  <h3 className="text-center text-[18px] sm:text-[34px] font-black text-[#09122C]">
    Browse By Emotion
  </h3>

  <p className="mt-2 text-center text-[#6b7280] max-w-[320px]
sm:max-w-[650px] mx-auto text-[11px] sm:text-base">
    Discover beautiful quotes for every relationship moment and feeling.
  </p>

  <div className="mt-6 sm:mt-10 grid grid-cols-2
lg:grid-cols-3 gap-2 sm:gap-4">

{quoteCategories.map((category) => {
  const Icon = category.icon;

  return (
    <Link
      key={category.title}
      href={category.href}
     className="
group
rounded-[20px] sm:rounded-[32px]
border
border-[#F0E6E9]
bg-[#FAF8F7]
p-4 sm:p-6
shadow-sm
transition-all
duration-500
hover:-translate-y-1
hover:shadow-xl
"
    >
      <div className="w-7 h-7 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-white flex items-center justify-center">
        <Icon className="w-3.5 h-3.5 sm:w-6 sm:h-6 text-[#D16D8A]" />
      </div>

      <h4 className="mt-2 sm:mt-4 text-[#09122C] text-[11px] sm:text-lg font-black">
        {category.title}
      </h4>

      <p className="mt-0.5 text-[8px] sm:text-sm text-[#6b7280]">
        {category.count}
      </p>

      <div className="mt-2 sm:mt-4 flex items-center gap-1 text-[#09122C] font-bold text-[8px] sm:text-sm">
        Explore
        <ArrowRight className="w-2 h-2 sm:w-4 sm:h-4" />
      </div>
    </Link>
  );
})}

  </div>

</div>

<div className="mt-10 sm:mt-20">

  <div className="text-center mb-6 sm:mb-12">
<h3
  className="
  text-[18px] sm:text-[40px]
  font-black
  leading-none
  tracking-[-0.03em] sm:tracking-[-0.04em]
  text-[#09122C]
  "
>
  Popular Collections
</h3>

    <p
  className="
  mt-1 sm:mt-2
  max-w-[280px] sm:max-w-[1400px]
  mx-auto
  text-[11px] sm:text-base
  text-[#6b7280]
  text-center
  "
>
  Most loved quote collections on LoveVerse.
</p>

  </div>

  <div className="grid grid-cols-1
sm:grid-cols-2
lg:grid-cols-3 gap-3 sm:gap-5">

{featuredQuotes.map((item, index) => (
  <Link
    key={item.title}
    href={item.href}
    className="
group
rounded-[20px] sm:rounded-[32px]
border
border-[#F0E6E9]
bg-[#FAF8F7]
p-6 sm:p-8
shadow-sm
transition-all
duration-500
hover:-translate-y-1
hover:shadow-xl
"
  >
    {
  index === 0 ? (
    <Heart className="w-6 h-6 sm:w-10 sm:h-10 text-[#D16D8A] mb-2 sm:mb-4" />
  ) : index === 1 ? (
    <Sunrise className="w-6 h-6 sm:w-10 sm:h-10 text-[#D16D8A] mb-2 sm:mb-4" />
  ) : (
    <Plane className="w-6 h-6 sm:w-10 sm:h-10 text-[#D16D8A] mb-2 sm:mb-4" />
  )
}
   <div className="
hidden sm:inline-flex
rounded-full
bg-[#FFF5F8]
border border-[#F7D7E1]
px-3 py-1.5
text-[9px]
font-black
tracking-[0.15em]
uppercase
text-[#D16D8A]
">
      {item.tag}
    </div>

    <h4 className="mt-3 sm:mt-5 text-[15px] sm:text-[28px] leading-tight font-black text-[#09122C]">
      {item.title}
    </h4>

   <p className="
mt-1 sm:mt-2
text-[11px] sm:text-base
text-[#6b7280]
leading-relaxed
line-clamp-2
">
      &ldquo;{item.quote}&rdquo;
    </p>

    <div className="mt-3 sm:mt-6 flex items-center gap-2 text-[#09122C] font-bold text-[11px] sm:text-base">
      Explore Collection
      <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
    </div>
  </Link>
))}

  </div>

</div>

      </div>

    </section>
  );
}