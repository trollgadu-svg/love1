import { SmartImage } from '@/components/ui/SmartImage'

const items = [
  {
    title: 'AI Love Books',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/tamara-bellis-IwVRO3TLjLc-unsplash_pwbrfa.jpg',
    height: 'tall',
    width: 'wide',
  },
  {
    title: 'Star Map Gifts',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/harper-sunday-uRuF9ABj0NY-unsplash_lzjp6i.jpg',
    height: 'short',
    width: 'narrow',
  },
  {
    title: 'Custom Song Gifts',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998538/maddi-bazzocco-lk7s8i5NdqE-unsplash_b8w2ee.jpg',
    height: 'tall',
    width: 'narrow',
  },
  {
    title: 'Luxury Experience Boxes',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998537/nexaro-studio-FgTgTAyCgwQ-unsplash_adq5en.jpg',
    height: 'short',
    width: 'wide',
  },
  {
    title: 'Couple Travel Packages',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/carlos-esteves-1MWbwTaeJIA-unsplash_egsyva.jpg',
    height: 'tall',
    width: 'narrow',
  },
  {
    title: 'Memory Scrapbooks',
    image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/sabrianna-AhIQL2CKq7g-unsplash_ipff5t.jpg',
    height: 'short',
    width: 'narrow',
  },
]

export default function TrendingSection() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600">Trending 2026</p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">What Couples Are Loving This Year</h2>
        </div>

        {/* Masonry grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[120px] sm:auto-rows-[160px]">
          {/* Hero featured card - spans 2x2 */}
          <div className="col-span-2 row-span-2 relative rounded-[24px] overflow-hidden group shadow-lg hover:shadow-xl transition-all duration-500">
            <SmartImage
              src={items[0].image}
              alt={items[0].title}
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
              <span className="text-xs uppercase tracking-[0.2em] text-pink-300 bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full mb-2 inline-block">
                #1 Trending
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-white">{items[0].title}</h3>
              <p className="text-sm text-pink-100 mt-1 max-w-md">
                The most sought-after romantic gift trend of the year.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="relative rounded-[24px] overflow-hidden group shadow-lg hover:shadow-xl transition-all duration-500">
            <SmartImage
              src={items[1].image}
              alt={items[1].title}
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-sm sm:text-base font-bold text-white">{items[1].title}</h3>
            </div>
          </div>

          {/* Card 3 - tall */}
          <div className="row-span-2 relative rounded-[24px] overflow-hidden group shadow-lg hover:shadow-xl transition-all duration-500">
            <SmartImage
              src={items[2].image}
              alt={items[2].title}
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-sm sm:text-base font-bold text-white">{items[2].title}</h3>
              <p className="text-xs text-pink-100 mt-1">Personalized & unique</p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="col-span-2 relative rounded-[24px] overflow-hidden group shadow-lg hover:shadow-xl transition-all duration-500">
            <SmartImage
              src={items[3].image}
              alt={items[3].title}
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <span className="text-xs uppercase tracking-[0.2em] text-amber-300 bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full mb-1 inline-block">
                Editor's Choice
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white">{items[3].title}</h3>
            </div>
          </div>

          {/* Card 5 */}
          <div className="relative rounded-[24px] overflow-hidden group shadow-lg hover:shadow-xl transition-all duration-500">
            <SmartImage
              src={items[4].image}
              alt={items[4].title}
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-sm sm:text-base font-bold text-white">{items[4].title}</h3>
            </div>
          </div>

          {/* Card 6 */}
          <div className="relative rounded-[24px] overflow-hidden group shadow-lg hover:shadow-xl transition-all duration-500">
            <SmartImage
              src={items[5].image}
              alt={items[5].title}
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h3 className="text-sm sm:text-base font-bold text-white">{items[5].title}</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}