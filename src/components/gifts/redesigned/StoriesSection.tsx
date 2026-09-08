import Link from 'next/link'
import { SmartImage } from '@/components/ui/SmartImage'
import { ArrowRight } from 'lucide-react'

const stories = [
  { title: 'How Rahul surprised Priya', summary: 'A jewelry reveal and candlelit evening that became a new family tradition.' },
  { title: 'How David proposed in Paris', summary: 'A surprise Seine cruise, rose petals, and the ring she never expected.' },
  { title: 'How Sarah gifted a memory book', summary: 'A handcrafted scrapbook that turned everyday moments into a romantic keepsake.' },
]

const storyImgs = [
  'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/tamara-bellis-IwVRO3TLjLc-unsplash_pwbrfa.jpg',
  'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/harper-sunday-uRuF9ABj0NY-unsplash_lzjp6i.jpg',
  'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998537/nexaro-studio-FgTgTAyCgwQ-unsplash_adq5en.jpg',
]

export default function StoriesSection() {
  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-[#f8f3ee]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600">Real Love Stories</p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Stories Behind The Gifts</h2>
        </div>
        <div className="space-y-5">
          {stories.map((story, i) => (
            <Link
              key={i}
              href="#"
              className="group grid lg:grid-cols-[280px_1fr] rounded-2xl overflow-hidden bg-white border border-gray-100 hover:shadow-lg transition-all duration-300"
            >
              <div className="relative h-[180px] sm:h-[220px] lg:h-full min-h-[180px] overflow-hidden">
                <SmartImage
                  src={storyImgs[i % storyImgs.length]}
                  alt={story.title}
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  aspectRatio="4/3"
                />
              </div>
              <div className="p-5 sm:p-6 flex flex-col justify-center">
                <div className="text-xs uppercase tracking-[0.35em] text-pink-600 mb-2">{`Story ${i + 1}`}</div>
                <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-1">{story.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{story.summary}</p>
                <div className="mt-4 text-pink-600 font-semibold text-sm inline-flex items-center gap-2 group-hover:gap-3 transition-all">
                  Read Story <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}