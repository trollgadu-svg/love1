"use client";

interface EmotionalIntensityProps {
  intensity: number; // 1-5
  mood?: string;
  bestReadWith?: string;
  readingPlaylist?: string;
  favoriteQuote?: string;
  engagementQuestion?: string;
}

export default function EmotionalIntensity({
  intensity,
  mood,
  bestReadWith,
  readingPlaylist,
  favoriteQuote,
  engagementQuestion,
}: EmotionalIntensityProps) {
  const stars = Math.max(1, Math.min(5, intensity));

  return (
    <section className="bg-[#FFFDF9] px-6 sm:px-12 lg:px-20 py-0">
      <div className="max-w-[700px] mx-auto">
        <div className="py-8 sm:py-10 border-t border-[rgba(23,23,23,0.06)]">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8">
            {/* Emotional Intensity */}
            <div>
              <span className="text-[#B76E79] text-[11px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
                Emotional Intensity
              </span>
              <div className="flex items-center gap-1 mt-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className={`text-lg ${
                      star <= stars ? "text-[#B76E79]" : "text-[rgba(183,110,121,0.2)]"
                    }`}
                  >
                    &#9733;
                  </span>
                ))}
              </div>
            </div>

            {/* Mood */}
            {mood && (
              <div>
                <span className="text-[#B76E79] text-[11px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
                  Mood
                </span>
                <p className="text-[#171717] text-[15px] sm:text-[16px] font-medium font-[Poppins] mt-2">
                  {mood}
                </p>
              </div>
            )}

            {/* Best Read With */}
            {bestReadWith && (
              <div>
                <span className="text-[#B76E79] text-[11px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
                  Best Read With
                </span>
                <p className="text-[#5A5552] text-[14px] font-[Poppins] font-light mt-2">
                  {bestReadWith}
                </p>
              </div>
            )}

            {/* Reading Playlist */}
            {readingPlaylist && (
              <div>
                <span className="text-[#B76E79] text-[11px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
                  Reading Playlist
                </span>
                <p className="text-[#5A5552] text-[14px] font-[Poppins] font-light mt-2">
                  &#x1F3B5; {readingPlaylist}
                </p>
              </div>
            )}
          </div>

          {/* Favorite Quote */}
          {favoriteQuote && (
            <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-[rgba(23,23,23,0.06)]">
              <span className="text-[#B76E79] text-[11px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
                Favorite Quote
              </span>
              <blockquote className="mt-3 text-[#5D2333] text-[18px] sm:text-[22px] leading-[1.5] font-[Playfair Display] italic font-semibold">
                &ldquo;{favoriteQuote}&rdquo;
              </blockquote>
            </div>
          )}

          {/* Engagement Question */}
          {engagementQuestion && (
            <div className="mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-[rgba(23,23,23,0.06)]">
              <span className="text-[#B76E79] text-[11px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
                We Want to Hear From You
              </span>
              <p className="text-[#171717] text-[16px] sm:text-[18px] font-medium font-[Poppins] mt-3">
                {engagementQuestion}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}