"use client";

import { TravelDestination } from "@/types/travel";

interface Props {
  destination: TravelDestination;
}

export default function DestinationExperiences({
  destination,
}: Props) {

  if (!destination.experiences?.length) return null;

  return (
    <section className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 bg-white">

      <div className="max-w-300 mx-auto">

        <div className="text-center mb-8 sm:mb-10">

          <span className="text-[#ff2f7b] text-xs font-black tracking-[0.18em] uppercase">

            Experiences

          </span>

          <h2 className="mt-4 text-[#09122C] font-black text-[clamp(28px,4.5vw,44px)] leading-[1.05] tracking-tight">

            Romantic Things
            <span className="block">
              To Do Together
            </span>

          </h2>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-6">

          {destination.experiences.map((item) => (

            <div
              key={item.title}
              className="bg-[#fff8fb] rounded-3xl p-6 border border-pink-100 text-center md:text-left"
            >

              <h3 className="text-[#09122C] font-black text-[clamp(18px,2.2vw,28px)] leading-tight text-center md:text-left">

                {item.title}

              </h3>

              <p className="mt-4 text-[#6b7280] text-[clamp(14px,1.9vw,18px)] leading-relaxed text-center md:text-left">

                {item.description}

              </p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}