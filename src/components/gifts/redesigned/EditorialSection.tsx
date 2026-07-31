import { SmartImage } from '@/components/ui/SmartImage'

const editorialImgs = [
  { src: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/tamara-bellis-IwVRO3TLjLc-unsplash_pwbrfa.jpg', alt: 'Luxury romantic gift display with silk ribbons' },
  { src: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998542/harper-sunday-uRuF9ABj0NY-unsplash_lzjp6i.jpg', alt: 'Couple sharing an elegant dinner experience' },
  { src: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998537/nexaro-studio-FgTgTAyCgwQ-unsplash_adq5en.jpg', alt: 'Wrapped keepsake gift box with gold accents' },
  { src: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/carlos-esteves-1MWbwTaeJIA-unsplash_egsyva.jpg', alt: 'Luxury travel gift set with candlelight' },
  { src: 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1780998539/sabrianna-AhIQL2CKq7g-unsplash_ipff5t.jpg', alt: 'Romantic gift presentation with soft lighting' },
]

const editorialSections = [
  {
    id: 'girlfriend',
    title: 'Romantic Gifts For Girlfriend',
    introduction: 'The best romantic gifts for your girlfriend are the ones that feel like they were chosen with her heart in mind.',
    subsections: [
      { heading: 'Start with stories she loves', content: 'Pay attention to the details she mentions most: the art she admires, the perfume notes she loves, and the quiet hobbies she returns to.' },
      { heading: 'Personalize the feeling', content: 'Custom engraving, initials, and exact dates make a simple gift sing.' },
    ],
    conclusion: 'Romantic gifts for girlfriend are strongest when they combine intimacy, story, and presentation.',
  },
  {
    id: 'boyfriend',
    title: 'Romantic Gifts For Boyfriend',
    introduction: 'Romantic gifts for your boyfriend should feel thoughtful, unexpected, and grounded in the parts of his personality.',
    subsections: [
      { heading: 'Lead with his passions', content: 'Choose gifts that reflect what he already loves and what he has not yet treated himself to.' },
      { heading: 'Make luxury feel easy', content: 'A romantic gift for boyfriend can be a premium experience delivered in a way that feels effortless.' },
    ],
    conclusion: 'The most powerful romantic gifts for boyfriend combine personal context with quality and ease.',
  },
  {
    id: 'luxury',
    title: 'Luxury Romantic Gifts',
    introduction: 'Luxury romantic gifts are not defined solely by price. They are defined by exceptional quality, thoughtful curation.',
    subsections: [
      { heading: 'Choose craftsmanship first', content: 'A luxury romantic gift should feel refined the moment it is held.' },
      { heading: 'Pair luxury with intimacy', content: 'The most memorable luxury gifts are the ones that feel personal.' },
    ],
    conclusion: 'Luxury romantic gifts work best when built around your partner\'s tastes.',
  },
]

interface EditorialSectionProps {
  compact?: boolean;
}

export default function EditorialSection({ compact = false }: EditorialSectionProps) {
  const sections = compact ? editorialSections.slice(0, 2) : editorialSections
  return (
    <section className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 bg-[#fffdf9]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600">Gift Guides</p>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3">Curated Editorial Collections</h2>
        </div>
        <div className="space-y-16">
          {sections.map((section, index) => {
            const image = editorialImgs[index % editorialImgs.length]
            const inverted = index % 2 === 1
            return (
              <article key={section.id} className={`grid gap-8 lg:gap-10 items-center lg:grid-cols-2 ${inverted ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={`${inverted ? 'lg:col-start-2' : ''}`}>
                  <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-pink-600">Gift Category</p>
                  <h3 className="mt-3 text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">{section.title}</h3>
                  <p className="mt-4 text-gray-600 leading-relaxed">{section.introduction}</p>
                  <div className="mt-6 space-y-5">
                    {section.subsections.map((block, bi) => (
                      <div key={bi}>
                        <h4 className="text-base sm:text-lg font-bold text-gray-900">{block.heading}</h4>
                        <p className="mt-1.5 text-gray-600 text-sm leading-relaxed">{block.content}</p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-6 text-gray-700 italic text-sm">{section.conclusion}</p>
                </div>
                <div className={`${inverted ? 'lg:col-start-1' : ''} relative overflow-hidden rounded-[28px] bg-slate-950 shadow-xl aspect-[4/5] sm:min-h-[450px]`}>
                  <SmartImage src={image.src} alt={image.alt} className="object-cover" aspectRatio="4/5" />
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}