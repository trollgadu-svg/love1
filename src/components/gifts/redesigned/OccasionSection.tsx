import Link from 'next/link'
import { SmartImage } from '@/components/ui/SmartImage'
import { ArrowRight } from 'lucide-react'

const occasions = [
  { title: 'Birthday Gifts', href: '/gifts/birthday-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781116421/arjun-mj-UEeiZeKFlks-unsplash_ymdfow.jpg' },
  { title: 'Anniversary Gifts', href: '/gifts/anniversary-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780911169/drew-coffman-llWjwo200fo-unsplash_io4dng.jpg' },
  { title: 'Valentine Gifts', href: '/gifts/valentines-day-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/tamara-bellis-IwVRO3TLjLc-unsplash_pwbrfa.jpg' },
  { title: 'Wedding Gifts', href: '/gifts/wedding-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780911169/gift-habeshaw-Fs_c9Dh4BZU-unsplash_y3g2u5.jpg' },
  { title: 'Proposal Gifts', href: '/gifts/proposal-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780911838/everton-vila-AsahNlC0VhQ-unsplash_xcml4m.jpg' },
  { title: 'Christmas Gifts', href: '/gifts/christmas-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780932093/lon-christensen-GVGBs3oN6pg-unsplash_tajr7i.jpg' },
  { title: 'Long Distance Gifts', href: '/gifts/long-distance-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/harper-sunday-uRuF9ABj0NY-unsplash_lzjp6i.jpg' },
  { title: 'Apology Gifts', href: '/gifts/apology-gifts', image: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998538/maddi-bazzocco-lk7s8i5NdqE-unsplash_b8w2ee.jpg' },
]

export default function OccasionSection() {
  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600">Gift Ideas By Occasion</p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Find The Perfect Gift For Every Moment</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {occasions.map((item, i) => (
            <Link
              key={i}
              href={item.href}
              className="group block rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-1"
            >
              <div className="relative h-32 sm:h-40 overflow-hidden">
                <SmartImage
                  src={item.image}
                  alt={item.title}
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  aspectRatio="4/3"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              <div className="p-4">
                <h3 className="text-sm sm:text-base font-bold text-gray-900 group-hover:text-pink-600 transition-colors">{item.title}</h3>
                <div className="mt-2 text-pink-600 font-semibold text-xs inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all">
                  Explore <ArrowRight className="h-3 w-3" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}