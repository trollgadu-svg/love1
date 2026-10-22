import type { TravelDestination } from "@/types/travel";
import { getDestinationPlanning } from "@/data/travel/planningNotes";

type ContentSection = { title: string; content: string };
interface Props { sections?: ContentSection[]; destination: TravelDestination }

export default function DestinationRichContent({ sections = [], destination }: Props) {
  // Render supplied editorial material once. Never pad a guide to a word target.
  const usefulSections = [...sections, ...getDestinationPlanning(destination)];
  return (
    <section className="relative py-12 sm:py-16 lg:py-24 overflow-hidden">

      {/* Luxury Background Glow */}

      <div className="absolute top-0 left-0 w-72 h-72 sm:w-96 sm:h-96 bg-pink-200/20 blur-[150px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-72 h-72 sm:w-96 sm:h-96 bg-rose-200/20 blur-[150px] rounded-full" />

      <div className="relative max-w-screen-7xl mx-auto px-4 sm:px-6 lg:px-10">

        {/* Header */}

        <div className="text-center">

          <span className="inline-block text-[#ff2f7b] uppercase tracking-[0.25em] text-xs font-black">
            LoveVerse Travel Guide
          </span>

          <h2 className="mt-4 text-[#09122C] font-black leading-[1.05] tracking-tight text-[clamp(28px,4.5vw,48px)]">
            Planning Your Stay
          </h2>

          <p className="mt-6 text-[#5d6475] text-[clamp(15px,1.8vw,18px)] leading-relaxed max-w-6xl mx-auto">
            Destination notes and booking questions to help you plan a trip that fits both of you.
          </p>

        </div>

        {destination.slug.includes("maldives") && <p className="mt-6 text-sm leading-7 text-center text-[#5d6475]">Transfer example: <a href="https://amilla.com/travel-to-the-maldives/" className="underline text-rose-700">Amilla Maldives arrival and seaplane guidance</a>. Confirm the arrangements for your own property.</p>}
        {destination.slug.includes("bali") && <p className="mt-6 text-sm leading-7 text-center text-[#5d6475]">Destination background: <a href="https://www.indonesia.travel/id/en/destination/bali-nusa-tenggara/bali/ubud/" className="underline text-rose-700">Indonesia Tourism: Ubud</a>. Check individual sites and providers for current access and bookings.</p>}
        {/* Content Sections */}

        <div className="mt-16 space-y-16">

          {usefulSections.map((section, index) => (

            <article key={index} className="mx-auto mb-16 w-full max-w-6xl p-6 sm:p-8 lg:p-10 bg-[#fff4f9]/60 ring-1 ring-pink-50/40 shadow-xl rounded-[34px]">

              {/* Section Number */}

              <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-8">

                <div className="w-14 h-14 rounded-full bg-[#ff2f7b] text-white flex items-center justify-center font-black text-lg shadow-md">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="h-px flex-1 bg-pink-100" />

              </div>

              {/* Title */}

              <h3 className="text-[#09122C] font-black leading-tight tracking-tight text-[clamp(24px,3.5vw,40px)]">
                {section.title}
              </h3>

              {/* Content */}

              <div className="mt-10 space-y-6">

                {section.content
                  .split("\n")
                  .filter(Boolean)
                  .map((paragraph, idx) => (

                    <p key={idx} className="text-[#5d6475] text-[clamp(15px,1.8vw,18px)] leading-[1.9]">
                      {paragraph}
                    </p>

                  ))}

              </div>

            </article>

          ))}

        </div>

      </div>

    </section>
  );
}