"use client";

import { useEffect, useState } from "react";

import Image from "next/image";
import {
  latestSurprises
} from "@/services/surpriseService";

import {
  Heart,
  ImageIcon,
  Video,
  Sparkles,
  X,
} from "lucide-react";

export default function HomeSurprises() {

   
  const [surprises, setSurprises] =
    useState<any[]>([]);

   
  const [selectedMedia, setSelectedMedia] =
    useState<any>(null);

   
  useEffect(() => {

    fetchData();

  }, []);

  const fetchData = async () => {

    try {

      const response =
        await latestSurprises();

      setSurprises(
        response.data || []
      );

    } catch (error) {

      console.log(error);
    }
  };

  if (surprises.length === 0) {
    return null;
  }

  return (

    <>
      <section className="relative pt-24 pb-10 sm:py-32 overflow-hidden bg-[linear-gradient(135deg,#faf7f5_0%,#fcfbfa_25%,#f7f6fb_50%,#f9f8f6_75%,#ffffff_100%)]">
{/* PREMIUM GRID BACKGROUND */}
<div className="absolute inset-0 opacity-[0.015]">

  <div
    className="absolute inset-0 bg-[linear-gradient(to_right,#cfc7bf_1px,transparent_1px),linear-gradient(to_bottom,#d946ef_1px,transparent_1px)] bg-[size:90px_90px]"
  />

</div>

        <div className="relative w-full max-w-[1600px]  mx-auto px-4 sm:px-8 lg:px-14">
{/* TOP */}
<div className="relative text-center mb-12 sm:mb-24 overflow-hidden">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white border border-pink-100 shadow-sm text-pink-500 font-black tracking-wide text-sm">

              <Sparkles size={16} />

              Featured Love Stories

            </div>

            <h2 className="mt-8 text-[42px] sm:text-6xl lg:text-7xl font-black tracking-[-0.06em] bg-gradient-to-r from-[#631b32] via-[#8b1e3f] to-[#c2415d] bg-clip-text text-transparent leading-[0.95]">

              Today's Special
              <span className="block bg-gradient-to-r from-[#b91c45] via-[#d9485f] to-[#e87979] bg-clip-text text-transparent">
                Moments
              </span>

            </h2>


            <div className="relative z-10 flex items-center justify-center gap-5 mt-10">

              <div className="w-20 h-[2px] bg-gradient-to-r from-transparent to-pink-300" />

              <div className="w-14 h-14 rounded-full bg-white border border-pink-100 shadow-sm flex items-center justify-center">

                <Heart
                  size={24}
                  className="text-pink-500 fill-pink-500"
                />

              </div>

              <div className="w-20 h-[2px] bg-gradient-to-l from-transparent to-pink-300" />

            </div>

          </div>
{/* STORIES */}
<div className="flex flex-col gap-10 mt-16 sm:mt-0">

          {surprises.map((item, surpriseIndex) => {

const themes = [

{
  bg: "from-[#faf7f5] via-[#fdfbf9] to-[#ffffff]",
  border: "border-[#ebe3dc]",
  glow: "shadow-[0_20px_70px_rgba(15,23,42,0.04)]",
},

{
  bg: "from-[#f8f6fb] via-[#fcfbff] to-[#ffffff]",
  border: "border-[#e8e1f2]",
  glow: "shadow-[0_20px_70px_rgba(88,28,135,0.05)]",
},

{
  bg: "from-[#f6f8fa] via-[#fbfdff] to-[#ffffff]",
  border: "border-[#dde7f0]",
  glow: "shadow-[0_20px_70px_rgba(30,41,59,0.05)]",
},

{
  bg: "from-[#fbf8f4] via-[#fffdfb] to-[#ffffff]",
  border: "border-[#ece3d8]",
  glow: "shadow-[0_20px_70px_rgba(120,53,15,0.04)]",
},

];



  const theme =
    themes[surpriseIndex % themes.length];

  return (
              

              <div
              
                key={item.id}
                className={`
relative
w-full
overflow-hidden

bg-gradient-to-br
${theme.bg}

backdrop-blur-2xl

rounded-[0px]
sm:rounded-[38px]
min-h-[520px]

mx-[-16px]
sm:mx-0

border
${theme.border}
border-white/60

${theme.glow}

transition-all
duration-700

hover:scale-[1.01]
`}
              >

                {/* TOP */}
                <div className="relative grid lg:grid-cols-[0.65fr_1.35fr] gap-6 px-4 sm:px-8 lg:px-14 py-10 items-start">

                  <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-pink-50 to-transparent" />

                  <div className="relative z-10 text-left w-full max-w-full">

                    {/* TAG */}
                    <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/70 backdrop-blur-2xl border border-white/40 text-[#7c5c46] shadow-[0_10px_30px_rgba(255,105,180,0.18)] font-black tracking-wide text-sm shadow-lg">

                      <Heart
                        size={16}
                        className="fill-white"
                      />

                      {item.surpriseType}

                    </div>

                    {/* TITLE */}
                    <h2 className="mt-10 w-full max-w-full sm:max-w-[620px] mx-0 text-left text-[26px] sm:text-[42px] lg:text-[52px] font-black tracking-[-0.08em] leading-[0.98] bg-gradient-to-r from-[#4c1d95] via-[#9d174d] to-[#ff4d8d] bg-clip-text text-transparent drop-shadow-[0_10px_30px_rgba(0,0,0,0.08)]">

                      {item.title}

                    </h2>

                    {/* DIVIDER */}
                    <div className="relative z-10 flex items-center justify-start gap-5 mt-10">

                      <div className="w-24 h-[2px] bg-gradient-to-r from-transparent to-pink-300" />

                      <div className="w-14 h-14 rounded-full bg-pink-50 border border-pink-100 flex items-center justify-center shadow-sm">

                        <Heart
                          size={22}
                          className="text-pink-500 fill-pink-500"
                        />

                      </div>

                      <div className="w-24 h-[2px] bg-gradient-to-l from-transparent to-pink-300" />

                    </div>

                    {/* DESCRIPTION */}
<p className="w-full mt-8 relative z-10 text-left text-[17px] sm:text-[19px] lg:text-[20px] leading-[2] font-medium tracking-[0.01em] text-[#5b5565] font-serif max-w-full">


                      {item.description}

                    </p>
                  </div>
                  </div>
                {/* MEDIA */}
<div className="relative w-full">

  {/* MOBILE SWIPE */}
  <div className="md:hidden">

    <div
      className="flex gap-5 overflow-x-auto snap-x snap-mandatory px-4 scrollbar-hide"
    >

      {item.mediaList?.map(
        (
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          media: any,
          mediaIndex: number
        ) => (

          <div
            key={mediaIndex}
            onClick={() =>
              setSelectedMedia(media)
            }
            className="relative min-w-[100vw] sm:min-w-[88vw] snap-center overflow-hidden rounded-[34px] border border-pink-100 bg-white/30 backdrop-blur-xl shadow-[0_10px_40px_rgba(15,23,42,0.06)]"
          >

            {/* MEDIA */}
            {media.mediaType ===
            "VIDEO" ? (

  <>
    <video
      autoPlay
      muted
      loop
      playsInline
      controls
      className="w-full h-[430px] object-cover bg-black"
    >
      <source
        src={media.mediaUrl}
      />
    </video>

    <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
  </>

) : (
              
              <>
    <div className="relative w-full h-[430px] overflow-hidden">
      <Image
        src={media.mediaUrl}
        alt=""
        fill
        className="object-cover"
      />
    </div>
  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
</>

      )}

            {/* BADGE */}
            <div className="absolute top-4 left-4">

              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 backdrop-blur-xl text-pink-500 font-black text-xs shadow-sm">

                {media.mediaType ===
                "VIDEO" ? (
                  <Video size={14} />
                ) : (
                  <ImageIcon size={14} />
                )}

                {media.mediaType ===
                "VIDEO"
                  ? "Video Story"
                  : "Photo Memory"}

              </div>

            </div>

            {/* COUNT */}
            <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-xl flex items-center justify-center text-pink-500 font-black shadow-sm">

              {mediaIndex + 1}

            </div>

          </div>
        )
      )}

    </div>

  </div>
{/* DESKTOP GRID */}
<div className="hidden md:block">

  <div className="grid grid-cols-[1.5fr_0.7fr] gap-5 items-stretch">

    {/* BIG MEDIA */}
    {item.mediaList?.[0] && (

      <div
        onClick={() =>
          setSelectedMedia(item.mediaList[0])
        }
        className="group relative overflow-hidden rounded-[32px] border border-white/50 bg-white/30 backdrop-blur-xl shadow-[0_20px_60px_rgba(15,23,42,0.08)] cursor-pointer"
      >

        {item.mediaList[0].mediaType === "VIDEO" ? (

          <video
            autoPlay
            muted
            loop
            playsInline
            controls
            className="w-full h-[430px] object-cover"
          >
            <source
              src={item.mediaList[0].mediaUrl}
            />
          </video>

        ) : (

          <img
            src={item.mediaList[0].mediaUrl}
            className="w-full h-[430px] object-cover"
          />

        )}

      </div>

    )}

    {/* RIGHT STACK */}
    <div className="flex flex-col gap-5">

      {item.mediaList
        ?.slice(1, 3)
        .map((media: any, index: number) => (

          <div
            key={index}
            onClick={() =>
              setSelectedMedia(media)
            }
            className="relative overflow-hidden rounded-[28px] border border-white/50 bg-white/30 backdrop-blur-xl shadow-[0_20px_60px_rgba(15,23,42,0.08)] cursor-pointer"
          >

            {media.mediaType === "VIDEO" ? (
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-[205px] object-cover"
              >
                <source src={media.mediaUrl} />
              </video>

            ) : (

              <div className="relative w-full h-[205px] overflow-hidden">
                <Image
                  src={media.mediaUrl}
                  alt=""
                  fill
                  className="object-cover"
                />
              </div>

            )}

          </div>

      ))}

    </div>

  </div>
  </div>
</div>
            
{/* PREMIUM BOTTOM FADE */}
<div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-black/10 to-transparent" />

              </div>

           );
})}

          </div>

        </div>


      </section>

      {/* FULLSCREEN VIEWER */}
      {selectedMedia && (

        <div className="fixed inset-0 z-[999] bg-[#05010b]/95 backdrop-blur-xl flex items-center justify-center p-6">

          <button
            onClick={() =>
              setSelectedMedia(null)
            }
            className="absolute top-6 right-6 w-14 h-14 rounded-full bg-white text-black flex items-center justify-center"
          >
            <X size={28} />
          </button>

          <div className="max-w-6xl w-full">

            {selectedMedia.mediaType ===
            "VIDEO" ? (

              <video
                controls
                autoPlay
                className="w-full max-h-[90vh] object-contain rounded-[40px] shadow-[0_20px_80px_rgba(255,255,255,0.08)] border border-white/10"
              >
                <source
                  src={selectedMedia.mediaUrl}
                />
              </video>

            ) : (

              <div className="relative w-full max-h-[90vh] overflow-hidden rounded-[40px] shadow-[0_20px_80px_rgba(255,255,255,0.08)] border border-white/10">
                <Image
                  src={selectedMedia.mediaUrl}
                  alt=""
                  fill
                  className="object-contain"
                />
              </div>

            )}

          </div>

        </div>

      )}
    </>
  );
}
