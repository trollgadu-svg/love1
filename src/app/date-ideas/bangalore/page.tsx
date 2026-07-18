import { Metadata } from "next"
import { getSEOTitle } from '@/lib/seo-utils';;
import DateIdeasLocationPage, { LocationData } from "@/components/dateIdeas/DateIdeasLocationPage";

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  metadataBase: new URL("https://myloveverse.com"),
  title: optimizedTitle || "25 Best Date Ideas In Bangalore (2026) | LoveVerse",
  description:
    "Romantic cafés, rooftop restaurants, garden escapes and luxury experiences designed for couples in Bangalore. Discover 25 curated date ideas in India's garden city.",
  keywords: [
    "date ideas in bangalore",
    "romantic places in bangalore for couples",
    "bangalore date ideas",
    "romantic things to do in bangalore",
    "couple activities in bangalore",
    "bangalore romantic spots",
    "loveverse bangalore dates",
  ],
  applicationName: "LoveVerse",
  creator: "LoveVerse Editorial Team",
  publisher: "LoveVerse",
  category: "Date Ideas",

  authors: [
    {
      name: "LoveVerse Editorial Team",
      url: "https://myloveverse.com/authors/loveverse-editorial-team",
    },
  ],

  alternates: {
    canonical: "https://myloveverse.com/date-ideas/bangalore",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },

  openGraph: {
    title: "25 Best Date Ideas In Bangalore For Couples (2026)",
    description:
      "Romantic cafés, rooftop restaurants, garden escapes and luxury experiences designed for couples in Bangalore. Explore 25 curated date ideas.",
    url: "https://myloveverse.com/date-ideas/bangalore",
    siteName: "LoveVerse",
    type: "article",
    locale: "en_US",
    publishedTime: "2026-06-01",
    modifiedTime: new Date().toISOString().split("T")[0],
    section: "Date Ideas",
    tags: ["Bangalore", "Date Ideas", "Romantic Places Bangalore", "Couple Activities Bangalore"],
    images: [
      {
        url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1800&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Date Ideas In Bangalore",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "25 Best Date Ideas In Bangalore (2026) | LoveVerse",
    description:
      "Romantic cafés, rooftop restaurants, garden escapes and luxury experiences designed for couples in Bangalore. Explore 25 curated date ideas.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1800&auto=format&fit=crop",
        alt: "Date Ideas In Bangalore",
      },
    ],
  },
};

const bangaloreData: LocationData = {
  slug: "bangalore",
  city: "Bangalore",
  seoTitle: "25 Best Date Ideas In Bangalore For Couples (2026) | LoveVerse",
  seoDescription:
    "Romantic cafés, rooftop restaurants, garden escapes and luxury experiences designed for couples in Bangalore. Discover 25 curated date ideas in India's garden city.",
  heroTitle: "Best Date Ideas In Bangalore",
  heroText:
    "Romantic cafés, rooftop restaurants, garden escapes and luxury experiences designed for couples in Bangalore.",
  heroImage:
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2000&auto=format&fit=crop",
  heroImageAlt: "Romantic Date Ideas In Bangalore",
  editorIntro:
    "Bangalore, India's garden city, is a paradise for couples seeking memorable date experiences. With its pleasant year-round weather, lush green spaces like Cubbon Park, vibrant café culture, and sophisticated rooftop dining scenes, the city offers endless romantic possibilities. From watching the sunrise at Nandi Hills and wine tasting at local vineyards to luxury couple spa days and weekend staycations at boutique resorts, our curated guide features 25 unforgettable date ideas in Bangalore that will help you and your partner create lasting memories in this beautiful city.",

  topDateIdeas: [
    {
      title: "Cubbon Park Walk",
      description: "Stroll hand-in-hand through Bangalore's iconic green lung. Perfect for morning or evening walks amidst lush greenery.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Nandi Hills Sunrise",
      description: "Drive to Nandi Hills early morning to watch the sunrise together. A magical experience overlooking misty valleys.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Wine Tasting Date",
      description: "Visit a local winery in the Nandi Hills region for a romantic wine tasting session with vineyard views.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Luxury Rooftop Dinner",
      description: "Dine under the stars at one of Bangalore's premium rooftop restaurants with stunning city skyline views.",
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "UB City Date",
      description: "Explore luxury shopping, fine dining, and art galleries at UB City, Bangalore's premium lifestyle destination.",
      image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Couple Spa Day",
      description: "Indulge in a luxury couple spa treatment at one of Bangalore's finest wellness retreats.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Art Café Date",
      description: "Visit Bangalore's quirky art cafés in Indiranagar or Koramangala for great coffee and creative vibes.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Weekend Staycation",
      description: "Book a romantic staycation at a boutique resort on the outskirts of Bangalore for a peaceful getaway.",
      image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Botanical Garden Date",
      description: "Explore the lush Lalbagh Botanical Garden with your partner, famous for its flower shows and serene lake.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
    {
      title: "Coffee Trail Experience",
      description: "Go on a coffee trail visiting Bangalore's best specialty coffee roasters and cafés in Indiranagar.",
      image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?q=80&w=1800&auto=format&fit=crop",
      category: "top",
    },
  ],

  luxuryExperiences: [
    {
      title: "Private Dinner at Skyye Lounge",
      description: "Experience Bangalore's most iconic rooftop lounge with panoramic views, craft cocktails, and a private dining setup.",
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
      category: "luxury",
    },
    {
      title: "Luxury Spa at The Oberoi",
      description: "World-class couple spa treatments with personalized wellness therapies at Bangalore's finest luxury hotel.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
      category: "luxury",
    },
    {
      title: "Weekend at Evolve Back",
      description: "A luxury resort stay on the outskirts of Bangalore with private pool villas and gourmet dining experiences.",
      image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=1800&auto=format&fit=crop",
      category: "luxury",
    },
  ],

  budgetDateIdeas: [
    {
      title: "Cubbon Park Picnic",
      description: "Pack a simple picnic and enjoy a relaxing afternoon at Cubbon Park with your partner.",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1800&auto=format&fit=crop",
      category: "budget",
    },
    {
      title: "Church Street Café Hop",
      description: "Explore the charming cafés and bookstores on Church Street for a cozy, budget-friendly date.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
      category: "budget",
    },
    {
      title: "Commercial Street Shopping",
      description: "Browse through vibrant markets on Commercial Street for unique finds and street food.",
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
      category: "budget",
    },
  ],

  dateIdeasByTime: [
    {
      title: "Nandi Hills Sunrise",
      description: "Early morning drive to Nandi Hills for a breathtaking sunrise over the valleys.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
    {
      title: "Afternoon Art & Coffee",
      description: "Visit Bangalore's art galleries followed by specialty coffee in Indiranagar.",
      image: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
    {
      title: "Sunset At Ulsoor Lake",
      description: "Enjoy a peaceful sunset boat ride at Ulsoor Lake in the heart of the city.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
    {
      title: "Late Night Rooftop",
      description: "End the evening with cocktails at a chic rooftop bar in MG Road or Indiranagar.",
      image: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1800&auto=format&fit=crop",
      category: "time",
    },
  ],

  perfectFor: [
    "Café Dates",
    "Sunrise Trips",
    "Wine Tasting",
    "Garden Walks",
    "Rooftop Dining",
    "Spa Retreats",
    "Art Lovers",
    "Staycations",
  ],

  faqData: [
    {
      question: "What are the best romantic places in Bangalore for couples?",
      answer:
        "The most romantic places in Bangalore for couples include Cubbon Park for peaceful walks, Nandi Hills for sunrise views, UB City for luxury dates, Indiranagar's cafés for cozy coffee dates, and the rooftop restaurants on MG Road for fine dining with skyline views.",
    },
    {
      question: "What are some budget-friendly date ideas in Bangalore?",
      answer:
        "Budget-friendly date ideas in Bangalore include picnicking at Cubbon Park, café hopping on Church Street, exploring Commercial Street market, visiting Vidhana Soudha and surrounding gardens, watching a play at Ranga Shankara, and taking a walk around Ulsoor Lake.",
    },
    {
      question: "What are good evening date ideas in Bangalore?",
      answer:
        "Evening date ideas in Bangalore include dinner at a rooftop restaurant on MG Road, drinks at Skyye Lounge, a walk through Indiranagar's 100 Feet Road with its vibrant cafés, catching a movie at PVR cinemas, and live music performances at Blue Frog or The Humming Tree.",
    },
    {
      question: "Where can I go for a luxury date in Bangalore?",
      answer:
        "For a luxury date in Bangalore, book dinner at Skyye Lounge, enjoy a couple spa at The Oberoi or ITC Gardenia, stay at a boutique resort like Evolve Back, experience fine dining at Olive Beach, or book a private wine tasting at a Nandi Hills vineyard.",
    },
    {
      question: "What are the best outdoor date spots in Bangalore?",
      answer:
        "The best outdoor date spots in Bangalore are Cubbon Park for morning walks, Lalbagh Botanical Garden for nature lovers, Nandi Hills for sunrise drives, Ulsoor Lake for boat rides, and the occasional flower shows at the Glass House in Lalbagh.",
    },
  ],

  relatedDestinations: [
    { name: "Date Ideas In Mumbai", href: "/date-ideas/mumbai" },
    { name: "Date Ideas In Hyderabad", href: "/date-ideas/hyderabad" },
    { name: "Date Ideas In Delhi", href: "/date-ideas/delhi" },
    { name: "Date Ideas In Goa", href: "/date-ideas/goa" },
    { name: "Date Ideas In Paris", href: "/date-ideas/paris" },
    { name: "Date Ideas In Bali", href: "/date-ideas/bali" },
  ],
};

export default function BangaloreDateIdeasPage() {
  return <DateIdeasLocationPage data={bangaloreData} />;
}