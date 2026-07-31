import Link from 'next/link'
import { Gift } from 'lucide-react'

const seoLinks = [
  { title: 'Gifts For Girlfriend', href: '/gifts/gifts-for-girlfriend' },
  { title: 'Gifts For Boyfriend', href: '/gifts/gifts-for-boyfriend' },
  { title: 'Luxury Romantic Gifts', href: '/gifts/luxury-romantic-gifts' },
  { title: 'Anniversary Gifts', href: '/gifts/anniversary-gifts' },
  { title: 'Birthday Gifts', href: '/gifts/birthday-gifts' },
  { title: 'Christmas Gifts', href: '/gifts/christmas-gifts' },
  { title: 'Apology Gifts', href: '/gifts/apology-gifts' },
  { title: 'Long Distance Gifts', href: '/gifts/long-distance-gifts' },
  { title: 'Personalized Gifts', href: '/gifts/personalized-romantic-gifts' },
  { title: 'Experience Gifts', href: '/gifts/experience-gifts-for-couples' },
  { title: 'Valentine Gifts', href: '/gifts/valentines-day-gifts' },
  { title: 'Proposal Gifts', href: '/gifts/proposal-gifts' },
  { title: 'Wedding Gifts', href: '/gifts/wedding-gifts' },
  { title: 'Soulmate Gifts', href: '/gifts/soulmate-gifts' },
  { title: 'Gifts For Wife', href: '/gifts/gifts-for-wife' },
  { title: 'Gifts For Husband', href: '/gifts/gifts-for-husband' },
  { title: 'Under ₹500 Gifts', href: '/gifts/under-500' },
  { title: 'Under ₹1,000 Gifts', href: '/gifts/under-1000' },
  { title: 'Under ₹2,000 Gifts', href: '/gifts/under-2000' },
  { title: 'Under ₹5,000 Gifts', href: '/gifts/under-5000' },
  { title: 'Under ₹10,000 Gifts', href: '/gifts/under-10000' },
  { title: 'Surprise Box Ideas', href: '/gifts/romantic-surprise-box-ideas' },
]

export default function InternalLinkingHub() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600">Explore More</p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Continue Exploring LoveVerse</h2>
          <p className="text-gray-600 mt-3">Navigate our complete editorial collection of romantic gift guides.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {seoLinks.map((link, i) => (
            <Link
              key={i}
              href={link.href}
              className="group flex items-center gap-2.5 rounded-xl bg-gray-50 border border-gray-100 p-3 sm:p-4 shadow-sm hover:shadow-lg hover:border-pink-200 transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="flex-shrink-0 h-7 w-7 rounded-lg bg-pink-100 flex items-center justify-center">
                <Gift className="h-3.5 w-3.5 text-pink-600" />
              </div>
              <span className="text-xs sm:text-sm font-semibold text-gray-900 group-hover:text-pink-600 transition-colors leading-tight">{link.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}