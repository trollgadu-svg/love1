const fs = require('fs');
const path = require('path');
const filePath = path.join(__dirname, '../src/app/gifts/gifts-for-boyfriend/page.tsx');
let text = fs.readFileSync(filePath, 'utf8');
text = text.replace(/\r\n/g, '\n');
const start = text.indexOf('\n  return (\n') + 1;
const end = text.lastIndexOf('  );\n}');
if (start < 0 || end < 0) {
  throw new Error('Could not locate return block boundaries');
}
const newBlock = `  const personalityCards = personalityCategories.map((label) => ({
    title: label,
    description: 'Gift ideas tailored for a ' + label.toLowerCase() + ' boyfriend, designed to feel personal, thoughtful, and memorable.',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80',
  }));

  const loveStories = signatureStories.map((story) => ({
    slug: story.title.toLowerCase().replace(/\\s+/g, '-'),
    title: story.title,
    excerpt: story.description,
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
  }));

  const featuredGalleryCards = [
    {
      title: 'Gift & Experience Pairings',
      excerpt: 'Match a romantic dinner or adventure with a thoughtful keepsake to create a complete memorable gift.',
      image: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80',
      href: '/gifts/experience-gifts-for-couples',
    },
    {
      title: 'Surprise Date Night Ideas',
      excerpt: 'Creative date concepts that elevate a gift into an unforgettable shared moment.',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80',
      href: '/date-ideas',
    },
    {
      title: 'Luxury Romantic Gifts',
      excerpt: 'Premium items that feel elevated, romantic, and perfectly suited for special occasions.',
      image: 'https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=1200&q=80',
      href: '/gifts/luxury-romantic-gifts',
    },
  ];

  const romanticDestinations = [
    {
      title: 'Charming Weekend Escape',
      description: 'A cozy getaway that pairs beautifully with a romantic gift for the full love story experience.',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      theme: 'pink',
    },
    {
      title: 'City Date Night',
      description: 'Urban adventures and elegant experiences that complement gifts for him.',
      image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
      theme: 'white',
    },
    {
      title: 'Adventure Weekend',
      description: 'Bold, unforgettable experiences for a gift that feels exciting and meaningful.',
      image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
      theme: 'dark',
    },
  ];

  const pageLayoutProps = {
    hero: {
      badge: 'Gift Guide For Him',
      heading: 'Best Gifts For Boyfriend',
      highlight: 'Romantic, Personalized & Luxury Ideas',
      description: 'Discover thoughtfully curated gifts for every personality, budget, and special occasion so your boyfriend feels celebrated and cherished.',
      ctaButtons: [
        { href: '/gifts', label: 'Browse All Gift Categories' },
        { href: '/contact-us-surprise', label: 'Plan A Surprise' },
      ],
      theme: 'white',
    },
    quickFinder: [
      {
        icon: <Headphones className="w-5 h-5 text-indigo-500" />,
        label: 'Tech Lovers',
        description: 'Gadgets and accessories he will use every day.',
        href: '/gifts/gifts-for-boyfriend#trending',
      },
      {
        icon: <Watch className="w-5 h-5 text-blue-500" />,
        label: 'Luxury Gifts',
        description: 'Premium keepsakes and elevated experiences.',
        href: '/gifts/luxury-romantic-gifts',
      },
      {
        icon: <MapPin className="w-5 h-5 text-pink-500" />,
        label: 'Experience Gifts',
        description: 'Shared adventures and unforgettable dates.',
        href: '/gifts/experience-gifts-for-couples',
      },
      {
        icon: <Gamepad2 className="w-5 h-5 text-violet-500" />,
        label: 'Passion-Based Gifts',
        description: 'Items that match his hobbies and personality.',
        href: '/gifts/gifts-for-boyfriend#personalized',
      },
    ],
    giftOccasions: [
      {
        title: 'Birthday & Celebration',
        description: 'Make his special day feel unforgettable with thoughtful gifts and experiences.',
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80',
        href: '/gifts/gifts-for-boyfriend#birthday',
      },
      {
        title: 'Anniversary & Milestones',
        description: 'Personalized and romantic presents that honor your story together.',
        image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80',
        href: '/gifts/anniversary-gifts',
      },
      {
        title: 'Just Because',
        description: 'Small but meaningful surprises that show you care any day of the year.',
        image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1200&q=80',
        href: '/gifts/gifts-for-boyfriend',
      },
    ],
    topGifts,
    personalityCards,
    loveStories,
    featuredGalleryCards,
    luxuryOptions,
    romanticDestinations,
    loveLanguageGifts,
    relationshipStages: [
      {
        label: 'New Relationship',
        description: 'Choose thoughtful gifts that show you understand his interests and spark excitement.',
      },
      {
        label: 'Established Love',
        description: 'Go for sentimental, personalized, or premium items that feel meaningful and polished.',
      },
      {
        label: 'Long-Term Partner',
        description: 'Balance practical everyday gifts with experiences that deepen your bond.',
      },
    ],
    faqs,
    relatedGuides: [
      { title: 'Gifts For Girlfriend', href: '/gifts/gifts-for-girlfriend', description: 'Romantic gifts for her.' },
      { title: 'Luxury Romantic Gifts', href: '/gifts/luxury-romantic-gifts', description: 'Premium gifts for special moments.' },
      { title: 'Experience Gifts For Couples', href: '/gifts/experience-gifts-for-couples', description: 'Memorable experiences for two.' },
      { title: 'Personalized Romantic Gifts', href: '/gifts/personalized-romantic-gifts', description: 'Custom gifts that tell your story.' },
    ],
    editorialSections: [
      {
        heading: 'How To Choose The Right Gift',
        content: 'Focus on his hobbies, your shared story, and a personalized touch to make any gift feel meaningful.',
      },
      {
        heading: 'Best Gifts By Personality',
        content: 'From tech lovers to romantics, match the present to what brings him joy every day.',
      },
      {
        heading: 'Make The Moment Special',
        content: 'Presentation, timing, and a personal note are what turn a gift into a lasting memory.',
      },
    ],
    finalCTA: {
      title: 'Ready to gift him something unforgettable?',
      description: 'Browse the LoveVerse gift guide for boyfriend ideas, personalize your choice, and create a romantic surprise he will cherish.',
      buttonText: 'Explore Gifts For Boyfriend',
      buttonHref: '/gifts/gifts-for-boyfriend',
      theme: 'pink',
    },
  };

  return (
    <>
      <GiftGuidePageLayout {...pageLayoutProps} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
`;
const out = text.slice(0, start) + newBlock + text.slice(end + '  );\n}'.length);
fs.writeFileSync(filePath, out.replace(/\n/g, '\r\n'), 'utf8');
console.log('wrote');
