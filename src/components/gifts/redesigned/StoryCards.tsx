import { SmartImage } from '@/components/ui/SmartImage'
import { ArrowRight } from 'lucide-react'

const stories = [
  {
    title: 'The Ring That Waited',
    subtitle: 'A year of saving. One moment that changed everything.',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/tamara-bellis-IwVRO3TLjLc-unsplash_pwbrfa.jpg',
    readTime: '5 min read',
    tag: "Editor's Pick",
  },
  {
    title: 'The Memory Book',
    subtitle: '365 days of notes, tickets, and love folded into pages.',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/harper-sunday-uRuF9ABj0NY-unsplash_lzjp6i.jpg',
    readTime: '4 min read',
    tag: 'Most Read',
  },
  {
    title: 'The Paris Surprise',
    subtitle: 'A secret flight. A Seine proposal. A lifetime together.',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998538/maddi-bazzocco-lk7s8i5NdqE-unsplash_b8w2ee.jpg',
    readTime: '6 min read',
    tag: 'Romantic',
  },
]

export default function StoryCards() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600">Love Stories</p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Romantic Gifts That Tell A Story</h2>
        </div>

        {/* Magazine-style covers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {stories.map((story, i) => (
            <article
              key={i}
              className="group relative rounded-[28px] overflow-hidden bg-white shadow-xl hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <SmartImage
                  src={story.image}
                  alt={story.title}
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  aspectRatio="4/5"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Magazine cover layout */}
                <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6 lg:p-8">
                  {/* Top tag */}
                  <div className="absolute top-5 left-5 sm:top-6 sm:left-6">
                    <span className="text-[10px] uppercase tracking-[0.3em] text-pink-300 bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full">
                      {story.tag}
                    </span>
                  </div>

                  {/* Divider line */}
                  <div className="w-12 h-0.5 bg-pink-400 mb-4" />

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-tight">
                    {story.title}
                  </h3>

                  {/* Subtitle */}
                  <p className="text-sm text-pink-100/90 mt-2 line-clamp-2">{story.subtitle}</p>

                  {/* Bottom bar */}
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-pink-300">{story.readTime}</span>
                    <span className="text-white font-semibold text-xs inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                      Read Story <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}