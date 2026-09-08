import Link from 'next/link'

const milestones = [
  { title: 'First Date', detail: 'The beginning of your story', href: '/gifts/gifts-for-girlfriend#first-date' },
  { title: 'First Month', detail: 'A small celebration', href: '/gifts/gifts-for-boyfriend#first-month' },
  { title: '6 Months', detail: 'Honoring your bond', href: '/gifts/anniversary-gifts#6-months' },
  { title: '1 Year', detail: 'A milestone anniversary', href: '/gifts/anniversary-gifts#one-year' },
  { title: 'Proposal', detail: 'The promise of forever', href: '/gifts/proposal-gifts#proposal' },
  { title: 'Wedding', detail: 'The start of married life', href: '/gifts/wedding-gifts#wedding' },
]

export default function TimelineSection() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600">Relationship Milestones</p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">A Love Story Timeline</h2>
        </div>
        <div className="relative">
          <div className="hidden lg:block absolute top-8 left-0 right-0 h-0.5 bg-pink-200" />
          <div className="grid grid-cols-1 lg:grid-cols-6 gap-6 lg:gap-0 lg:relative">
            {milestones.map((item, i) => (
              <Link key={i} href={item.href} className="group lg:text-center lg:pt-16 lg:px-3 block">
                <div className="hidden lg:flex justify-center mb-4">
                  <div className="h-4 w-4 rounded-full bg-pink-400 ring-4 ring-pink-100 group-hover:ring-pink-200 transition-all group-hover:scale-125" />
                </div>
                <div className="lg:hidden flex items-center gap-4 mb-3">
                  <div className="h-3 w-3 rounded-full bg-pink-400 shrink-0" />
                  <div className="h-0.5 flex-1 bg-pink-200" />
                </div>
                <div>
                  <span className="text-xs font-bold text-pink-500">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-pink-600 transition-colors mt-1">{item.title}</h3>
                  <p className="text-gray-500 text-sm mt-1">{item.detail}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}