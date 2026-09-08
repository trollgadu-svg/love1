import type { Metadata } from "next";
import Link from "next/link";
import { SmartImage } from "@/components/ui/SmartImage";
import {
  ArrowRight,
  Heart,
  Clock,
  CheckCircle,
  Star,
  Shield,
  User,
  Calendar,
  DollarSign,
} from "lucide-react";

// ── Metadata ────────────────────────────────────────────────────────────────

const SLUG = "proposal-ideas-for-girlfriend";
const CANONICAL_URL = `https://www.myloveverse.com/proposal-ideas/${SLUG}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: "60+ Best Proposal Ideas for Girlfriend – Romantic, Unique & Budget-Friendly",
  description:
    "Discover 60+ romantic proposal ideas for girlfriend. From surprise bedroom setups to candlelit dinners, beach proposals, birthday surprises, and budget-friendly plans — find the perfect way to ask 'Will you marry me?'",
  keywords: [
    "proposal ideas for girlfriend",
    "romantic proposal ideas for girlfriend",
    "best proposal ideas for girlfriend",
    "marriage proposal ideas for girlfriend",
    "proposal ideas at home for girlfriend",
    "surprise proposal ideas for girlfriend",
    "proposal decoration ideas for girlfriend",
    "cute proposal ideas for girlfriend",
    "simple proposal ideas for girlfriend",
    "birthday proposal ideas for girlfriend",
    "proposal speech for girlfriend",
    "proposal setup for girlfriend",
    "proposal ideas in india",
    "low budget proposal ideas for girlfriend",
    "luxury proposal ideas for girlfriend",
    "proposal planning ideas",
  ],
  alternates: { canonical: CANONICAL_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "60+ Best Proposal Ideas for Girlfriend – Romantic, Unique & Budget-Friendly",
    description:
      "Discover 60+ romantic proposal ideas for girlfriend. From surprise bedroom setups to candlelit dinners, beach proposals, birthday surprises, and budget-friendly plans.",
    url: CANONICAL_URL,
    siteName: "LoveVerse",
    locale: "en_US",
    type: "article",
    publishedTime: "2026-03-10",
    modifiedTime: "2026-07-23",
    images: [
      {
        url: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984914/resized_valeriia-bugaiova-_pPHgeHz1uk-unsplash_ujbo55.webp",
        width: 1200,
        height: 630,
        alt: "Romantic proposal ideas for girlfriend with rose petals and candles",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "60+ Best Proposal Ideas for Girlfriend – Romantic, Unique & Budget-Friendly",
    description:
      "Discover 60+ romantic proposal ideas for girlfriend. From surprise bedroom setups to candlelit dinners, beach proposals, birthday surprises, and budget-friendly plans.",
    images: [
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984914/resized_valeriia-bugaiova-_pPHgeHz1uk-unsplash_ujbo55.webp",
    ],
  },
};

// ── Data ────────────────────────────────────────────────────────────────────

interface ProposalIdeaEntry {
  title: string;
  slug: string;
  description: string;
  image: string;
  category: string;
  budget: string;
  difficulty: string;
  timeNeeded: string;
  decoration: string;
  bestFor: string;
  pros: string[];
  cons: string[];
  photographyTips: string[];
  upgradeIdeas: string[];
}

const proposalIdeasList: ProposalIdeaEntry[] = [
  // ───── AT HOME ─────
  {
    title: "Candlelit Living Room Surprise",
    slug: "candlelit-living-room-surprise",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780932093/lon-christensen-GVGBs3oN6pg-unsplash_tajr7i.jpg",
    category: "At Home",
    description: "Transform your living room into an intimate candlelit sanctuary with dozens of candles, rose petals and soft throws. Propose in the warm glow of flickering flames surrounded by the comfort of home.",
    budget: "$100 - $300",
    difficulty: "Easy",
    timeNeeded: "2-3 hours",
    decoration: "50+ candles, rose petals, fairy lights, soft blankets",
    bestFor: "Couples who love cosy, intimate evenings at home",
    pros: ["Extremely affordable and easy to set up", "Creates a romantic and warm atmosphere", "Perfect for evening proposals", "Minimal planning required"],
    cons: ["Requires managing open flames safely", "Best suited for evening or after dark", "Photography needs extra care with low light"],
    photographyTips: ["Use a wide aperture lens (f/1.8 or lower) to capture candlelight glow", "Place candles in the foreground for soft bokeh effects", "Shoot in manual mode with low ISO (400-800) for warm tones"],
    upgradeIdeas: ["Add a moving slideshow of your photos on the TV", "Create a personalised playlist playing softly in the background", "Scatter handwritten notes along the candle pathway"],
  },
  {
    title: "Breakfast in Bed Surprise",
    slug: "breakfast-in-bed-surprise",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781718355/image-8_qwmldl.webp",
    category: "At Home",
    description: "Serve a beautifully arranged breakfast in bed with fresh flowers, her favourite morning treats and the ring box hidden beneath a napkin or beside the coffee cup.",
    budget: "$50 - $150",
    difficulty: "Very Easy",
    timeNeeded: "45 min - 1.5 hours",
    decoration: "Breakfast tray, fresh flowers, candles, small banner",
    bestFor: "Morning people and partners who love slow, cosy starts",
    pros: ["Low cost and simple", "Feels natural and effortless", "Perfect for partners who appreciate thoughtful gestures", "Requires almost no planning"],
    cons: ["Not ideal if your partner isn't a morning person", "Limited photo opportunities compared to evening setups", "Food needs to be prepared at the right time"],
    photographyTips: ["Use soft morning light from the window", "Capture the tray spread from above (flat lay style)", "Capture candid reaction as they notice the ring box"],
    upgradeIdeas: ["Include a personalised menu card", "Add a small bouquet of favourite flowers in a vase", "Serve champagne or mimosas to make it extra special"],
  },
  {
    title: "Living Room Scavenger Hunt",
    slug: "living-room-scavenger-hunt-girlfriend",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804684/resized_vita-vilcina-KtOid0FLjqU-unsplash_jw00vj.webp",
    category: "At Home",
    description: "Hide clues around your home that lead your girlfriend through memories of your relationship, ending with the ring in a final treasure box.",
    budget: "$30 - $100",
    difficulty: "Moderate",
    timeNeeded: "3-4 hours planning, 30-60 min execution",
    decoration: "Envelopes, clue cards, small mementos, photos",
    bestFor: "Couples who love games, puzzles and storytelling",
    pros: ["Incredibly personal and interactive", "Builds anticipation and emotion gradually", "Celebrates your entire relationship journey", "Works for any budget"],
    cons: ["Requires significant planning and creativity", "May not suit partners who dislike surprises or puzzles", "Clues can be lost or misunderstood under pressure"],
    photographyTips: ["Station a friend or tripod camera at the final location", "Capture each clue being discovered", "Film the reveal of the final location for a keepsake video"],
    upgradeIdeas: ["Include a small gift or memory item with each clue", "End with a hidden photographer capturing the moment", "Create a custom map or illustrated clue booklet"],
  },
  {
    title: "Movie Night Surprise Proposal",
    slug: "movie-night-surprise-girlfriend",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781718355/image-8_qwmldl.webp",
    category: "At Home",
    description: "Set up a personalised movie night with a custom video montage of your relationship that ends with 'Will you marry me?' on screen.",
    budget: "$50 - $200",
    difficulty: "Moderate",
    timeNeeded: "2-3 days planning, 2 hours setup",
    decoration: "Blankets, pillows, cinema-style snacks, string lights",
    bestFor: "Couples who bonded over movies and TV shows",
    pros: ["Deeply personal with a surprise video element", "Cosy and comfortable setting reduces nerves", "Creative way to tell your love story", "Easy to capture on camera"],
    cons: ["Requires video editing skills or time to create the montage", "Technical difficulties can ruin the surprise", "Needs a screen and sound system set up in advance"],
    photographyTips: ["Set up a camera facing the couple to capture reaction", "Use warm lighting to match the cosy cinema feel", "Capture the moment they look from the screen to the ring"],
    upgradeIdeas: ['Create VIP "premier night" tickets for her', "Serve gourmet popcorn and favourite drinks", "Add a red carpet runner leading to the living room"],
  },
  {
    title: "Puzzle Piece Love Story",
    slug: "puzzle-piece-love-story",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804684/resized_philip-jahn-PYkpulrIMG0-unsplash_prrnqi.webp",
    category: "At Home",
    description: "Create a custom jigsaw puzzle with a photo of you two that, when completed, reveals 'Will you marry me?' in the centre.",
    budget: "$30 - $100",
    difficulty: "Moderate",
    timeNeeded: "1-2 hours (plus puzzle assembly time)",
    decoration: "Custom puzzle, table setup, soft lighting",
    bestFor: "Couples who enjoy quiet, focused activities together",
    pros: ["Unique and creative approach", "Builds anticipation as the puzzle comes together", "Custom and personal to your relationship", "Makes a great keepsake afterwards"],
    cons: ["Partner may not finish the puzzle in one sitting", "Requires ordering the custom puzzle in advance", "Not ideal for partners who dislike puzzles"],
    photographyTips: ["Set up a time-lapse camera to capture the puzzle being assembled", "Photograph the moment they place the final piece", "Capture close-ups of the finished puzzle with the ring"],
    upgradeIdeas: ["Use a photo from a meaningful trip or milestone", "Glue and frame the completed puzzle as a keepsake", "Hide the ring under the puzzle box with a note"],
  },
  {
    title: "Cook Her Favourite Dinner",
    slug: "cook-her-favourite-dinner",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781719182/resized_pexels-bertellifotografia-12802221_zvgt2o.webp",
    category: "At Home",
    description: "Cook her absolute favourite meal from appetiser to dessert. Present the ring with the final course or hide it under the napkin.",
    budget: "$100 - $300",
    difficulty: "Moderate",
    timeNeeded: "3-5 hours",
    decoration: "Table linens, candles, flowers, favourite drinks",
    bestFor: "Foodie couples with a clear favourite cuisine",
    pros: ["Shows deep thoughtfulness", "Creates a familiar, comforting atmosphere", "Every course builds towards the big moment", "Highly personal and memorable"],
    cons: ["Cooking a multi-course meal is stressful", "Requires advanced planning for ingredients", "Food allergies need careful attention"],
    photographyTips: ["Capture each course as it's served", "Photograph the table setting in detail before they sit", "Record the moment they discover the ring with the final course"],
    upgradeIdeas: ['Recreate the meal from your first date', "Print a custom menu card explaining why each dish was chosen", "Pair each course with a note about a fond memory"],
  },
  // ───── BEDROOM ─────
  {
    title: "Rose Petal Bedroom Surprise",
    slug: "rose-petal-bedroom-surprise",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984913/resized_valeriia-bugaiova-_pPHgeHz1uk-unsplash_ujbo55.webp",
    category: "Bedroom",
    description: "Create a romantic bedroom surprise with rose petals leading to the bed, balloon decorations and a personalised message that ends with the ring.",
    budget: "$150 - $400",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Rose petals, heart-shaped balloons, banner, fairy lights",
    bestFor: "Couples who want a private, deeply personal proposal",
    pros: ["Most private and intimate setting possible", "Quick and easy to set up", "Highly personal with inside jokes and memories", "Perfect for introverted partners"],
    cons: ["Less dramatic than outdoor or public proposals", "Cleaning up rose petals takes time", "May feel less special if you always spend time in the bedroom"],
    photographyTips: ["Use natural window light for soft photos", "Photograph the rose petal trail before the reveal", "Capture the ring placed on a pillow or in a velvet box"],
    upgradeIdeas: ['Write "Marry Me?" in rose petals on the bed', "Add a small gift box with a love letter beside the ring", "Create a photo timeline on the wall from your relationship"],
  },
  {
    title: "Pillow Talk Surprise Proposal",
    slug: "pillow-talk-surprise-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984913/resized_valeriia-bugaiova-_pPHgeHz1uk-unsplash_ujbo55.webp",
    category: "Bedroom",
    description: "Place the ring box under her pillow with a heartfelt note. When she goes to bed, she discovers it. Simple, sweet and intimate.",
    budget: "$0 - $30",
    difficulty: "Very Easy",
    timeNeeded: "5 minutes",
    decoration: "Pillow, note card, optional rose on the bed",
    bestFor: "Couples with a simple, quiet love style",
    pros: ["Extremely simple and quick", "Zero cost if you use a note you already have", "Very intimate and private", "Perfect for low-key partners"],
    cons: ["Very simple — may not feel special enough", "Partner may find the ring before the intended moment", "No dramatic build-up or reveal"],
    photographyTips: ["Capture the pillow with the ring box on top before they see it", "Photograph their reaction as they lift the pillow", "Get a simple, intimate shot of the ring on the bed"],
    upgradeIdeas: ["Add a trail of rose petals from the door to the bed", "Write a longer love letter to accompany the ring", "Have a favourite song playing when they enter the bedroom"],
  },
  {
    title: "Letter Jar of Love",
    slug: "letter-jar-of-love",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804684/resized_vita-vilcina-KtOid0FLjqU-unsplash_jw00vj.webp",
    category: "Bedroom",
    description: "Fill a large jar with 365 handwritten notes — one for every day of the year — each containing a reason you love her. The final note says 'Will you marry me?'",
    budget: "$20 - $50",
    difficulty: "Moderate",
    timeNeeded: "Several hours over days (writing 365 notes)",
    decoration: "Large glass jar, coloured paper, ribbon, string lights",
    bestFor: "Deeply romantic and sentimental partners",
    pros: ["Incredibly heartfelt and romantic", "Shows immense effort and thought", "Creates a lasting gift they can read all year", "Very low cost"],
    cons: ["Extremely time-consuming to write 365 notes", "Requires planning weeks in advance", "Partner may not read all the notes at once"],
    photographyTips: ["Capture the jar displayed beautifully before they open it", "Photograph them pulling out and reading a few notes", "Get a close-up of the final proposal note in the jar"],
    upgradeIdeas: ["Use different colours of paper for different categories", "Include small memory items inside the jar (ticket stubs, photos)", "Add a ribbon tied around the jar with a bow"],
  },
  {
    title: "Spa Night Relaxation",
    slug: "spa-night-relaxation",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984914/resized_reisetopia-aI6Su7Mu9Ro-unsplash_zgtgcs.webp",
    category: "Bedroom",
    description: "Prepare a luxurious spa night with bath salts, candles, rose petals and soft music. Propose during the relaxing evening after she's completely unwound.",
    budget: "$80 - $200",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Candles, bath salts, rose petals, fluffy towels, bath tray",
    bestFor: "Partners who prioritise relaxation and self-care",
    pros: ["Encourages relaxation before the big moment", "Feels luxurious without a luxury price tag", "Creates a unique and memorable setting", "Works well for partners who love pampering"],
    cons: ["Bathroom space may be limited", "Water and electronics need careful handling", "Proposal timing during a spa treatment can be tricky"],
    photographyTips: ["Use candles as the primary light source for soft images", "Capture the spa setup before your partner arrives", "Focus on candid reactions rather than posed shots"],
    upgradeIdeas: ['Include a personalised "spa menu" for the evening', "Add a silk robe or luxury skincare product as a gift", "Serve champagne or sparkling water with fruit"],
  },
  // ───── BALCONY ─────
  {
    title: "Fairy Light Balcony Wonderland",
    slug: "fairy-light-balcony-girlfriend",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804684/resized_vita-vilcina-KtOid0FLjqU-unsplash_jw00vj.webp",
    category: "Balcony",
    description: "Drape your balcony in hundreds of warm fairy lights, add a small table with flowers and champagne, and propose under the stars right outside your home.",
    budget: "$80 - $200",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "100+ fairy lights, potted plants, small table setup, flowers",
    bestFor: "Couples with a balcony who want a private outdoor moment",
    pros: ["Uses outdoor space you already have", "Feels magical without being expensive", "Perfect for warm evenings", "Provides natural privacy at home"],
    cons: ["Weather-dependent — rain or wind can disrupt the setup", "Small balconies may feel cramped", "Neighbour visibility may be a concern"],
    photographyTips: ["Shoot during golden hour or twilight for the best light balance", "Use the fairy lights as a foreground frame", "Capture silhouette shots against the glowing lights"],
    upgradeIdeas: ["Add a small Bluetooth speaker for romantic music", "Hang personalised photo cards among the lights", "Include a small cheeseboard or dessert table"],
  },
  {
    title: "Sunrise Balcony Breakfast",
    slug: "sunrise-balcony-breakfast-girlfriend",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804684/resized_vita-vilcina-KtOid0FLjqU-unsplash_jw00vj.webp",
    category: "Balcony",
    description: "Wake up early, set a beautiful breakfast on the balcony and watch the sunrise together. The ring appears as the sun rises over the horizon.",
    budget: "$50 - $150",
    difficulty: "Moderate",
    timeNeeded: "1 hour setup, early wake-up",
    decoration: "Small table, breakfast setup, fresh flowers, warm blankets",
    bestFor: "Early risers who appreciate peaceful moments",
    pros: ["Magical and intimate start to the day", "Natural lighting is perfect for photos", "Feels thoughtful and effort-filled", "Sets a romantic tone for the entire day"],
    cons: ["Requires waking up very early", "Weather dependent", "Not ideal if your partner is not a morning person"],
    photographyTips: ["Use the golden sunrise light for warm, glowing photos", "Capture the sunrise behind the couple for silhouette shots", "Photograph the breakfast setup against the morning sky"],
    upgradeIdeas: ["Play soft morning music as the sun rises", "Serve fresh pastries from her favourite bakery", "Add a small bouquet of flowers in a vase on the table"],
  },
  {
    title: "Starry Night Balcony Setup",
    slug: "starry-night-balcony-setup",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984922/resized_filipp-romanovski-azvXVTG3ccQ-unsplash_r16ljx.webp",
    category: "Balcony",
    description: "Set up a warm, cosy stargazing evening on your balcony with blankets, hot chocolate and a telescope. The ring is revealed under the stars.",
    budget: "$50 - $150",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Warm blankets, cushions, hot chocolate station, dim lights",
    bestFor: "Couples who enjoy quiet, cosy nights and stargazing",
    pros: ["Very budget-friendly and easy to set up", "Creates a warm, intimate atmosphere", "Perfect for winter or cooler months", "Feels thoughtful and unique"],
    cons: ["Only works if you have a balcony or outdoor space", "Cold weather may cut the evening short", "Limited lighting for photography"],
    photographyTips: ["Use fairy lights to provide soft illumination for photos", "Capture candid moments enjoying the hot chocolate", "Photograph the ring warm and close-up to show detail"],
    upgradeIdeas: ['Have a "stargazing map" that leads to your home', "Serve gourmet hot chocolate with marshmallows and cream", "Add a heated blanket for extra comfort"],
  },
  // ───── TERRACE ─────
  {
    title: "Rooftop Terrace Dinner",
    slug: "rooftop-terrace-dinner-girlfriend",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984922/resized_filipp-romanovski-azvXVTG3ccQ-unsplash_r16ljx.webp",
    category: "Terrace",
    description: "Transform your rooftop or terrace into a private restaurant with fairy lights, a small dining table and a homemade dinner followed by the proposal.",
    budget: "$200 - $500",
    difficulty: "Moderate",
    timeNeeded: "3-4 hours",
    decoration: "Dining table, chair cushions, string lights, lanterns, flowers",
    bestFor: "Couples who love dining under the open sky",
    pros: ["Feels like a luxury restaurant without the cost", "Private and intimate with a view of the sky", "Perfect for warm, clear evenings", "Can be as simple or elaborate as you like"],
    cons: ["Weather-dependent — needs a backup plan", "Requires more setup effort than indoor options", "Mosquitoes or insects can be an issue"],
    photographyTips: ["Shoot during the blue hour (just after sunset) for stunning skies", "Use candlelight and string lights as natural lighting", "Capture the table spread before the proposal for context"],
    upgradeIdeas: ["Hire a private chef for a night", "Create a personalised menu with your love story inside", "End the evening with sparklers or sky lanterns"],
  },
  {
    title: "Terrace Candlelit Dinner",
    slug: "terrace-candlelit-dinner",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781719182/resized_pexels-bertellifotografia-12802221_zvgt2o.webp",
    category: "Terrace",
    description: "Set up a candlelit dinner on your terrace with a checkered tablecloth, wine glasses and her favourite meal. Propose as the city lights twinkle below.",
    budget: "$150 - $350",
    difficulty: "Easy",
    timeNeeded: "2-3 hours",
    decoration: "Dining table, candles in glass holders, tablecloth, flowers, wine",
    bestFor: "Couples who enjoy elegant dining with a view",
    pros: ["Romantic cityscape backdrop", "Moderate cost with high-end feel", "Can be done with basic cooking skills", "Great photo opportunities with city lights"],
    cons: ["Wind may disturb candles", "Needs a clear evening", "Building noise may affect atmosphere"],
    photographyTips: ["Use the city lights as a bokeh background", "Capture candlelit close-ups of the ring", "Shoot wide shots with the skyline visible"],
    upgradeIdeas: ["Create a curated playlist for the evening", "Add a handwritten menu on the table", "End with a toast using her favourite champagne"],
  },
  // ───── BIRTHDAY ─────
  {
    title: "Birthday Surprise Proposal",
    slug: "birthday-surprise-proposal-girlfriend",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984920/resized_filipp-romanovski-3u79wTZfc-w-unsplash_ainv2z.webp",
    category: "Birthday",
    description: "Propose during her birthday celebration. The final birthday gift is the ring, and the birthday cake has 'Will you marry me?' written on it.",
    budget: "$100 - $400",
    difficulty: "Moderate",
    timeNeeded: "3-4 hours",
    decoration: "Birthday decorations, cake, balloons, birthday banner, gifts",
    bestFor: "Couples whose birthday falls near the proposal date",
    pros: ["Combines two celebrations into one memorable day", "The party provides natural cover for planning", "Friends and family may already be gathered", "The ring as a gift feels natural"],
    cons: ["The birthday person may feel the attention is divided", "If they don't like surprises, this can backfire", "The proposal may overshadow their birthday in future years"],
    photographyTips: ["Capture the birthday setup before the proposal moment", "Photograph them opening the final gift (the ring)", "Document the cake being cut with the marriage proposal message"],
    upgradeIdeas: ['Have the bakery write "Will you marry me?" on the cake', "Tie the ring to a balloon string inside the gift box", "Coordinate with party guests to hold up proposal signs"],
  },
  {
    title: "Birthday Morning Surprise",
    slug: "birthday-morning-surprise",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781718355/image-8_qwmldl.webp",
    category: "Birthday",
    description: "Start her birthday with a surprise proposal before the day's celebrations begin. Decorate the bedroom with birthday balloons, flowers and the ring.",
    budget: "$80 - $250",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Birthday balloons, flowers, banner, fairy lights, gifts",
    bestFor: "Partners who love their birthday to feel extra special",
    pros: ["Makes her birthday unforgettable", "Sets a joyful tone for the entire day", "Intimate and personal start to the celebration", "Easy to hide among birthday decorations"],
    cons: ["Must wake up early to set up", "May overshadow other birthday plans", "She might suspect something with all the decorations"],
    photographyTips: ["Capture the decorated room before she wakes", "Get her reaction as she opens her eyes to the setup", "Photograph the birthday gifts including the ring box"],
    upgradeIdeas: ["Arrange a birthday brunch after the proposal", "Have her closest friends arrive to celebrate together", "Create a birthday scavenger hunt ending with the ring"],
  },
  // ───── ANNIVERSARY ─────
  {
    title: "Anniversary Date Proposal",
    slug: "anniversary-date-proposal-girlfriend",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781719182/resized_pexels-bertellifotografia-12802221_zvgt2o.webp",
    category: "Anniversary",
    description: "Use your anniversary as the occasion. Decorate the dining room with photos from every year together and propose before the anniversary toast.",
    budget: "$100 - $300",
    difficulty: "Moderate",
    timeNeeded: "3-4 hours",
    decoration: "Anniversary banner, photos from each year, candles, flowers",
    bestFor: "Couples celebrating a milestone anniversary",
    pros: ["The date already has emotional significance", "Photos from every year tell your story", "Less suspicious — anniversaries are naturally special", "Creates a layered celebration"],
    cons: ["The proposal may overshadow the anniversary itself", "Requires gathering photos from multiple years", "Many photos needed if you've been together a long time"],
    photographyTips: ["Capture the anniversary photo display before the meal", "Photograph them looking at each year's photos", "Document the moment the anniversary toast becomes a proposal"],
    upgradeIdeas: ['Create a "year-by-year" timeline as a wall display', "Include a bottle of wine from your first anniversary", "Recreate elements from your first date"],
  },
  {
    title: "First Date Anniversary Proposal",
    slug: "first-date-anniversary-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022194/resized_debby-hudson-1tCQcTjLoRQ-unsplash_jriycf.webp",
    category: "Anniversary",
    description: "Recreate your first date entirely. Take her to the same restaurant or location, order the same food, then at the end, propose with a new ending to your story.",
    budget: "$50 - $300",
    difficulty: "Moderate",
    timeNeeded: "2-4 hours planning + date time",
    decoration: "Minimal — focus on the nostalgic recreation",
    bestFor: "Couples who cherish their origin story",
    pros: ["Incredibly sentimental and romantic", "Revisits the place where it all began", "Shows you remember every detail", "Naturally builds to the proposal moment"],
    cons: ["Original venue may no longer exist or be available", "Weather or circumstances may differ", "Expectations may be very high with nostalgia"],
    photographyTips: ["Take photos at the same spots as your first date", "Capture side-by-side comparisons of then and now", "Document her reaction as she realises what's happening"],
    upgradeIdeas: ['Bring a small album of photos from every date since the first', "Order the exact same meal you had on the first date", 'Have a friend hide nearby to capture the moment'],
  },
  // ───── BEACH ─────
  {
    title: "Sunset Beach Proposal",
    slug: "sunset-beach-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022183/resized_eric-park-QbX8A8eHfzw-unsplash_esmjwt.webp",
    category: "Beach",
    description: "Plan a sunset walk on a quiet beach, find a secluded spot and get down on one knee as the sun dips into the ocean. The golden hour light creates a naturally magical setting.",
    budget: "$50 - $200",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Minimal — a small blanket, flowers, maybe a picnic setup",
    bestFor: "Ocean-loving couples who appreciate natural beauty",
    pros: ["Stunning natural backdrop — golden hour light", "Romantic and timeless setting", "Can be very private if you choose the right spot", "Minimal setup required"],
    cons: ["Weather dependent", "Crowded beaches may lack privacy", "Wind, sand and water can be challenging for photos"],
    photographyTips: ["Arrive early to scout the best light and angle", "Use the golden sunset light for warm skin tones", "Capture the sun setting behind the couple for silhouettes"],
    upgradeIdeas: ['Write "Marry Me?" in the sand for an aerial shot', "Arrange a hidden photographer posing as a tourist", "End the evening with a beachside dinner setup"],
  },
  {
    title: "Beach Picnic Proposal",
    slug: "beach-picnic-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781807489/resized_jan-jirasek-7HxZ440_TaM-unsplash_ymaeci.webp",
    category: "Beach",
    description: "Set up a beautiful beach picnic with a blanket, cushions, fresh fruit, sandwiches and chilled drinks. The ring is waiting in a dessert box or beside the fruit platter.",
    budget: "$80 - $200",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Picnic blanket, cushions, flowers, lanterns, picnic basket",
    bestFor: "Couples who love beach days and casual elegance",
    pros: ["Relaxed and unhurried atmosphere", "Budget-friendly and highly customisable", "Creates a full beach day experience", "Works for daytime or sunset"],
    cons: ["Sand can get into food and drinks", "Wind may disrupt the setup", "Needs a relatively quiet beach spot"],
    photographyTips: ["Capture the picnic spread from above (flat lay)", "Use the ocean as a background for wide shots", "Get candid moments of you both enjoying the picnic"],
    upgradeIdeas: ["Add a Bluetooth speaker playing soft acoustic music", "Include a personalised picnic blanket with your initials", "Serve sparkling wine in elegant acrylic flutes"],
  },
  // ───── RESTAURANT ─────
  {
    title: "Private Restaurant Booth Proposal",
    slug: "private-restaurant-booth-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781719182/resized_pexels-bertellifotografia-12802221_zvgt2o.webp",
    category: "Restaurant",
    description: "Book a private booth or corner table at her favourite restaurant. Coordinate with the staff to have the ring brought out with dessert or hidden under a napkin.",
    budget: "$200 - $500",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours (including dinner)",
    decoration: "Table flowers, candle, private dining arrangement",
    bestFor: "Couples who love fine dining and elegant settings",
    pros: ["Professional service and elegant atmosphere", "No cleanup required afterwards", "Creates a special occasion feel", "Staff can help with the surprise logistics"],
    cons: ["Can be expensive with the meal and tip", "Less privacy than home", "Must coordinate with restaurant staff in advance"],
    photographyTips: ["Ask the restaurant if photos are allowed beforehand", "Capture the moment the ring arrives with dessert", "Get a photo of the beautifully set table before ordering"],
    upgradeIdeas: ["Request a specific song to be played during the proposal", "Arrange for champagne to be brought out after she says yes", "Have the restaurant prepare a custom dessert plate with the question"],
  },
  {
    title: "Rooftop Restaurant Proposal",
    slug: "rooftop-restaurant-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984922/resized_filipp-romanovski-azvXVTG3ccQ-unsplash_r16ljx.webp",
    category: "Restaurant",
    description: "Book a table at a rooftop restaurant with panoramic city views. Time the proposal during sunset when the city transitions from day to night in a spectacular display.",
    budget: "$300 - $800",
    difficulty: "Easy",
    timeNeeded: "2-3 hours (including dinner)",
    decoration: "Rooftop setting provides natural ambience",
    bestFor: "Couples who love skyline views and city energy",
    pros: ["Spectacular city view backdrop", "Built-in romantic atmosphere", "Professional photography possible with good lighting", "Memorable and Instagram-worthy"],
    cons: ["Higher cost for premium rooftop venues", "Weather dependent for open-air rooftops", "Requires advance reservation"],
    photographyTips: ["Book a table with the best natural light", "Capture the city skyline transitioning from day to night", "Use the ambient city lights as bokeh in close-ups"],
    upgradeIdeas: ["Arrange a private rooftop section if available", "Pre-order a custom dessert with the proposal message", "Have a violinist or guitarist play your song"],
  },
  // ───── CAFE ─────
  {
    title: "Coffee Shop Love Note",
    slug: "coffee-shop-love-note",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781718355/image-8_qwmldl.webp",
    category: "Cafe",
    description: "At her favourite coffee shop, have the barista write 'Will you marry me?' on the cup sleeve. Or hide the ring inside a pastry box from the cafe.",
    budget: "$20 - $50",
    difficulty: "Very Easy",
    timeNeeded: "30 min - 1 hour",
    decoration: "Minimal — focus on the cafe's existing cosy atmosphere",
    bestFor: "Couples who bond over coffee dates",
    pros: ["Very low cost and simple", "Uses your existing coffee date routine", "Feels natural and unforced", "Easy to capture on camera discreetly"],
    cons: ["May not feel special enough for some partners", "Busy cafe may lack privacy", "The ring near food/drink needs hygiene planning"],
    photographyTips: ["Capture the moment they notice the cup message", "Photograph the coffee cup and ring together on the table", "Get a candid shot of their reaction while holding the cup"],
    upgradeIdeas: ["Choose the cafe where you had your first date", "Ask the barista to play your song before serving", "Have your favourite pastries arranged as a surprise platter"],
  },
  {
    title: "Private Cafe Corner Setup",
    slug: "private-cafe-corner-setup",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022192/resized_gilber-franco-WTYUFK84i4k-unsplash_udj6i3.webp",
    category: "Cafe",
    description: "Rent out a corner of her favourite cafe for a private proposal. Decorate the space with fairy lights and a small bouquet on the table.",
    budget: "$150 - $400",
    difficulty: "Moderate",
    timeNeeded: "1-2 days coordination",
    decoration: "Fairy lights, table flowers, small banner, personalised menu",
    bestFor: "Couples who have a special cafe they love",
    pros: ["Semi-private setting with cosy vibes", "Personal connection to your shared memories", "Staff can help with surprise logistics", "Great photo opportunities in soft cafe lighting"],
    cons: ["May close the cafe to other customers", "Limited space for decoration", "Requires advance coordination with cafe owners"],
    photographyTips: ["Use the cafe's warm lighting for flattering photos", "Capture the decorated corner before she arrives", "Photograph the moment from behind the counter for a unique angle"],
    upgradeIdeas: ['Ask the barista to serve a custom latte art with "Marry Me?"', "Create a photo display on the cafe's noticeboard", "Have a friend pose as a customer to capture photos"],
  },
  // ───── MOVIE NIGHT ─────
  {
    title: "Outdoor Cinema Night",
    slug: "outdoor-cinema-night",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781718355/image-8_qwmldl.webp",
    category: "Movie Night",
    description: "Set up an outdoor movie screening in your backyard or on your terrace with a projector, white sheet and blankets under the stars. The movie ends with your proposal.",
    budget: "$100 - $300",
    difficulty: "Moderate",
    timeNeeded: "3-4 hours",
    decoration: "Projector, screen/sheet, blankets, cushions, snack bar, string lights",
    bestFor: "Couples who love cinema and outdoor experiences",
    pros: ["Unique and memorable experience", "Customisable with your own video content", "Romantic and cosy under the stars", "Works in any outdoor space with a blank wall"],
    cons: ["Requires a projector or large screen", "Weather dependent for outdoor setup", "Setting up video content takes time and skill"],
    photographyTips: ["Capture the screen showing the proposal message", "Photograph your partner watching the video montage", "Get a shot of both of you with the screen in the background"],
    upgradeIdeas: ["Create custom movie tickets for the evening", "Serve cinema-style snacks in personalised boxes", "Include a red carpet and movie poster of your relationship"],
  },
  {
    title: "Home Cinema Proposal",
    slug: "home-cinema-proposal-girlfriend",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781718355/image-8_qwmldl.webp",
    category: "Movie Night",
    description: "Turn your living room into a private cinema with a projector, blankets and pillows. Create a trailer of your relationship that ends with the proposal.",
    budget: "$100 - $300",
    difficulty: "Moderate",
    timeNeeded: "3-4 hours",
    decoration: "Projector, screen/sheet wall, blankets, cushions, snack bar",
    bestFor: "Couples who love movie nights and cosy indoor dates",
    pros: ["Immersive and memorable experience", "Customisable with your own video content", "Cosy and comfortable setting", "Works in any room with a blank wall"],
    cons: ["Requires a projector or large screen", "Lighting needs to be controlled for proper viewing", "Video creation takes time"],
    photographyTips: ["Capture the screen showing the proposal message", "Photograph her watching the video montage", "Get a shot of both of you with the screen in the background"],
    upgradeIdeas: ["Create custom movie tickets for the evening", "Serve cinema-style snacks in personalised boxes", "Include a red carpet and movie poster of your relationship"],
  },
  // ───── ROAD TRIP ─────
  {
    title: "Scenic Viewpoint Road Trip",
    slug: "scenic-viewpoint-road-trip",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022183/resized_eric-park-QbX8A8eHfzw-unsplash_esmjwt.webp",
    category: "Road Trip",
    description: "Plan a road trip to a scenic viewpoint that means something to your relationship. Stop at the most beautiful spot and propose with the landscape sprawling behind you.",
    budget: "$100 - $400",
    difficulty: "Moderate",
    timeNeeded: "Half-day to full-day trip",
    decoration: "Minimal — pack a picnic, blanket, camera gear",
    bestFor: "Adventurous couples who love travel and spontaneity",
    pros: ["Creates a full adventure experience", "Natural stunning backdrops", "Builds anticipation throughout the journey", "Makes for incredible travel-inspired photos"],
    cons: ["Requires travel and preparation", "Weather dependent", "May feel pressured if the trip was clearly planned"],
    photographyTips: ["Use the natural landscape as your backdrop", "Capture candid moments during the road trip", "Position a camera to capture the proposal with the view"],
    upgradeIdeas: ["Pack a celebration picnic for after the proposal", "Create a playlist with songs from your relationship for the drive", "Stop at a meaningful location along the route"],
  },
  {
    title: "Road Trip Glamping Proposal",
    slug: "road-trip-glamping-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781807489/resized_jan-jirasek-7HxZ440_TaM-unsplash_ymaeci.webp",
    category: "Road Trip",
    description: "Take her on a glamping road trip. Set up a luxury tent with fairy lights, a cosy bed and a small table. Propose in the wilderness with comfort and style.",
    budget: "$200 - $600",
    difficulty: "Hard",
    timeNeeded: "Full day setup + overnight",
    decoration: "Luxury tent, fairy lights, camping furniture, rugs, lanterns",
    bestFor: "Couples who love nature with comfort",
    pros: ["Unique glamping experience", "Escape from daily routine", "Incredible starry night backdrop", "Full day of adventure before the proposal"],
    cons: ["Expensive if renting glamping equipment", "Requires camping skills and preparation", "Weather can ruin the experience"],
    photographyTips: ["Capture the tent interior with fairy lights aglow", "Photograph the surrounding nature during golden hour", "Get shots of the couple in front of the tent"],
    upgradeIdeas: ["Bring her favourite wine or champagne", "Prepare a campfire with s'mores", "Create a stargazing moment with a telescope"],
  },
  // ───── LUXURY ─────
  {
    title: "Luxury Hotel Suite Proposal",
    slug: "luxury-hotel-suite-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984914/resized_reisetopia-aI6Su7Mu9Ro-unsplash_zgtgcs.webp",
    category: "Luxury",
    description: "Book a luxury hotel suite and decorate it with rose petals, candles and champagne. Have the ring placed on a pillow or presented with room service.",
    budget: "$500 - $2,000",
    difficulty: "Easy",
    timeNeeded: "1-2 hours setup at the hotel",
    decoration: "Rose petals, candles, champagne, flowers, room decoration",
    bestFor: "Couples who love luxury experiences and grand gestures",
    pros: ["Fully serviced and stress-free experience", "Stunning room with city or ocean views", "Professional housekeeping for setup and cleanup", "Feels like a VIP experience"],
    cons: ["Significantly more expensive than other options", "Limited control over room setup timing", "Hotel policies may restrict decorations"],
    photographyTips: ["Use the room's ambient lighting for flattering photos", "Capture the city view or ocean backdrop", "Photograph the rose petal and candle setup before the reveal"],
    upgradeIdeas: ["Arrange for a couples spa treatment before the proposal", "Book a suite with a private pool or jacuzzi", "Have a professional photographer pose as hotel staff"],
  },
  {
    title: "Private Yacht Proposal",
    slug: "private-yacht-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022183/resized_eric-park-QbX8A8eHfzw-unsplash_esmjwt.webp",
    category: "Luxury",
    description: "Charter a private yacht for a sunset cruise. Propose on the deck with the ocean stretching endlessly around you. Champagne, flowers and a photographer complete the experience.",
    budget: "$1,000 - $5,000",
    difficulty: "Hard",
    timeNeeded: "Half-day charter",
    decoration: "Champagne, flowers, yacht setup, romantic music",
    bestFor: "Couples who love the ocean and luxury",
    pros: ["Incredibly romantic and exclusive", "Stunning open-water backdrop", "Privacy and intimacy guaranteed", "Truly unforgettable experience"],
    cons: ["Very expensive", "Requires advance booking and planning", "Weather dependent and seasickness possible"],
    photographyTips: ["Hire a professional marine photographer", "Capture the golden hour light on the water", "Get shots with the yacht and ocean in the frame"],
    upgradeIdeas: ["Arrange for a musician on board", "Plan a multi-course dinner after the proposal", "End the cruise with fireworks on shore"],
  },
  // ───── BUDGET ─────
  {
    title: "Simple Home-Cooked Dinner",
    slug: "simple-home-cooked-dinner",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781718355/image-8_qwmldl.webp",
    category: "Budget",
    description: "Cook a simple but thoughtful dinner with ingredients already in your kitchen. Set the table with whatever you have — even mismatched plates can look charming with a candle.",
    budget: "$10 - $50",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Items you already own — candles, tablecloth, a flower from the garden",
    bestFor: "Couples who value simplicity and authenticity",
    pros: ["Almost zero cost", "Uses what you already have", "Focuses on the moment, not the materials", "Proves love doesn't need spending"],
    cons: ["May feel too simple for some partners", "Limited photo appeal", "No special decorative impact"],
    photographyTips: ["Use natural light from a window for warmth", "Capture the simple table setting with the ring", "Focus on candid emotions rather than the decor"],
    upgradeIdeas: ["Write a heartfelt letter to read before proposing", "Play a playlist of your songs from a phone", "Open a bottle of affordable but meaningful wine"],
  },
  {
    title: "Park Bench Proposal",
    slug: "park-bench-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781807489/resized_jan-jirasek-7HxZ440_TaM-unsplash_ymaeci.webp",
    category: "Budget",
    description: "Take her to a park that holds meaning — maybe where you first said 'I love you'. Sit on a bench, enjoy the peace, and propose with nothing but your words.",
    budget: "$0 - $20",
    difficulty: "Very Easy",
    timeNeeded: "30 min - 1 hour",
    decoration: "None required — natural park setting",
    bestFor: "Couples who love simplicity and nature",
    pros: ["Completely free", "Peaceful and natural setting", "Feels spontaneous and genuine", "Focuses entirely on the relationship"],
    cons: ["No control over weather", "Other people may be around", "No formal photos unless arranged"],
    photographyTips: ["Set up a phone hidden in a bag or on a nearby bench", "Capture the natural surroundings", "Ask a passerby to take a photo immediately after"],
    upgradeIdeas: ["Pack a simple sandwich and drink for after", "Choose a bench with an inscription that matters", "Take the same route as your first walk together"],
  },
  // ───── RAINY DAY ─────
  {
    title: "Cosy Rainy Day Indoors",
    slug: "cosy-rainy-day-indoors",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780932093/lon-christensen-GVGBs3oN6pg-unsplash_tajr7i.jpg",
    category: "Rainy Day",
    description: "Turn a rainy day into the most romantic day of your lives. Light candles, make hot chocolate, and propose in the cosy warmth while rain patters against the windows.",
    budget: "$30 - $100",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Candles, blankets, hot chocolate station, dim lights",
    bestFor: "Couples who find romance in cosy, rainy days",
    pros: ["Rain adds natural intimacy and cosiness", "No need to go anywhere", "Perfect excuse to stay in and cuddle", "Hot chocolate and candles are very affordable"],
    cons: ["Limited photo opportunities with grey light", "Rain may feel gloomy to some", "Less dramatic than planned elaborate setups"],
    photographyTips: ["Use window light for soft, diffused photos", "Capture the raindrops on windows as a backdrop", "Photograph the warm, candlelit interior for contrast"],
    upgradeIdeas: ["Play a rainy day jazz playlist", "Make gourmet hot chocolate with all the toppings", "Read a love letter you wrote before proposing"],
  },
  {
    title: "Rainy Rooftop Covered Setup",
    slug: "rainy-rooftop-covered-setup",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984922/resized_filipp-romanovski-azvXVTG3ccQ-unsplash_r16ljx.webp",
    category: "Rainy Day",
    description: "If your terrace has a covered area, set up a dry, cosy corner with cushions and blankets. The sound of rain on the roof adds a beautiful acoustic backdrop to your proposal.",
    budget: "$50 - $150",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Cushions, blankets, covered seating, candles, fairy lights",
    bestFor: "Couples who love the romance of rain without getting wet",
    pros: ["Rain on the roof creates a beautiful natural sound", "Covered space stays dry and cosy", "Unique atmosphere you can't create on sunny days", "Intimate and private"],
    cons: ["Only works if you have a covered outdoor space", "Rain may be heavy and noisy", "Limited photo lighting"],
    photographyTips: ["Use candles and fairy lights for warm illumination", "Capture the rain streaking past the covered edge", "Photograph the couple bundled in blankets for cosy shots"],
    upgradeIdeas: ["Add a warm thermos of soup or mulled wine", "Include a small heater or heated blanket", "Play soft music to complement the rain sounds"],
  },
  // ───── LONG DISTANCE REUNION ─────
  {
    title: "Airport Reunion Proposal",
    slug: "airport-reunion-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804684/resized_vita-vilcina-KtOid0FLjqU-unsplash_jw00vj.webp",
    category: "Long Distance Reunion",
    description: "Meet her at the airport with a sign that says 'Will you marry me?' instead of her name. Have the ring ready as she walks through the arrivals gate.",
    budget: "$30 - $100",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours (including airport wait)",
    decoration: "Proposal sign, flowers, maybe balloons",
    bestFor: "Long distance couples finally reuniting",
    pros: ["Extremely emotional and memorable", "Public, with a crowd cheering for you", "Builds incredible anticipation", "Symbolises the end of long distance"],
    cons: ["May be overwhelming in a busy airport", "Security restrictions on signs and props", "High pressure in a public space"],
    photographyTips: ["Have a friend hide nearby to record", "Capture the moment she spots the sign", "Get the airport arrivals board in the background"],
    upgradeIdeas: ["Coordinate with airport staff for a smoother experience", "Arrange for her favourite song to be playing nearby", "Have her closest friends waiting to celebrate"],
  },
  {
    title: "Surprise Visit Proposal",
    slug: "surprise-visit-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022183/resized_eric-park-QbX8A8eHfzw-unsplash_esmjwt.webp",
    category: "Long Distance Reunion",
    description: "Travel to her city unannounced. Show up at her door with flowers and the ring. When she opens the door, get down on one knee immediately.",
    budget: "$200 - $1,000 (travel)",
    difficulty: "Hard",
    timeNeeded: "Full travel day + surprise visit",
    decoration: "Flowers, the ring, and your travel-worn appearance",
    bestFor: "Grand romantic gestures for long distance couples",
    pros: ["Ultimate romantic surprise", "Shows incredible dedication and effort", "Stories of surprise proposals are legendary", "The element of shock adds emotional impact"],
    cons: ["Expensive with travel costs", "She may not be home or may be busy", "Risk of travel delays ruining the timing"],
    photographyTips: ["Set up a phone or GoPro near the door", "Capture the moment she opens the door", "Ask a neighbour or friend to hide and record"],
    upgradeIdeas: ["Have her friends ensure she stays home and dresses nicely", "Book a local hotel for the night to celebrate", "Prepare a weekend bag so you can stay"],
  },
  // ───── TREASURE HUNT ─────
  {
    title: "City Treasure Hunt",
    slug: "city-treasure-hunt",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022194/resized_debby-hudson-1tCQcTjLoRQ-unsplash_jriycf.webp",
    category: "Treasure Hunt",
    description: "Design a treasure hunt across meaningful locations in your city — where you met, your first date spot, your favourite cafe. The final clue leads to the proposal location.",
    budget: "$50 - $200",
    difficulty: "Hard",
    timeNeeded: "4-8 hours planning + 2-3 hours execution",
    decoration: "Envelopes, clue cards, small gifts at each stop",
    bestFor: "Adventurous couples who enjoy exploration",
    pros: ["Takes her on a journey through your relationship", "Builds excitement at every location", "Extremely personal and creative", "Creates a full day of adventure"],
    cons: ["Requires significant planning and coordination", "Weather dependent for outdoor locations", "She may get tired or frustrated with clues"],
    photographyTips: ["Have a friend at each location to capture photos", "Document each clue being discovered", "Film the final location reveal from a distance"],
    upgradeIdeas: ["Leave a small rose or gift at each clue location", "Use a combination of physical and digital clues", "End at a location with a photographer waiting"],
  },
  {
    title: "Indoor Treasure Hunt",
    slug: "indoor-treasure-hunt-girlfriend",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022194/resized_debby-hudson-1tCQcTjLoRQ-unsplash_jriycf.webp",
    category: "Treasure Hunt",
    description: "Hide clues in every room of your home. Each clue references a memory in that space. The final clue leads to the bedroom or living room where the ring waits.",
    budget: "$20 - $60",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours planning, 1 hour setup",
    decoration: "Clue envelopes, small memory items, fairy lights along the path",
    bestFor: "Couples who live together and love interactive surprises",
    pros: ["Uses your shared home memories", "Very affordable", "Builds anticipation in a familiar space", "Highly personal to your relationship"],
    cons: ["Small home may limit the number of clues", "She might find clues out of order", "Requires creative writing skills"],
    photographyTips: ["Capture each clue location before she finds them", "Photograph her reading each clue with the room context", "Film the final room where the ring is revealed"],
    upgradeIdeas: ["Attach a memory photo to each clue envelope", "Use rooms that have significant meaning in your relationship", "End with a small gift or letter before the ring"],
  },
  // ───── PHOTO WALL ─────
  {
    title: "Relationship Timeline Wall",
    slug: "relationship-timeline-wall",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022194/resized_debby-hudson-1tCQcTjLoRQ-unsplash_jriycf.webp",
    category: "Photo Wall",
    description: "Create a wall of printed photos from your relationship, arranged as a timeline that leads to a final frame reading 'Will you marry me?'.",
    budget: "$40 - $150",
    difficulty: "Moderate",
    timeNeeded: "3-4 hours planning, 1-2 hours setup",
    decoration: "Printed photos, string lights, frames, washi tape",
    bestFor: "Sentimental couples who cherish memories",
    pros: ["Extremely personal and emotionally powerful", "Celebrates your entire journey together", "Visually stunning and conversation-starting", "Can be kept as permanent wall art"],
    cons: ["Requires printing photos and planning layout", "Needs a blank wall large enough", "May give away that something special is planned"],
    photographyTips: ["Photograph the full wall before the reveal", "Capture her walking along the photo timeline", "Get close-ups of key photos that hold special meaning"],
    upgradeIdeas: ["Add small handwritten captions beneath each photo", "Include ticket stubs and mementos alongside photos", "Create a matching digital slideshow for the TV"],
  },
  {
    title: "Photo Booth Surprise",
    slug: "photo-booth-surprise-girlfriend",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022192/resized_gilber-franco-WTYUFK84i4k-unsplash_udj6i3.webp",
    category: "Photo Wall",
    description: "Create a DIY photo booth at home with a backdrop of your photos, props and a sign. The final photo reveals the ring as you get down on one knee.",
    budget: "$50 - $150",
    difficulty: "Easy",
    timeNeeded: "2-3 hours",
    decoration: "Backdrop, fairy lights, photo props, polaroid camera, banner",
    bestFor: "Fun-loving couples who enjoy being playful together",
    pros: ["Interactive and fun — reduces proposal nerves", "Creates instant keepsake photos", "Customisable with your own props and backdrop", "Can double as engagement announcement photos"],
    cons: ["Requires a camera or instant camera setup", "Backdrop materials may need to be purchased", "May give away that a special moment is planned"],
    photographyTips: ["Capture the full photo booth setup before using it", "Take photos throughout the booth session", 'End with a photo of both of you with the ring visible'],
    upgradeIdeas: ["Create a custom backdrop that matches your love story", "Include a hashtag sign for social media announcements", "Provide a guest book for photos and messages"],
  },
  // ───── CANDLELIGHT DINNER ─────
  {
    title: "Classic Candlelight Dinner",
    slug: "classic-candlelight-dinner-girlfriend",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781719182/resized_pexels-bertellifotografia-12802221_zvgt2o.webp",
    category: "Candlelight Dinner",
    description: "The timeless classic done right — a table set with candles, flowers, good food and the ring presented with dessert or between courses.",
    budget: "$100 - $300",
    difficulty: "Moderate",
    timeNeeded: "3-4 hours",
    decoration: "Tablecloth, candles, fresh flowers, charger plates, wine glasses",
    bestFor: "Couples who appreciate classic romance",
    pros: ["Timeless romantic appeal", "Works for any budget", "Easy to photograph beautifully", "The dinner itself is a gift"],
    cons: ["Cooking under pressure can be stressful", "Timing the meal requires skill", "Kitchen smells can linger"],
    photographyTips: ["Set up a tripod to capture the dinner scene", "Photograph the table setting in detail before serving", "Capture the ring reveal as you present dessert"],
    upgradeIdeas: ["Create a printed menu card for the evening", "Pair each course with a wine selection", "Include a personalised dessert with the proposal message"],
  },
  {
    title: "Wine and Cheese Tasting",
    slug: "wine-cheese-tasting-girlfriend",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781719182/resized_pexels-bertellifotografia-12802221_zvgt2o.webp",
    category: "Candlelight Dinner",
    description: "Arrange a sophisticated wine and cheese tasting at home with a personalised label on the wine bottle that reads 'Will you marry me?'.",
    budget: "$80 - $250",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Cheese board, wine glasses, charcuterie, flowers, candles",
    bestFor: "Couples who enjoy fine food and elegant evenings",
    pros: ["Sophisticated and elegant without being expensive", "Encourages relaxed conversation", "Easy to set up with minimal stress", "Can be tailored to favourite foods"],
    cons: ["Wine may make the moment feel less sharp", "Requires some wine and cheese pairing knowledge", "Not ideal if your partner doesn't drink alcohol"],
    photographyTips: ["Capture the beautifully arranged cheese board in detail", "Photograph the moment they notice the personalised wine label", "Use candlelight for soft, warm photos"],
    upgradeIdeas: ["Create a personalised wine label with your photo and the date", "Add a small love note tied to the wine bottle with ribbon", "Serve a multi-course cheese tasting with a printed menu"],
  },
  // ───── FAIRY LIGHTS ─────
  {
    title: "Fairy Light Bedroom Canopy",
    slug: "fairy-light-bedroom-canopy",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984913/resized_valeriia-bugaiova-_pPHgeHz1uk-unsplash_ujbo55.webp",
    category: "Fairy Lights",
    description: "Drape hundreds of warm fairy lights across your bedroom ceiling, creating a canopy of stars. Propose in the soft, magical glow of the lights.",
    budget: "$50 - $150",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "200+ fairy lights, sheer fabric canopy, candles, flowers",
    bestFor: "Romantics who love dreamy, ethereal aesthetics",
    pros: ["Creates a magical, starry-night atmosphere", "Very affordable considering the visual impact", "Works in any bedroom", "Soft lighting is flattering for photos"],
    cons: ["Installing the canopy takes time", "Lights may tangle during setup", "Needs a dimmable room to show best effect"],
    photographyTips: ["Capture the fairy light canopy from below", "Photograph the ring with the lights in the background", "Use a slightly slower shutter speed to capture the glow"],
    upgradeIdeas: ["Add a star projector to the ceiling for extra effect", "Suspend photos from the lights with small clips", "Layer the lights with greenery for a forest feel"],
  },
  {
    title: "Garden Fairy Light Tunnel",
    slug: "garden-fairy-light-tunnel",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781807489/resized_jan-jirasek-7HxZ440_TaM-unsplash_ymaeci.webp",
    category: "Fairy Lights",
    description: "Create a tunnel of fairy lights in your garden leading to a central proposal spot. The pathway of lights guides her to where you'll be waiting with the ring.",
    budget: "$80 - $200",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours",
    decoration: "100+ fairy lights on garden arches, flowers, lanterns",
    bestFor: "Couples with garden space who love outdoor magic",
    pros: ["Stunning visual pathway effect", "Transforms a garden into a magical space", "Builds anticipation as she walks through", "Beautiful for evening proposals"],
    cons: ["Requires garden space", "Weather dependent", "Setting up arches or poles takes effort"],
    photographyTips: ["Capture the full light tunnel before she walks through", "Photograph her walking through the lights", "Get a shot from the end of the tunnel looking back"],
    upgradeIdeas: ["Line the tunnel with flowers on both sides", "Place photos at intervals along the path", "End the tunnel at a small table with champagne"],
  },
  // ───── PICNIC ─────
  {
    title: "Sunset Picnic Surprise",
    slug: "sunset-picnic-surprise-girlfriend",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781807489/resized_jan-jirasek-7HxZ440_TaM-unsplash_ymaeci.webp",
    category: "Picnic",
    description: "Pack a gourmet picnic basket, find a scenic spot and propose as the sun sets. The golden hour light creates a naturally romantic atmosphere.",
    budget: "$60 - $150",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Picnic blanket, cushions, flowers, lanterns, picnic basket",
    bestFor: "Couples who love the outdoors and simple pleasures",
    pros: ["Romantic and relaxed atmosphere", "Budget-friendly and customisable", "Natural sunset lighting is perfect", "Can be at a park, beach or scenic viewpoint"],
    cons: ["Ants and insects may be a problem", "Weather dependent", "Needs a good spot with a view"],
    photographyTips: ["Arrive early to set up the perfect angle", "Use the setting sun as backlighting", "Capture the picnic spread from above"],
    upgradeIdeas: ["Pack her favourite foods and treats", "Add a Bluetooth speaker for background music", "Bring a polaroid camera for instant memories"],
  },
  {
    title: "Backyard Garden Picnic",
    slug: "backyard-garden-picnic",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781807489/resized_jan-jirasek-7HxZ440_TaM-unsplash_ymaeci.webp",
    category: "Picnic",
    description: "If you have a garden, transform it into a picnic paradise with blankets, cushions, fairy lights and a hamper full of her favourite treats.",
    budget: "$80 - $250",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Picnic blanket, cushions, flowers, lanterns, fairy lights",
    bestFor: "Couples who love nature without leaving home",
    pros: ["Uses your own outdoor space", "Privacy of home with outdoor atmosphere", "Budget-friendly and highly customisable", "Easy to set up and clean up"],
    cons: ["Grass or damp ground can be uncomfortable", "Weather dependent", "Food needs to be kept fresh"],
    photographyTips: ["Use natural daylight for bright, fresh photos", "Capture the picnic spread from above", "Include the surrounding greenery in wide shots"],
    upgradeIdeas: ["Add a Bluetooth speaker playing soft acoustic music", "Include a personalised picnic blanket with your initials", "Serve champagne in elegant glass flutes"],
  },
  // ───── HOTEL ROOM ─────
  {
    title: "Hotel Room Surprise Setup",
    slug: "hotel-room-surprise-setup",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984914/resized_reisetopia-aI6Su7Mu9Ro-unsplash_zgtgcs.webp",
    category: "Hotel Room",
    description: "Check into a hotel room and decorate it before she arrives. Rose petals on the bed, a message written on the mirror, fairy lights around the headboard and the ring on the pillow.",
    budget: "$300 - $800",
    difficulty: "Easy",
    timeNeeded: "1-2 hours setup",
    decoration: "Rose petals, fairy lights, banner, chocolates, champagne",
    bestFor: "Couples who want a change of scenery for the proposal",
    pros: ["Fresh, neutral setting away from home distractions", "No cleanup required", "Feels like a special occasion", "Can make a weekend getaway out of it"],
    cons: ["Hotel cost adds to the overall expense", "Limited setup time before check-in", "Room size may limit decoration options"],
    photographyTips: ["Capture the room setup before she arrives", "Photograph the city view or hotel amenities", "Use the hotel's professional lighting for ring shots"],
    upgradeIdeas: ["Upgrade to a suite with a view", "Arrange for room service to bring champagne after", "Book a couples massage for the next day"],
  },
  {
    title: "Staycation Hotel Proposal",
    slug: "staycation-hotel-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984921/resized_javier-gonzalez-fotografo-Lq5rJl4nvA8-unsplash_fvoszu.webp",
    category: "Hotel Room",
    description: "Book a staycation at a local hotel. Spend the day exploring together, then return to a room decorated with flowers, candles and a lovely dinner arranged by the hotel.",
    budget: "$400 - $1,200",
    difficulty: "Easy",
    timeNeeded: "Full weekend getaway",
    decoration: "Hotel handles most — flowers, champagne, turndown service",
    bestFor: "Couples who need a break from routine",
    pros: ["Combines a mini-vacation with the proposal", "Hotel staff can coordinate the setup", "No stress of planning logistics", "Makes the proposal feel like the start of a honeymoon"],
    cons: ["Most expensive option due to hotel stay", "Less control over the exact proposal setting", "Other hotel guests may be around"],
    photographyTips: ["Capture the hotel room with its view", "Photograph the turndown service and decorations", "Get shots of the couple enjoying the hotel amenities"],
    upgradeIdeas: ["Arrange for a private dinner on the hotel rooftop", "Book a spa package for the next day", "Have the hotel prepare a custom cake or dessert"],
  },
  // ───── GARDEN ─────
  {
    title: "Botanical Garden Proposal",
    slug: "botanical-garden-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781807489/resized_jan-jirasek-7HxZ440_TaM-unsplash_ymaeci.webp",
    category: "Garden",
    description: "Visit a botanical garden with beautiful flower displays. Choose a quiet, scenic corner and propose surrounded by nature's most beautiful colours.",
    budget: "$30 - $100",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Minimal — nature provides the decoration",
    bestFor: "Nature-loving couples who appreciate flowers",
    pros: ["Naturally beautiful setting with no decoration needed", "Affordable entry fee only", "Variety of backdrops (flowers, fountains, greenhouses)", "Peaceful and serene atmosphere"],
    cons: ["Can be crowded on weekends", "Depending on season, flowers may not be in bloom", "May have restricted photography policies"],
    photographyTips: ["Use the vibrant flowers as foreground and background", "Capture the natural beauty of the garden in wide shots", "Focus on the couple surrounded by floral colour"],
    upgradeIdeas: ["Plan a picnic in the garden after the proposal", "Learn the names of her favourite flowers and point them out", "Visit during a special flower exhibition or festival"],
  },
  {
    title: "Secret Garden Proposal",
    slug: "secret-garden-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781807489/resized_jan-jirasek-7HxZ440_TaM-unsplash_ymaeci.webp",
    category: "Garden",
    description: "Find a hidden garden — perhaps in a local park, a community garden or a friend's private garden. Decorate a small corner and make it your own secret proposal spot.",
    budget: "$50 - $200",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours",
    decoration: "Flowers, small table, cushions, fairy lights",
    bestFor: "Couples who love hidden gems and secret spots",
    pros: ["Secret and private feel", "Unique location she won't expect", "Feels like a fairy tale discovery", "Great for intimate proposals"],
    cons: ["Requires finding and accessing a hidden spot", "May not be legal if it's private property", "Limited space for decorations"],
    photographyTips: ["Capture the journey to the secret garden", "Photograph the hidden entrance for storytelling", "Use the lush greenery as a natural frame"],
    upgradeIdeas: ["Leave a trail of flower petals leading to the spot", "Hide fairy lights in the surrounding greenery", "Place a small bench with an engraved plaque"],
  },
  // ───── SUNSET ─────
  {
    title: "Sunset Hilltop Proposal",
    slug: "sunset-hilltop-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022183/resized_eric-park-QbX8A8eHfzw-unsplash_esmjwt.webp",
    category: "Sunset",
    description: "Hike to a hilltop or viewpoint just before sunset. Enjoy the panoramic views and propose as the sky fills with warm colours.",
    budget: "$20 - $80",
    difficulty: "Moderate",
    timeNeeded: "2-4 hours (including hike)",
    decoration: "Minimal — pack water, a small blanket, maybe a snack",
    bestFor: "Active couples who love hiking and nature",
    pros: ["Breathtaking natural backdrop", "Active adventure leading to the moment", "Golden hour light is phenomenal", "Makes for incredible photo memories"],
    cons: ["Physical fitness required for hills", "Weather dependent", "Sweaty and tired before the proposal"],
    photographyTips: ["Reach the top early to set up the shot", "Capture the sunset colours spreading behind you", "Use the wide landscape to show the scale of the moment"],
    upgradeIdeas: ["Pack a small bottle of champagne for the summit", "Bring a speaker for celebratory music", "Stay for stargazing after the sunset"],
  },
  {
    title: "Sunset Beach Walk",
    slug: "sunset-beach-walk-girlfriend",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022183/resized_eric-park-QbX8A8eHfzw-unsplash_esmjwt.webp",
    category: "Sunset",
    description: "Take a leisurely walk along the beach as the sun sets. Find a quiet stretch of sand, stop to watch the colours change and propose as the waves crash gently.",
    budget: "$10 - $50",
    difficulty: "Very Easy",
    timeNeeded: "1-2 hours",
    decoration: "None — natural beach beauty",
    bestFor: "Couples who love the ocean and simple moments",
    pros: ["Completely free and natural", "Peaceful and romantic atmosphere", "No setup required", "The sound of waves adds natural ambience"],
    cons: ["Beaches can be crowded", "Wind may affect hearing and hair", "No formal photography unless arranged"],
    photographyTips: ["Use a waterproof phone pouch for beach photos", "Capture the sunset colours reflecting on the water", "Get silhouette shots of the couple against the sun"],
    upgradeIdeas: ["Write in the sand as a surprise", "Have a friend hide with a camera nearby", "End the walk with a beachside dinner reservation"],
  },
  // ───── ROOFTOP ─────
  {
    title: "City Rooftop Sunset",
    slug: "city-rooftop-sunset",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984922/resized_filipp-romanovski-azvXVTG3ccQ-unsplash_r16ljx.webp",
    category: "Rooftop",
    description: "Access a rooftop with a view of the city skyline. Set up a small table with drinks and propose as the city lights begin to twinkle in the twilight.",
    budget: "$100 - $400",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours",
    decoration: "Small table, chairs, fairy lights, candles, flowers",
    bestFor: "Couples who love urban views and skyline moments",
    pros: ["Stunning cityscape backdrop", "Twilight transition is magical", "Feels exclusive and special", "Great for evening proposals"],
    cons: ["Access to safe rooftops may be limited", "Wind can be strong at heights", "Safety concerns on some rooftops"],
    photographyTips: ["Capture the city skyline transitioning from day to night", "Use the ambient city lights as bokeh", "Photograph silhouettes against the urban backdrop"],
    upgradeIdeas: ["Arrange for a private rooftop booking", "Add a personalised sign visible from the city", "Bring heated blankets if it's cool"],
  },
  {
    title: "Private Rooftop Dinner",
    slug: "private-rooftop-dinner-girlfriend",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984922/resized_filipp-romanovski-azvXVTG3ccQ-unsplash_r16ljx.webp",
    category: "Rooftop",
    description: "Book a private dining experience on a rooftop at a fancy restaurant or hotel. The elevated setting with city lights and a personalised menu makes for an elegant proposal.",
    budget: "$300 - $1,000",
    difficulty: "Easy",
    timeNeeded: "2-3 hours (including dinner)",
    decoration: "Provided by the venue — flowers, candles, premium table setting",
    bestFor: "Couples who love fine dining with a view",
    pros: ["Professional service and setting", "No setup or cleanup required", "Spectacular views", "High-end feel without DIY stress"],
    cons: ["Most expensive restaurant option", "Limited privacy in shared spaces", "Must adhere to restaurant timing"],
    photographyTips: ["Ask the restaurant for good photo spots", "Capture the city skyline from the table", "Photograph the beautifully plated courses"],
    upgradeIdeas: ["Request a custom menu featuring your love story", "Arrange for a private section of the rooftop", "Have a photographer stationed nearby"],
  },
  // ───── PROPOSAL DURING TRAVEL ─────
  {
    title: "Hot Air Balloon Proposal",
    slug: "hot-air-balloon-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022183/resized_eric-park-QbX8A8eHfzw-unsplash_esmjwt.webp",
    category: "Proposal During Travel",
    description: "Take a hot air balloon ride at sunrise. When you're floating above the landscape, catch her off guard with the ring as the world spreads out beneath you.",
    budget: "$500 - $2,000",
    difficulty: "Hard",
    timeNeeded: "Half-day excursion",
    decoration: "None — the balloon and views are the decoration",
    bestFor: "Adventure-seeking couples who love unique experiences",
    pros: ["Once-in-a-lifetime experience", "Spectacular aerial views", "Complete privacy at altitude", "Unforgettable and unique"],
    cons: ["Very expensive", "Weather dependent", "Not ideal if she's afraid of heights"],
    photographyTips: ["Ask the pilot to help with photography", "Capture the landscape spread below", "Get close-up shots of the ring against the sky"],
    upgradeIdeas: ["Arrange a champagne toast after landing", "Book a romantic picnic at the landing site", "Have a car waiting to take you to a celebration dinner"],
  },
  {
    title: "Waterfall Proposal",
    slug: "waterfall-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022183/resized_eric-park-QbX8A8eHfzw-unsplash_esmjwt.webp",
    category: "Proposal During Travel",
    description: "Hike to a beautiful waterfall and propose in front of the cascading water. The sound of the falls provides a natural dramatic backdrop for the moment.",
    budget: "$50 - $200",
    difficulty: "Moderate",
    timeNeeded: "Half-day hike",
    decoration: "None — nature provides the setting",
    bestFor: "Nature-loving couples who enjoy hiking",
    pros: ["Dramatic and beautiful natural setting", "The sound of water adds atmosphere", "Memorable adventure experience", "Great photo opportunities"],
    cons: ["Requires hiking to the location", "Possible crowds at popular falls", "Mist from waterfall can affect camera"],
    photographyTips: ["Use the waterfall as a majestic backdrop", "Capture the couple framed by the natural setting", "Use a fast shutter speed to capture water motion"],
    upgradeIdeas: ["Pack a waterproof picnic", "Bring a change of clothes for the celebration", "Combine with a nearby romantic dinner spot"],
  },
  // ───── FESTIVAL ─────
  {
    title: "Festival Lights Proposal",
    slug: "festival-lights-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984921/resized_javier-gonzalez-fotografo-Lq5rJl4nvA8-unsplash_fvoszu.webp",
    category: "Festival Proposal",
    description: "Attend a festival with spectacular light displays — Diwali, lantern festival, Christmas markets. The colourful lights provide a magical backdrop as you get down on one knee.",
    budget: "$50 - $300",
    difficulty: "Easy",
    timeNeeded: "2-4 hours",
    decoration: "Festival lights provide the decoration",
    bestFor: "Couples who love celebrations and vibrant atmospheres",
    pros: ["Festival lights create a magical atmosphere", "Built-in celebration energy", "Can be part of a special date", "Great for candid photography"],
    cons: ["Very crowded depending on the festival", "May be noisy for intimate speeches", "Festival dates are fixed in the calendar"],
    photographyTips: ["Use the festival lights as bokeh in the background", "Capture the colourful lights reflecting on faces", "Shoot at twilight when lights contrast with the sky"],
    upgradeIdeas: ["Coordinate with festival organisers if possible", "Take her to a quieter viewpoint within the festival", "End the night at a romantic dinner spot"],
  },
  {
    title: "Diwali Festival Proposal",
    slug: "diwali-festival-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984921/resized_javier-gonzalez-fotografo-Lq5rJl4nvA8-unsplash_fvoszu.webp",
    category: "Festival Proposal",
    description: "Propose during Diwali — the festival of lights. Use the diyas, rangoli and festive decorations as your backdrop. The entire house is already illuminated with lamps and candles.",
    budget: "$100 - $300",
    difficulty: "Easy",
    timeNeeded: "2-3 hours (festival decorations already up)",
    decoration: "Diyas, rangoli, marigolds, traditional lamps — already set for the festival",
    bestFor: "Couples who celebrate Diwali and love Indian traditions",
    pros: ["Home is already beautifully decorated", "Festival energy adds joy and celebration", "Symbolic — light overcoming darkness", "Family may already be gathered to share the joy"],
    cons: ["Family presence may reduce privacy", "Festival noise and activity can be distracting", "The moment may feel rushed with other celebrations"],
    photographyTips: ["Capture the warm glow of diyas in the background", "Photograph the rangoli and traditional decorations", "Use festive lighting for warm skin tones"],
    upgradeIdeas: ["Hide the ring in a decorative gift box", "Arrange for a family member to capture the moment", "Create a festive proposal with sparklers"],
  },
  // ───── CHRISTMAS ─────
  {
    title: "Christmas Tree Proposal",
    slug: "christmas-tree-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984914/resized_reisetopia-aI6Su7Mu9Ro-unsplash_zgtgcs.webp",
    category: "Christmas",
    description: "Propose under the Christmas tree with all the twinkling lights and ornaments. The ring can be hidden in an ornament, tied to a branch or presented beside a gift.",
    budget: "$50 - $200",
    difficulty: "Easy",
    timeNeeded: "1-2 hours (tree already decorated)",
    decoration: "Christmas tree, fairy lights, tinsel, presents",
    bestFor: "Couples who love the magic of Christmas",
    pros: ["Tree and decorations already in place", "Christmas lights create beautiful ambience", "Festive and joyful atmosphere", "Family and friends may be present to celebrate"],
    cons: ["Holiday stress may affect the mood", "Family presence may limit intimacy", "Christmas association may be desired or not"],
    photographyTips: ["Use the Christmas lights as warm background bokeh", "Capture the ring among the tree ornaments", "Photograph the moment under the twinkling lights"],
    upgradeIdeas: ["Hide the ring in a Christmas ornament", "Arrange for a special ornament with your engagement date", "Play your favourite Christmas songs after the proposal"],
  },
  {
    title: "New Year's Eve Proposal",
    slug: "new-years-eve-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984921/resized_javier-gonzalez-fotografo-Lq5rJl4nvA8-unsplash_fvoszu.webp",
    category: "Christmas",
    description: "Propose at midnight on New Year's Eve. As everyone kisses at midnight, get down on one knee and ask the question. Your first kiss of the new year seals the engagement.",
    budget: "$100 - $500",
    difficulty: "Easy",
    timeNeeded: "Event timing",
    decoration: "New Year decorations, champagne, party setup",
    bestFor: "Couples who love fresh starts and celebrations",
    pros: ["The entire year becomes your anniversary", "Natural celebration atmosphere", "Countdown builds anticipation", "Easy to plan as part of NYE plans"],
    cons: ["Very popular — many people propose on NYE", "Can be clichéd or expected", "Parties can be too loud for intimate moments"],
    photographyTips: ["Capture the countdown and the proposal in one shot", "Use the party lights and champagne for celebratory photos", "Get a shot of the couple kissing with fireworks in the background"],
    upgradeIdeas: ["Arrange for personalised NYE party favours", "Book a private NYE dinner before the countdown", "Have fireworks arranged if possible"],
  },
  // ───── VALENTINE'S DAY ─────
  {
    title: "Valentine's Day Dinner Proposal",
    slug: "valentines-day-dinner-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781719182/resized_pexels-bertellifotografia-12802221_zvgt2o.webp",
    category: "Valentine's Day",
    description: "Propose on the most romantic day of the year. Plan a special Valentine's Day dinner at home or at a restaurant, with the ring presented as the ultimate Valentine's gift.",
    budget: "$100 - $500",
    difficulty: "Easy",
    timeNeeded: "2-4 hours",
    decoration: "Hearts, roses, candles, Valentine's decorations",
    bestFor: "Couples who love celebrating Valentine's Day",
    pros: ["Already the most romantic day", "Decorations and roses are expected", "Everyone is in a loving mood", "Easy to hide the ring among Valentine's gifts"],
    cons: ["Very common — can feel unoriginal", "Restaurants are crowded and expensive", "High expectations may add pressure"],
    photographyTips: ["Capture the Valentine's table setting", "Photograph the roses and decorations", "Get a shot of the ring among Valentine's gifts"],
    upgradeIdeas: ['Create a "12 days of Valentine\'s" leading to the proposal', "Arrange for a violinist or guitarist at dinner", "Write a Valentine's love letter that ends with the question"],
  },
  {
    title: "Valentine's Rose Petal Path",
    slug: "valentines-rose-petal-path",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984913/resized_valeriia-bugaiova-_pPHgeHz1uk-unsplash_ujbo55.webp",
    category: "Valentine's Day",
    description: "Create a path of rose petals from the front door to the living room where candles, balloons and the ring await. Every step builds anticipation on the most romantic day.",
    budget: "$150 - $400",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Rose petals, candles, heart-shaped balloons, Valentine's banner",
    bestFor: "Couples who want a grand Valentine's gesture",
    pros: ["Valentine's decorations are already available everywhere", "The day is designed for romance", "Rose petals and hearts fit the theme perfectly", "Everyone understands the significance"],
    cons: ["Expectations are very high on Valentine's Day", "Roses and decorations are more expensive", "Proposing on Valentine's Day can be predictable"],
    photographyTips: ["Capture the full rose petal path before she arrives", "Photograph the room from the entrance perspective", "Get close-ups of the ring among the rose petals"],
    upgradeIdeas: ["Arrange for a dozen roses to be delivered during dinner", "Include a box of Valentine's chocolates with the ring", "Write a Valentine's poem that reveals the proposal"],
  },
  // ───── INDOOR ─────
  {
    title: "Indoor Camping Adventure",
    slug: "indoor-camping-adventure",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804684/resized_vita-vilcina-KtOid0FLjqU-unsplash_jw00vj.webp",
    category: "Indoor",
    description: "Pitch a tent in your living room, add sleeping bags, fairy lights and a 'campfire' made of candles. Propose under the indoor stars with a projector on the ceiling.",
    budget: "$50 - $150",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours",
    decoration: "Tent, sleeping bags, fairy lights, candles, pillows, star projector",
    bestFor: "Outdoorsy couples who can't get to the wilderness",
    pros: ["Unique and creative indoor experience", "Cost-effective compared to real camping", "Works regardless of weather or season", "Creates a cosy, private 'campsite' atmosphere"],
    cons: ["Takes up significant living room space", "Floor may be uncomfortable", "Real tent setup requires some effort"],
    photographyTips: ["Capture the tent with fairy lights glowing inside", "Photograph the 'campfire' setup for a cosy feel", "Get shots of you both inside the tent together"],
    upgradeIdeas: ["Use a star projector on the ceiling for an indoor night sky", "Prepare camping snacks like s'mores and hot chocolate", "Add a telescope pointed at a photo of you both"],
  },
  {
    title: "Blanket Fort Proposal",
    slug: "blanket-fort-proposal-girlfriend",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804684/resized_vita-vilcina-KtOid0FLjqU-unsplash_jw00vj.webp",
    category: "Indoor",
    description: "Build a romantic blanket fort with glowing fairy lights inside. Spend the evening inside with snacks, and propose in your cosy hideaway.",
    budget: "$30 - $100",
    difficulty: "Moderate",
    timeNeeded: "1-2 hours",
    decoration: "Blankets, sheets, pillows, fairy lights, cushions, floor mats",
    bestFor: "Playful, nostalgic couples who love childhood throwbacks",
    pros: ["Fun, creative and nostalgic", "Very low cost using household items", "Creates a private world inside your home", "Makes for adorable photo opportunities"],
    cons: ["Takes up significant living room space", "May collapse if not built sturdily", "Not ideal for hot weather or small spaces"],
    photographyTips: ["Photograph the fort exterior before entering", "Capture the warm glow from inside the fort", "Get candid shots of you both inside enjoying the space"],
    upgradeIdeas: ["Line the inside walls with photos of your relationship", "Add a small battery-powered lantern for cosy lighting", "Prepare a 'fort picnic' with finger foods and drinks"],
  },
  // ───── OUTDOOR ─────
  {
    title: "Mountaintop Sunrise Proposal",
    slug: "mountaintop-sunrise-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022183/resized_eric-park-QbX8A8eHfzw-unsplash_esmjwt.webp",
    category: "Outdoor",
    description: "Hike to a mountain peak before dawn. Watch the sunrise together from the top and propose as the first rays of light illuminate the landscape.",
    budget: "$30 - $100",
    difficulty: "Hard",
    timeNeeded: "Full morning (early start + hike)",
    decoration: "None — the mountain vista is the decoration",
    bestFor: "Adventurous couples who love hiking and panoramic views",
    pros: ["Breathtaking natural scenery", "Unforgettable shared experience", "Sunrise light is magical for photos", "Feels like you're on top of the world"],
    cons: ["Requires serious hiking effort", "Very early wake-up required", "Weather can be unpredictable at altitude"],
    photographyTips: ["Hike with minimal camera gear for the climb", "Capture the sunrise colours spreading over the mountains", "Get silhouette shots against the bright morning sky"],
    upgradeIdeas: ["Pack a thermos of coffee for the summit", "Bring a small picnic breakfast to share after", "Stay to watch the full sunrise together"],
  },
  {
    title: "Lakeside Proposal",
    slug: "lakeside-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022183/resized_eric-park-QbX8A8eHfzw-unsplash_esmjwt.webp",
    category: "Outdoor",
    description: "Take her to a scenic lake, rent a rowboat or find a quiet shore spot. The reflection of the sky on the water creates a stunning mirror-like backdrop.",
    budget: "$50 - $200",
    difficulty: "Easy",
    timeNeeded: "2-3 hours",
    decoration: "Minimal — a blanket, maybe flowers if on shore",
    bestFor: "Couples who love water and peaceful natural settings",
    pros: ["Calm, serene atmosphere", "Beautiful water reflections", "Privacy in quieter lake spots", "Versatile — can be from boat or shore"],
    cons: ["Weather dependent", "Boat rental may be needed", "Water activities may distract from the moment"],
    photographyTips: ["Capture the reflection of the sky on the lake", "Photograph from the shore with the lake as backdrop", "Use the golden hour light reflecting on the water"],
    upgradeIdeas: ["Pack a gourmet lakeside picnic", "Rent a swan pedal boat for a fun approach", "End the day at a nearby lake-view restaurant"],
  },
  // ───── MINIMAL ─────
  {
    title: "The Simple Knee-Drop",
    slug: "simple-knee-drop-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022183/resized_eric-park-QbX8A8eHfzw-unsplash_esmjwt.webp",
    category: "Minimal",
    description: "The most minimal proposal possible — just you, her and the ring during an ordinary moment. No decorations, no plan, just pure, authentic love.",
    budget: "$0",
    difficulty: "Very Easy",
    timeNeeded: "5 minutes",
    decoration: "None",
    bestFor: "Couples who value authenticity over elaborate planning",
    pros: ["Zero cost and no planning stress", "Feels completely authentic and spontaneous", "Highlights the relationship, not the setting", "Proves love doesn't need a grand stage"],
    cons: ["No memorable photo or video unless planned", "May feel anticlimactic if she expected more effort", "No keepsake from the proposal setting"],
    photographyTips: ["Set up a hidden phone or camera beforehand", "Capture the genuine surprise and emotion", "Take a selfie together immediately after to mark the moment"],
    upgradeIdeas: ["Slip a note into her hand as you go down that says 'Marry me?'", "Have a favourite song playing already on a loop", "Choose a spot in your home that holds meaning"],
  },
  {
    title: "Handwritten Letter Proposal",
    slug: "handwritten-letter-proposal-girlfriend",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022194/resized_debby-hudson-1tCQcTjLoRQ-unsplash_jriycf.webp",
    category: "Minimal",
    description: "Write a heartfelt letter expressing all your love and intentions. At the end of the letter, write 'Will you marry me?' and present the ring beside it.",
    budget: "$5 - $20",
    difficulty: "Easy",
    timeNeeded: "1-2 hours (writing the letter)",
    decoration: "The letter, a pen, maybe a single flower",
    bestFor: "Writers and deeply romantic souls",
    pros: ["Incredibly personal and heartfelt", "Very low cost", "Focuses entirely on your words and feelings", "The letter becomes a treasured keepsake"],
    cons: ["No visual drama or spectacle", "Requires good writing ability", "Partner may read it too quickly and miss the moment"],
    photographyTips: ["Photograph the letter and ring together on paper", "Capture her reading the letter from above", "Get a close-up of the final sentence with the ring"],
    upgradeIdeas: ["Write the letter on special stationery", "Seal the letter with a wax stamp", "Read the letter aloud before showing the ring"],
  },
  // ───── ELEGANT ─────
  {
    title: "Elegant Dining Room Setup",
    slug: "elegant-dining-room-setup",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781719182/resized_pexels-bertellifotografia-12802221_zvgt2o.webp",
    category: "Elegant",
    description: "Transform your dining room into an elegant fine-dining experience. White tablecloth, crystal glassware, fresh flowers, candles and a multi-course meal you've prepared.",
    budget: "$150 - $400",
    difficulty: "Hard",
    timeNeeded: "4-6 hours",
    decoration: "Tablecloth, charger plates, crystal glasses, candles, floral centrepiece",
    bestFor: "Couples who appreciate classic elegance",
    pros: ["Stunning visual presentation", "Feels like a Michelin-star restaurant", "Very romantic and sophisticated", "Great for formal photo memories"],
    cons: ["Requires significant preparation and cooking", "Expensive for premium ingredients", "High expectations with elegant setup"],
    photographyTips: ["Photograph the full table setting from above", "Capture the candlelit ambience in detail", "Get shots of each course beautifully plated"],
    upgradeIdeas: ["Print a custom menu card for the evening", "Pair each course with a specific wine", "Serve a palate cleanser between courses"],
  },
  {
    title: "Champagne and Strawberries",
    slug: "champagne-strawberries-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781719182/resized_pexels-bertellifotografia-12802221_zvgt2o.webp",
    category: "Elegant",
    description: "The epitome of simple elegance — chilled champagne, a bowl of fresh strawberries dipped in chocolate, and a beautifully presented ring box on a silver tray.",
    budget: "$80 - $200",
    difficulty: "Very Easy",
    timeNeeded: "30 min - 1 hour",
    decoration: "Champagne bucket, silver tray, strawberry bowl, candle",
    bestFor: "Couples who appreciate simple luxury",
    pros: ["Quick and easy to set up", "Elegant and timeless aesthetic", "Champagne is naturally celebratory", "Feels luxurious with minimal effort"],
    cons: ["Simple setup may not feel elaborate enough", "Champagne cost can add up for premium brands", "Limited photo variety compared to fuller setups"],
    photographyTips: ["Capture the champagne pour with bubbles", "Photograph the strawberries and chocolate in close-up", "Get a shot of the ring beside the champagne glass"],
    upgradeIdeas: ["Use personalised champagne flutes", "Include a love letter tied to the bottle", "Add chocolate-covered strawberries with custom messages"],
  },
  // ───── CREATIVE ─────
  {
    title: "Custom Song Proposal",
    slug: "custom-song-proposal",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781811265/resized_darren-lawrence-EpeNGhitrlc-unsplash_wbdnn7.webp",
    category: "Creative",
    description: "Write and perform a custom song that tells your love story. The final lyrics change to 'Will you marry me?' as you get down on one knee with the guitar still in hand.",
    budget: "$0 - $100",
    difficulty: "Hard",
    timeNeeded: "Days to weeks (writing + practice)",
    decoration: "Musical instrument, maybe a single spotlight",
    bestFor: "Musical couples and creative romantics",
    pros: ["Incredibly personal and creative", "Shows immense effort and talent", "The song becomes a permanent keepsake", "Unique — almost no one does this"],
    cons: ["Requires musical ability and songwriting skills", "Performance anxiety can affect delivery", "Not suitable for tone-deaf partners"],
    photographyTips: ["Record the full performance on video", "Capture close-ups of you playing and singing", "Photograph her reaction as she realises the lyrics"],
    upgradeIdeas: ["Record the song professionally after the proposal", "Create a lyric video with your photos", "Perform at a venue that means something to you both"],
  },
  {
    title: "Karaoke Night Proposal",
    slug: "karaoke-night-proposal-girlfriend",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781811265/resized_darren-lawrence-EpeNGhitrlc-unsplash_wbdnn7.webp",
    category: "Creative",
    description: "Set up a karaoke machine at home. Sing a song that's meaningful to your relationship, then change the lyrics at the end to ask the question.",
    budget: "$50 - $150",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours",
    decoration: "Karaoke machine or app, microphone, string lights, snacks",
    bestFor: "Musical couples who aren't afraid to be silly",
    pros: ["Fun and entertaining approach", "Shows courage and creativity", "Can be recorded for a hilarious keepsake", "Reduces nerves through music and laughter"],
    cons: ["Requires musical confidence", "Technical issues may disrupt the moment", "Not ideal if your partner is shy about singing"],
    photographyTips: ["Film the entire performance from start to finish", "Capture the moment they realise the lyrics have changed", "Get a photo of both of you with the microphone after"],
    upgradeIdeas: ["Write personalised lyrics that tell your love story", "Prepare a duet where you both sing the final part together", "Create a custom backing track with a recorded intro"],
  },
  // ───── UNIQUE ─────
  {
    title: "Fortune Cookie Surprise",
    slug: "fortune-cookie-surprise",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781719182/resized_pexels-bertellifotografia-12802221_zvgt2o.webp",
    category: "Unique",
    description: "Order custom fortune cookies with messages that lead to 'Will you marry me?'. Serve them with a Chinese takeout dinner for a fun, unexpected proposal.",
    budget: "$30 - $80",
    difficulty: "Easy",
    timeNeeded: "1-2 hours (plus ordering time)",
    decoration: "Chinese takeout setup, candles, chopsticks, tea lights",
    bestFor: "Couples who love takeout nights and playful surprises",
    pros: ["Fun, unexpected and creative", "Custom fortune cookies are affordable", "Builds anticipation through multiple cookies", "Works with a casual takeout night theme"],
    cons: ["Requires ordering custom cookies in advance", "Partner may break the cookie without reading it", "The ring cannot be hidden inside a real cookie"],
    photographyTips: ["Capture the takeout spread with cookies prominent", "Photograph them reading each fortune", "Document the moment they read the final proposal fortune"],
    upgradeIdeas: ['Create a "Chinese takeout" themed proposal night', "Add the ring box beside the final fortune cookie", "Use chopsticks with personalised messages printed on them"],
  },
  {
    title: "Memory Jar Proposal",
    slug: "memory-jar-proposal-girlfriend",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022194/resized_debby-hudson-1tCQcTjLoRQ-unsplash_jriycf.webp",
    category: "Unique",
    description: "Fill a beautiful jar with small scrolls, each containing a memory from your relationship. Ask her to read a few. The final scroll reads 'Will you marry me?'.",
    budget: "$15 - $50",
    difficulty: "Easy",
    timeNeeded: "2-3 hours (writing memories)",
    decoration: "Glass jar, coloured paper, ribbon, fairy lights around the jar",
    bestFor: "Sentimental couples who cherish memories",
    pros: ["Beautiful and sentimental", "Celebrates your relationship in a unique way", "Very low cost", "The jar becomes a permanent keepsake"],
    cons: ["Takes time to write out the memories", "She may not read enough scrolls to reach the proposal one", "Less dramatic than elaborate setups"],
    photographyTips: ["Capture the jar beautifully displayed", "Photograph her pulling scrolls and reading them", "Get a close-up of the proposal scroll beside the ring"],
    upgradeIdeas: ["Use different coloured paper for different years", "Include small photos attached to some scrolls", "Add a ribbon around the jar with a bow"],
  },
];

const faqItems: Array<{ question: string; answer: string }> = [
  {
    question: "What is the best proposal idea for a girlfriend?",
    answer: "The best proposal idea depends entirely on her personality and your relationship. For romantic partners, a candlelit dinner or bedroom rose petal setup works beautifully. For adventurous couples, a sunset hike or beach proposal is ideal. The key is to choose something that reflects her style and your shared memories. When in doubt, personalisation always wins over grandeur.",
  },
  {
    question: "How much should I spend on a proposal for my girlfriend?",
    answer: "Proposal costs vary widely from $0 (a simple knee-drop at home) to $5,000+ (luxury yacht or destination proposals). Most couples spend between $100 and $500 on the proposal itself, excluding the ring. Focus on what feels meaningful rather than what looks expensive. A heartfelt proposal in your living room can be more memorable than an extravagant gesture.",
  },
  {
    question: "What is a good low-budget proposal idea for girlfriend?",
    answer: "Several proposal ideas cost under $50: a handwritten letter proposal, a park bench proposal at a meaningful location, a simple home-cooked dinner, or a memory jar filled with handwritten notes. The sunrise or sunset proposal also costs nothing but the effort of being there. Low budget doesn't mean low impact — the most important element is your sincere words.",
  },
  {
    question: "How do I propose to my girlfriend at home?",
    answer: "Proposing at home is intimate, private and completely customisable. Choose a room that holds meaning — the living room where you watch movies together, the bedroom where you have your morning talks, or the balcony where you've shared sunsets. Decorate with fairy lights, candles, rose petals or photos. Plan the setup while she's away, then bring her home to the surprise. Get down on one knee and speak from the heart.",
  },
  {
    question: "How do I plan a surprise proposal for my girlfriend?",
    answer: "Start planning 2-4 weeks in advance. Choose your proposal idea, buy the ring and confirm her ring size. Select a date when she'll be relaxed and unsuspecting. Coordinate with friends or family if they're involved. Set up decorations while she's away, position a hidden camera or photographer, and prepare your speech. Have a backup plan for weather if outdoors. Most importantly, trust your heart — the perfect moment is whenever you choose to ask.",
  },
  {
    question: "What should I say when proposing to my girlfriend?",
    answer: "Speak from the heart. Share specific memories about when you knew she was the one, what you love about her, and why you want to spend your life with her. Keep it between 1-3 minutes. Practice aloud beforehand so you feel comfortable. End with the four most important words: 'Will you marry me?' If you need help, explore our proposal speech examples and love quotes for inspiration.",
  },
  {
    question: "How do I propose on a budget in India?",
    answer: "India offers many affordable proposal options. Propose at home using fairy lights (available for ₹500-1000), rose petals from local markets, and candles. A rooftop dinner you cook yourself costs very little. A park or garden proposal at a local landmark is free and romantic. Use local flowers like marigolds or jasmine for decoration. The key is creativity — Indian homes already have vibrant colours and warm atmospheres that make beautiful proposal settings.",
  },
  {
    question: "How do I propose to my girlfriend on her birthday?",
    answer: "A birthday proposal combines two celebrations into one. Present the ring as the final birthday gift after she's opened everything else. Have her birthday cake decorated with 'Will you marry me?' in icing. Or decorate the room with birthday decorations and hide the ring among them. The advantage is that birthday celebrations provide natural cover for your planning.",
  },
  {
    question: "What decorations do I need for a romantic proposal?",
    answer: "The most effective proposal decorations are fairy lights (for warmth and magic), candles (for intimacy and soft lighting), rose petals (for classic romance), balloons (for celebration and fun), and fresh flowers (for elegance and beauty). Photos from your relationship add a deeply personal touch. Remember that 2-3 well-chosen elements are more effective than a crowded space of decorations.",
  },
  {
    question: "How do I propose to my girlfriend without a ring?",
    answer: "You can propose without a ring using a placeholder like a family heirloom ring, a meaningful piece of jewellery, or even a written promise on a beautiful card. Some couples choose to shop for the ring together after the proposal. What matters most is the intention behind the question, not the ring itself. You can always have a formal ring ceremony later.",
  },
  {
    question: "Should I propose in public or private?",
    answer: "This depends entirely on your girlfriend's personality. Public proposals (restaurant, park, event) can be exciting and create a shared memory with an audience. Private proposals (home, hotel room, quiet beach) are intimate and allow for genuine emotion without self-consciousness. If unsure, choose private — you can always celebrate publicly afterwards.",
  },
  {
    question: "How do I keep the proposal a secret from my girlfriend?",
    answer: "Plan the setup while she's at work or out with friends. Store the ring in a secure location she never accesses — a locked drawer, your car, or with a trusted friend. Use a decoy activity (like a regular date night) to avoid suspicion. Coordinate with friends via separate chat groups. If you live together, use a friend's house for decoration prep and setup.",
  },
  {
    question: "How do I propose to my girlfriend on Valentine's Day?",
    answer: "Valentine's Day proposals are naturally romantic. Plan a special Valentine's dinner at home or a restaurant. Use the Valentine's decorations (hearts, roses, candles) that are already in place. Hide the ring in a Valentine's gift box, attach it to a rose stem, or present it with dessert. The day is already about love, so your proposal fits perfectly into the theme.",
  },
  {
    question: "What is a unique proposal idea for girlfriend?",
    answer: "Unique proposals stand out because they're personalised. Consider a custom puzzle that reveals the question, a song you wrote and performed, a fortune cookie surprise with custom messages, a memory jar filled with relationship highlights, or a treasure hunt across your meaningful locations. The most unique proposal is one that only you could have planned because it's based on your specific relationship.",
  },
  {
    question: "How do I propose to my girlfriend during a trip?",
    answer: "A travel proposal adds adventure to the moment. Choose a scenic location at your destination — a viewpoint, beach, waterfall or iconic landmark. Propose during a golden hour for the best light. If you're on a hike, propose at the summit. If at a resort, decorate the room or propose on a private dinner setup. Consider hiring a local photographer to discreetly capture the moment.",
  },
  {
    question: "How do I propose to my long-distance girlfriend?",
    answer: "Long-distance proposals can be incredibly romantic. Surprise her by visiting her city unannounced. Propose at the airport when she picks you up or at her doorstep. If you can't travel, propose over a video call with the ring visible on screen. Send her a package with clues leading to the video call. For long distance couples, the proposal symbolises the end of the separation and the beginning of your life together.",
  },
  {
    question: "What if my girlfriend says no to the proposal?",
    answer: "While this is a concern for many, preparing emotionally is important. Choose a private setting so the moment isn't witnessed by others if it doesn't go as hoped. Have an open conversation beforehand about marriage and your future together — if you're on the same page about your relationship direction, a 'no' is unlikely. If she does need time, respect her answer and give her space to process.",
  },
  {
    question: "How do I capture the proposal on camera?",
    answer: "For photos, set up a camera on a tripod in advance, positioned to capture the main proposal area. Use a wide-angle lens for good framing. A hidden photographer is ideal — ask a friend to hide nearby or hire a professional who can blend into the environment. Smartphones with voice activation can also work. Inform the photographer in advance about the timing and location.",
  },
  {
    question: "How long should a proposal speech be?",
    answer: "Aim for 1-3 minutes. This is long enough to express your feelings and share meaningful thoughts, but short enough to maintain emotional intensity. Practice your speech aloud several times so you're comfortable with the words. Write down bullet points rather than a full script to avoid sounding rehearsed. The most memorable speeches come from the heart, not from a page.",
  },
  {
    question: "Can I propose without a photographer?",
    answer: "Absolutely. Many couples don't have a photographer and still treasure the memory. Set up a smartphone on a tripod to record the moment. Ask a friend to hide and capture photos. Take a selfie together immediately after to commemorate. Some couples even hire a photographer afterwards for engagement photos in the same location. The memory of the moment matters more than the photos.",
  },
  {
    question: "How do I prepare for a proposal at a restaurant?",
    answer: "Call the restaurant in advance to discuss your plan. Request a quiet table, inform them about the proposal timing, and ask about their photography policy. Choose a dish that won't be too messy or distracting. Coordinate with the waiter to bring the ring with dessert or in a champagne glass. Tip generously for their cooperation. Some restaurants offer proposal packages that include decorations and a photographer.",
  },
  {
    question: "What time of day is best for a proposal?",
    answer: "Sunset (golden hour) is widely considered the most romantic time for proposals because of the warm, flattering light and the natural beauty of the sky. Evening proposals work well for candlelit or fairy light setups. Morning proposals are ideal for breakfast in bed surprises. Choose a time when both you and your girlfriend will be relaxed, unhurried and fully present.",
  },
  {
    question: "Should I involve her family in the proposal?",
    answer: "Involving family can make the proposal even more special if your girlfriend is close to them. You can have her parents present at the proposal, arrange for them to arrive immediately after, or ask for their blessing beforehand. If you're proposing in India, family involvement is often expected and appreciated. However, if she values privacy, a quiet proposal followed by family calls later works better.",
  },
];

const tocItems = [
  { id: "quick-answer", label: "Quick Answer" },
  { id: "why-proposal", label: "Why These Ideas Work" },
  { id: "proposal-ideas", label: "60 Proposal Ideas" },
  { id: "decoration-guide", label: "Decoration Guide" },
  { id: "planning-timeline", label: "Planning Timeline" },
  { id: "budget-guide", label: "Budget Guide" },
  { id: "ring-guide", label: "Ring Buying Guide" },
  { id: "speech-examples", label: "Speech Examples" },
  { id: "checklist", label: "Checklist" },
  { id: "mistakes", label: "Mistakes to Avoid" },
  { id: "dos-donts", label: "Dos & Don'ts" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related Guides" },
];

const internalLinks = [
  { href: "/proposal-ideas", label: "All Proposal Ideas" },
  { href: "/proposal-ideas/marriage-proposal-ideas-at-home", label: "Marriage Proposal Ideas at Home" },
  { href: "/proposal-ideas/romantic-proposals", label: "Romantic Proposals" },
  { href: "/proposal-ideas/beach-proposals", label: "Beach Proposals" },
  { href: "/proposal-ideas/surprise-proposals", label: "Surprise Proposals" },
  { href: "/proposal-ideas/adventure-proposals", label: "Adventure Proposals" },
  { href: "/date-ideas", label: "Date Ideas" },
  { href: "/date-ideas/at-home-date-ideas", label: "At Home Date Ideas" },
  { href: "/gifts/proposal-gifts", label: "Proposal Gifts" },
  { href: "/messages/proposal-messages", label: "Proposal Messages" },
  { href: "/quotes/love-proposal-quotes", label: "Love Proposal Quotes" },
  { href: "/love-letters/proposal-love-letters", label: "Proposal Love Letters" },
  { href: "/love-tools/relationship-compatibility-test", label: "Relationship Compatibility Test" },
  { href: "/love-games/love-calculator", label: "Love Calculator" },
];

const categoryLabels: Record<string, string> = {
  "At Home": "At Home Proposals",
  "Bedroom": "Bedroom Proposals",
  "Balcony": "Balcony Proposals",
  "Terrace": "Terrace Proposals",
  "Birthday": "Birthday Proposals",
  "Anniversary": "Anniversary Proposals",
  "Beach": "Beach Proposals",
  "Restaurant": "Restaurant Proposals",
  "Cafe": "Cafe Proposals",
  "Movie Night": "Movie Night Proposals",
  "Road Trip": "Road Trip Proposals",
  "Luxury": "Luxury Proposals",
  "Budget": "Budget Proposals",
  "Rainy Day": "Rainy Day Proposals",
  "Long Distance Reunion": "Long Distance Reunion Proposals",
  "Treasure Hunt": "Treasure Hunt Proposals",
  "Photo Wall": "Photo Wall Proposals",
  "Candlelight Dinner": "Candlelight Dinner Proposals",
  "Fairy Lights": "Fairy Light Proposals",
  "Picnic": "Picnic Proposals",
  "Hotel Room": "Hotel Room Proposals",
  "Garden": "Garden Proposals",
  "Sunset": "Sunset Proposals",
  "Rooftop": "Rooftop Proposals",
  "Proposal During Travel": "Proposal During Travel",
  "Festival Proposal": "Festival Proposals",
  "Christmas": "Christmas Proposals",
  "New Year": "New Year Proposals",
  "Valentine's Day": "Valentine's Day Proposals",
  "Indoor": "Indoor Proposals",
  "Outdoor": "Outdoor Proposals",
  "Minimal": "Minimal Proposals",
  "Elegant": "Elegant Proposals",
  "Creative": "Creative Proposals",
  "Unique": "Unique Proposals",
};

function groupByCategory(ideas: ProposalIdeaEntry[]): Record<string, ProposalIdeaEntry[]> {
  const grouped: Record<string, ProposalIdeaEntry[]> = {};
  const seenSlugs = new Set<string>();
  for (const idea of ideas) {
    if (seenSlugs.has(idea.slug)) continue;
    seenSlugs.add(idea.slug);
    if (!grouped[idea.category]) grouped[idea.category] = [];
    grouped[idea.category].push(idea);
  }
  return grouped;
}

// ── Page Component ─────────────────────────────────────────────────────────

export default function ProposalIdeasForGirlfriendPage() {
  const groupedIdeas = groupByCategory(proposalIdeasList);
  const categoryOrder = [
    "At Home", "Bedroom", "Balcony", "Terrace", "Birthday", "Anniversary",
    "Beach", "Restaurant", "Cafe", "Movie Night", "Road Trip", "Luxury",
    "Budget", "Rainy Day", "Long Distance Reunion", "Treasure Hunt",
    "Photo Wall", "Candlelight Dinner", "Fairy Lights", "Picnic",
    "Hotel Room", "Garden", "Sunset", "Rooftop", "Proposal During Travel",
    "Festival Proposal", "Christmas", "New Year", "Valentine's Day",
    "Indoor", "Outdoor", "Minimal", "Elegant", "Creative", "Unique",
  ];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "60+ Best Proposal Ideas for Girlfriend – Romantic, Unique & Budget-Friendly",
    description: "Discover 60+ romantic proposal ideas for girlfriend. From surprise bedroom setups to candlelit dinners, beach proposals, birthday surprises, and budget-friendly plans.",
    image: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984914/resized_valeriia-bugaiova-_pPHgeHz1uk-unsplash_ujbo55.webp",
    author: { "@type": "Organization", name: "LoveVerse Editorial Team", url: "https://www.myloveverse.com/authors/loveverse-editorial-team" },
    publisher: { "@type": "Organization", name: "LoveVerse", url: "https://www.myloveverse.com", logo: "https://www.myloveverse.com/logo.png" },
    datePublished: "2026-03-10",
    dateModified: "2026-07-23",
    mainEntityOfPage: CANONICAL_URL,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" },
      { "@type": "ListItem", position: 2, name: "Proposal Ideas", item: "https://www.myloveverse.com/proposal-ideas" },
      { "@type": "ListItem", position: 3, name: "Proposal Ideas for Girlfriend", item: CANONICAL_URL },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How To Plan a Proposal for Your Girlfriend",
    description: "Step-by-step guide to planning a memorable proposal for your girlfriend.",
    step: [
      { "@type": "HowToStep", position: 1, name: "Know Her Style", text: "Consider her personality — does she love grand gestures or intimate moments?" },
      { "@type": "HowToStep", position: 2, name: "Choose Your Idea", text: "Pick from 60+ proposal ideas based on budget, setting and her preferences." },
      { "@type": "HowToStep", position: 3, name: "Buy the Ring", text: "Choose a ring that matches her style. Know her ring size beforehand." },
      { "@type": "HowToStep", position: 4, name: "Plan the Setup", text: "Gather decorations, plan the layout and prepare your speech." },
      { "@type": "HowToStep", position: 5, name: "Coordinate Support", text: "Enlist friends for photography or setup help if needed." },
      { "@type": "HowToStep", position: 6, name: "Propose from the Heart", text: "Stay calm, speak from your heart and ask the question." },
      { "@type": "HowToStep", position: 7, name: "Celebrate Together", text: "Have a celebration planned — champagne, dinner or time with loved ones." },
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "60+ Proposal Ideas for Girlfriend",
    itemListElement: proposalIdeasList.map((idea, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: idea.title,
      description: idea.description.substring(0, 150),
      url: `https://www.myloveverse.com/proposal-ideas/${SLUG}#${idea.slug}`,
    })),
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "60+ Best Proposal Ideas for Girlfriend – Romantic, Unique & Budget-Friendly",
    description: "Discover 60+ romantic proposal ideas for girlfriend. From surprise bedroom setups to candlelit dinners, beach proposals, birthday surprises.",
    url: CANONICAL_URL,
    breadcrumb: { "@type": "BreadcrumbList", itemListElement: breadcrumbSchema.itemListElement },
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "LoveVerse",
    url: "https://www.myloveverse.com",
    logo: "https://www.myloveverse.com/logo.png",
    sameAs: [
      "https://facebook.com/myloveverse",
      "https://instagram.com/myloveverse",
      "https://pinterest.com/myloveverse",
    ],
  };

  return (
    <section className="bg-[#FFFDF9] pt-[120px] pb-32" aria-labelledby="page-heading">
      {/* JSON-LD Schemas */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />

      <div className="relative mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        {/* ===== BREADCRUMBS ===== */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-2 text-[12px] text-[#4a4a4a]/50">
            <li>
              <Link href="/" className="transition-colors duration-200 hover:text-[#B76E79]">Home</Link>
            </li>
            <li aria-hidden="true" className="text-[#4a4a4a]/30">/</li>
            <li>
              <Link href="/proposal-ideas" className="transition-colors duration-200 hover:text-[#B76E79]">Proposal Ideas</Link>
            </li>
            <li aria-hidden="true" className="text-[#4a4a4a]/30">/</li>
            <li className="text-[#B76E79] font-medium truncate max-w-[280px]" aria-current="page">
              Proposal Ideas for Girlfriend
            </li>
          </ol>
        </nav>

        {/* ===== HERO ===== */}
        <div className="relative h-[320px] sm:h-[400px] lg:h-[460px] overflow-hidden bg-[#F6EEE7]" aria-labelledby="hero-heading">
          <SmartImage
            src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984914/resized_valeriia-bugaiova-_pPHgeHz1uk-unsplash_ujbo55.webp"
            alt="Romantic proposal ideas for girlfriend with rose petals and candles"
            fill
            className="object-cover"
            priority
            variant="hero"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-[#171717]/20 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center px-6 sm:px-8 max-w-[800px]">
              <div className="mb-3 flex flex-wrap items-center justify-center gap-3 text-[11px] text-white/60">
                <span className="inline-flex items-center gap-1">
                  <span>LoveVerse Editorial Guide</span>
                </span>
                <span className="text-white/30" aria-hidden="true">|</span>
                <span>60+ Proposal Ideas</span>
                <span className="text-white/30" aria-hidden="true">|</span>
                <span>Updated 2026</span>
              </div>
              <div className="inline-flex items-center gap-2 border border-white/20 rounded-full px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/60">
                <Heart size={10} aria-hidden="true" />
                LoveVerse Editorial Premium
              </div>
              <h1 id="hero-heading" className="font-['Playfair_Display'] mt-5 text-[30px] sm:text-[42px] lg:text-[52px] font-bold leading-[1.05] tracking-[-0.02em] text-white">
                Proposal Ideas for Girlfriend
              </h1>
              <p className="font-['Poppins'] mt-3 max-w-[600px] mx-auto text-[14px] leading-[1.7] text-white/50">
                60+ romantic, creative and unique ways to ask the most important question. From candlelit dinners to beach sunsets, find the perfect proposal idea for your girlfriend.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/proposal-ideas"
                  className="inline-flex items-center gap-2 border-b border-white/30 pb-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70 transition-colors duration-300 hover:text-[#B76E79] hover:border-[#B76E79]"
                >
                  Browse All Ideas
                  <ArrowRight size={11} aria-hidden="true" />
                </Link>
                <Link
                  href="/gifts/proposal-gifts"
                  className="inline-flex items-center gap-2 border-b border-white/30 pb-1 text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70 transition-colors duration-300 hover:text-[#B76E79] hover:border-[#B76E79]"
                >
                  Proposal Gifts
                  <ArrowRight size={11} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ===== AUTHOR BOX ===== */}
        <div className="mt-8 flex flex-wrap items-center gap-6 border-b border-[#171717]/10 pb-6">
          <div className="flex items-center gap-3">
            <Link href="/authors/loveverse-editorial-team" className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B76E79]/10 transition-colors hover:bg-[#B76E79]/20">
              <User size={16} className="text-[#B76E79]" aria-hidden="true" />
            </Link>
            <div>
              <Link href="/authors/loveverse-editorial-team" className="text-[12px] font-semibold text-[#171717] hover:text-[#B76E79] transition-colors">
                LoveVerse Editorial Team
              </Link>
              <p className="text-[10px] text-[#4a4a4a]/50">Relationship & Proposal Experts</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-[11px] text-[#4a4a4a]/50">
            <span className="flex items-center gap-1.5">
              <Calendar size={12} aria-hidden="true" />
              Updated: July 23, 2026
            </span>
            <span className="flex items-center gap-1.5">
              <Clock size={12} aria-hidden="true" />
              35 min read
            </span>
            <span className="flex items-center gap-1.5">
              <Shield size={12} aria-hidden="true" />
              Editorial
            </span>
          </div>
        </div>

        {/* ===== LAYOUT ===== */}
        <div className="mt-12 flex gap-12 lg:gap-20">
          {/* SIDEBAR TOC */}
          <aside className="hidden lg:block w-[200px] shrink-0" aria-label="Table of contents">
            <div className="sticky top-28 space-y-1">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B76E79]/50 pb-4">
                On this page
              </p>
              {tocItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="block py-2 text-[12px] font-medium text-[#171717]/40 transition-colors duration-200 hover:text-[#B76E79] border-l-2 border-transparent hover:border-[#B76E79] pl-4"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <div className="sticky top-[400px] mt-8 space-y-3 border-t border-[#B76E79]/10 pt-6">
              <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#B76E79]/50 pb-1">Quick Links</p>
              <Link
                href="/proposal-ideas"
                className="flex items-center gap-2 rounded-lg border border-[#B76E79]/20 px-4 py-2.5 text-[11px] font-medium text-[#171717] transition-all hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5"
              >
                <Heart size={13} className="text-[#B76E79]" />
                All Proposal Ideas
              </Link>
              <Link
                href="/gifts/proposal-gifts"
                className="flex items-center gap-2 rounded-lg border border-[#B76E79]/20 px-4 py-2.5 text-[11px] font-medium text-[#171717] transition-all hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5"
              >
                <DollarSign size={13} className="text-[#B76E79]" />
                Proposal Gifts
              </Link>
              <Link
                href="/quotes/love-proposal-quotes"
                className="flex items-center gap-2 rounded-lg border border-[#B76E79]/20 px-4 py-2.5 text-[11px] font-medium text-[#171717] transition-all hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5"
              >
                <Heart size={13} className="text-[#B76E79]" />
                Proposal Quotes
              </Link>
            </div>
          </aside>

          {/* MAIN CONTENT */}
          <div className="flex-1 min-w-0 max-w-[820px]">

            {/* ===== QUICK ANSWER ===== */}
            <section id="quick-answer" aria-labelledby="quick-answer-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Quick Answer
              </p>
              <h2 id="quick-answer-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                What is the Best Way to Propose to Your Girlfriend?
              </h2>
              <div className="mt-6 space-y-6 text-[17px] leading-[1.95] text-[#4a4a4a]">
                <p>
                  The best way to propose to your girlfriend is to choose an approach that reflects her personality and your unique relationship. Whether she dreams of a candlelit dinner at home, a surprise beach proposal at sunset, or a simple heartfelt moment in your living room — the most important ingredient is sincerity, not extravagance.
                </p>
                <p>
                  This comprehensive guide covers 60+ proposal ideas for girlfriend, organised into categories based on setting, style and budget. Each idea includes detailed breakdowns of budget, difficulty, time needed, decoration suggestions, pros, cons, photography tips and upgrade ideas. Whether your budget is $0 or $5,000, there is a perfect proposal idea here for every couple.
                </p>
                <p>
                  From romantic at-home setups to adventurous outdoor proposals, from birthday surprises to luxury experiences — these ideas are designed to help you create a moment she will treasure forever. The key is to plan thoughtfully, speak from the heart and let your love be the centrepiece of the occasion.
                </p>
              </div>
            </section>

            {/* ===== WHY THIS WORKS ===== */}
            <section id="why-proposal" className="mt-20" aria-labelledby="why-proposal-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Why These Ideas Work
              </p>
              <h2 id="why-proposal-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Why a Thoughtful Proposal Matters
              </h2>
              <div className="mt-6 space-y-6 text-[17px] leading-[1.95] text-[#4a4a4a]">
                <p>
                  A proposal is more than just asking a question — it's a declaration of your love, a celebration of your journey and the beginning of your forever. The effort you put into planning shows your girlfriend how much she means to you and sets the tone for your engagement.
                </p>
                <p>
                  <strong>Personalisation is everything.</strong> The most memorable proposals aren't the most expensive — they're the ones that feel uniquely 'you'. When you incorporate inside jokes, favourite places, shared memories and her personal style, the proposal becomes a reflection of your relationship rather than a generic gesture.
                </p>
                <p>
                  <strong>Setting matters, but connection matters more.</strong> Whether you propose in a five-star restaurant or your own kitchen, what she will remember is how you made her feel. The right setting enhances the moment, but your words and sincerity are what she will carry in her heart forever.
                </p>
                <p>
                  <strong>Planning shows commitment.</strong> Taking the time to plan a thoughtful proposal demonstrates that you've been thinking about this moment, that you know her preferences and that you're invested in creating a beautiful memory. This effort itself is a powerful expression of your love.
                </p>
              </div>
              {/* Expert tip box */}
              <div className="mt-8 rounded-xl border border-[#B76E79]/20 bg-[#B76E79]/5 p-6">
                <p className="text-[14px] leading-[1.8] text-[#4a4a4a]">
                  <strong>Expert Tip:</strong> Relationship experts recommend choosing a proposal style that matches your partner's personality. Introverted partners may prefer intimate home proposals, while extroverts might love a public gesture. The key is knowing what will make her feel most loved and comfortable. A proposal that aligns with her personality will always feel more authentic and meaningful.
                </p>
              </div>
            </section>

            {/* ===== 60 PROPOSAL IDEAS ===== */}
            <section id="proposal-ideas" className="mt-24" aria-labelledby="ideas-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Proposal Ideas
              </p>
              <h2 id="ideas-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                60+ Proposal Ideas for Girlfriend
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Browse through our curated collection of proposal ideas, organised by category. Each idea includes budget, difficulty, time needed, decoration suggestions, pros, cons, photography tips and upgrade ideas to help you choose the perfect approach for your girlfriend.
              </p>

              {categoryOrder.map((category) => {
                const ideas = groupedIdeas[category];
                if (!ideas || ideas.length === 0) return null;
                return (
                  <div key={category} className="mt-16">
                    <h3 id={`cat-${category.toLowerCase().replace(/\s+/g, "-").replace(/'/g, "")}`} className="font-['Playfair_Display'] text-[24px] sm:text-[28px] font-bold text-[#171717] border-b border-[#B76E79]/20 pb-4">
                      {categoryLabels[category] || `${category} Proposals`}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.7] text-[#4a4a4a]/70">
                      {category === "At Home" && "Home proposals offer privacy, comfort and complete control over the atmosphere. These ideas use your existing space creatively."}
                      {category === "Bedroom" && "The bedroom provides the ultimate privacy for an intimate, personal proposal moment."}
                      {category === "Balcony" && "Balconies blend the comfort of home with fresh air and natural views — perfect for evening proposals under string lights."}
                      {category === "Terrace" && "Terraces offer more space than a balcony, allowing for dining setups, lounge areas and stargazing proposals."}
                      {category === "Birthday" && "A birthday proposal combines two celebrations into one unforgettable day, with the ring as the ultimate gift."}
                      {category === "Anniversary" && "Anniversaries are already celebrations of your love — the proposal becomes the most memorable one yet."}
                      {category === "Beach" && "Beach proposals offer stunning natural backdrops with the sound of waves and golden sunset light."}
                      {category === "Restaurant" && "Restaurant proposals provide elegance, service and a celebratory atmosphere without the cleanup."}
                      {category === "Cafe" && "Cafe proposals are casual, charming and perfect for couples who bond over coffee."}
                      {category === "Movie Night" && "Movie night proposals combine cosy comfort with creative video elements for a memorable reveal."}
                      {category === "Road Trip" && "Road trip proposals turn a journey into an adventure with stunning scenic backdrops."}
                      {category === "Luxury" && "Luxury proposals offer VIP experiences with premium settings, services and unforgettable memories."}
                      {category === "Budget" && "Budget-friendly proposals prove that thoughtfulness matters more than spending — love doesn't need a price tag."}
                      {category === "Rainy Day" && "Rainy day proposals turn grey skies into romantic moments with cosy indoor atmospheres."}
                      {category === "Long Distance Reunion" && "Long distance reunion proposals celebrate the end of separation and the beginning of forever."}
                      {category === "Treasure Hunt" && "Treasure hunt proposals create an interactive journey through your relationship, ending with the ring."}
                      {category === "Photo Wall" && "Photo wall proposals celebrate your visual journey together, creating a stunning backdrop for the moment."}
                      {category === "Candlelight Dinner" && "Candlelight dinner proposals are timeless classics that never fail to create romantic atmosphere."}
                      {category === "Fairy Lights" && "Fairy light proposals transform any space into a magical, starry wonderland."}
                      {category === "Picnic" && "Picnic proposals combine nature, relaxation and romance for a laid-back yet meaningful moment."}
                      {category === "Hotel Room" && "Hotel room proposals offer a fresh setting away from home, with professional service and luxury comfort."}
                      {category === "Garden" && "Garden proposals use nature's beauty as a vibrant, living backdrop for your special moment."}
                      {category === "Sunset" && "Sunset proposals capture the golden hour's magic, creating warm, naturally beautiful memories."}
                      {category === "Rooftop" && "Rooftop proposals offer sweeping city views and a sense of being on top of the world."}
                      {category === "Proposal During Travel" && "Travel proposals combine adventure with romance, creating unforgettable destination memories."}
                      {category === "Festival Proposal" && "Festival proposals use the joy and colour of celebrations to create a vibrant, lively proposal atmosphere."}
                      {category === "Christmas" && "Christmas proposals take advantage of existing festive decorations and the season's natural warmth."}
                      {category === "New Year" && "New Year proposals symbolise new beginnings, with the countdown adding natural anticipation."}
                      {category === "Valentine's Day" && "Valentine's Day proposals leverage the most romantic day of the year for a love-filled celebration."}
                      {category === "Indoor" && "Indoor proposals use creative setups within your home for unique, weather-proof romantic moments."}
                      {category === "Outdoor" && "Outdoor proposals embrace nature with breathtaking landscapes and fresh air adventures."}
                      {category === "Minimal" && "Minimal proposals strip away everything except the essential — your love and your question."}
                      {category === "Elegant" && "Elegant proposals focus on sophistication, quality and timeless romantic aesthetics."}
                      {category === "Creative" && "Creative proposals use imagination and talent to craft one-of-a-kind proposal experiences."}
                      {category === "Unique" && "Unique proposals stand out with clever concepts that only you could have thought of."}
                    </p>

                    <div className="mt-8 space-y-8">
                      {ideas.slice(0, 10).map((idea) => (
                        <article key={idea.slug} id={idea.slug} className="rounded-xl border border-[#B76E79]/10 bg-white overflow-hidden">
                          <div className="p-6 sm:p-8">
                            <div className="flex items-start justify-between gap-4 mb-4">
                              <h4 className="font-['Playfair_Display'] text-[20px] sm:text-[24px] font-bold text-[#171717] leading-[1.15]">
                                {idea.title}
                              </h4>
                              <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#B76E79] bg-[#B76E79]/5 px-3 py-1 rounded-full">
                                {idea.category}
                              </span>
                            </div>
                            <p className="text-[14px] leading-[1.8] text-[#4a4a4a] mb-6">
                              {idea.description}
                            </p>

                            {/* Quick Stats */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
                              <div className="bg-[#FFF9F5] rounded-lg p-3">
                                <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#B76E79]/60">Budget</p>
                                <p className="mt-1 text-[14px] font-bold text-[#171717]">{idea.budget}</p>
                              </div>
                              <div className="bg-[#FFF9F5] rounded-lg p-3">
                                <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#B76E79]/60">Difficulty</p>
                                <p className="mt-1 text-[14px] font-bold text-[#171717]">{idea.difficulty}</p>
                              </div>
                              <div className="bg-[#FFF9F5] rounded-lg p-3">
                                <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#B76E79]/60">Time</p>
                                <p className="mt-1 text-[14px] font-bold text-[#171717]">{idea.timeNeeded}</p>
                              </div>
                              <div className="bg-[#FFF9F5] rounded-lg p-3">
                                <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#B76E79]/60">Best For</p>
                                <p className="mt-1 text-[12px] font-medium text-[#171717]">{idea.bestFor}</p>
                              </div>
                            </div>

                            {/* Decoration */}
                            <div className="mb-5">
                              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/70 mb-2">Decoration</p>
                              <p className="text-[13px] leading-[1.7] text-[#4a4a4a]">{idea.decoration}</p>
                            </div>

                            {/* Pros & Cons */}
                            <div className="grid sm:grid-cols-2 gap-6 mb-6">
                              <div>
                                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-green-700 mb-2 flex items-center gap-1.5">
                                  <CheckCircle size={12} aria-hidden="true" /> Pros
                                </p>
                                <ul className="space-y-1.5">
                                  {idea.pros.map((pro, idx) => (
                                    <li key={idx} className="flex items-start gap-2 text-[12px] leading-[1.6] text-[#4a4a4a]">
                                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-green-500" aria-hidden="true" />
                                      {pro}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-red-700 mb-2 flex items-center gap-1.5">
                                  <span className="text-[12px]" aria-hidden="true">&#10005;</span> Cons
                                </p>
                                <ul className="space-y-1.5">
                                  {idea.cons.map((con, idx) => (
                                    <li key={idx} className="flex items-start gap-2 text-[12px] leading-[1.6] text-[#4a4a4a]">
                                      <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" aria-hidden="true" />
                                      {con}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            {/* Photography Tips */}
                            <div className="mb-6">
                              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/70 mb-2">Photography Tips</p>
                              <ul className="space-y-1">
                                {idea.photographyTips.map((tip, idx) => (
                                  <li key={idx} className="flex items-start gap-2 text-[12px] leading-[1.6] text-[#4a4a4a]">
                                    <CameraIcon />
                                    {tip}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Upgrade Ideas */}
                            <div>
                              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/70 mb-2">Luxury Upgrade</p>
                              <ul className="space-y-1">
                                {idea.upgradeIdeas.map((upgrade, idx) => (
                                  <li key={idx} className="flex items-start gap-2 text-[12px] leading-[1.6] text-[#4a4a4a]">
                                    <span className="mt-1 shrink-0 text-[12px]">✦</span>
                                    {upgrade}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>

                    {ideas.length > 10 && (
                      <p className="mt-4 text-[13px] text-[#4a4a4a]/60 italic">
                        +{ideas.length - 10} more {category.toLowerCase()} ideas available in our{" "}
                        <Link href="/proposal-ideas" className="text-[#B76E79] underline hover:no-underline">full proposal library</Link>.
                      </p>
                    )}
                  </div>
                );
              })}
            </section>

            {/* ===== DECORATION GUIDE ===== */}
            <section id="decoration-guide" className="mt-24" aria-labelledby="decoration-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Decoration Guide
              </p>
              <h2 id="decoration-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Proposal Decoration Guide for Girlfriend
              </h2>
              <div className="mt-6 space-y-6 text-[17px] leading-[1.95] text-[#4a4a4a]">
                <p>
                  Decorating for a proposal doesn't need to be complicated or expensive. With a few thoughtful elements, you can transform any space into a romantic setting. The key is to enhance the atmosphere without overwhelming it — the decorations should support the moment, not dominate it.
                </p>
              </div>

              <div className="mt-10 space-y-8">
                {[
                  {
                    title: "Lighting Sets the Mood",
                    items: [
                      "Fairy lights are the most versatile proposal decoration — they add warmth, magic and instant romance to any room",
                      "Candles create soft, flickering light that flatters faces and creates an intimate atmosphere",
                      "Dim overhead lights and rely on ambient lighting for a cosy, cinematic feel",
                      "String lights along walls, ceilings, headboards or balcony railings for a starry-night effect",
                    ],
                  },
                  {
                    title: "Flowers and Petals",
                    items: [
                      "Rose petals create a classic romantic pathway or bed decoration",
                      "A bouquet or vase of fresh flowers adds elegance — choose her favourite blooms",
                      "Floral arches or wall installations create a stunning focal point",
                      "Single stems placed in small bottles along a path create an elegant, minimalist look",
                    ],
                  },
                  {
                    title: "Personal Touches That Matter",
                    items: [
                      "Photos from your relationship tell your story and make the space feel uniquely yours",
                      "Handwritten notes scattered around add intimacy and thoughtfulness",
                      "Mementos from your journey — ticket stubs, souvenirs, gifts — create nostalgia",
                      "A playlist of your songs playing softly adds an audio layer to the experience",
                    ],
                  },
                  {
                    title: "Balloons and Banners",
                    items: [
                      "Helium balloons add a playful, celebratory feel — use in clusters or as a ceiling canopy",
                      "A 'Will you marry me?' banner creates an obvious focal point",
                      "Balloon arches framing doorways create a dramatic entrance to the proposal space",
                      "Heart-shaped balloons add instant romance",
                    ],
                  },
                  {
                    title: "Tablescapes for Dinner Proposals",
                    items: [
                      "Use a tablecloth, charger plates, glassware and napkins for an elevated look",
                      "A centrepiece of flowers and candles anchors the table visually",
                      "Personalised menu cards or place settings add thoughtful detail",
                      "Have champagne flutes or wine glasses ready for the celebration toast",
                    ],
                  },
                  {
                    title: "Decoration Mistakes to Avoid",
                    items: [
                      "Don't overcrowd the space — choose 2-3 focal elements rather than covering every surface",
                      "Don't use overpowering scented candles or flowers — keep scents subtle",
                      "Always test your lighting setup the night before",
                      "Avoid decorations that block movement or create tripping hazards",
                    ],
                  },
                ].map((section) => (
                  <div key={section.title} className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6 sm:p-8">
                    <h3 className="font-['Playfair_Display'] text-[20px] font-bold text-[#171717] mb-4">{section.title}</h3>
                    <ul className="space-y-3">
                      {section.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-[14px] leading-[1.7] text-[#4a4a4a]">
                          <CheckCircle size={16} className="mt-0.5 shrink-0 text-[#B76E79]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* ===== PLANNING TIMELINE ===== */}
            <section id="planning-timeline" className="mt-24" aria-labelledby="timeline-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Planning Timeline
              </p>
              <h2 id="timeline-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Your Proposal Planning Timeline
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Follow this timeline to plan a stress-free proposal. Adjust based on the complexity of your chosen idea.
              </p>

              <div className="mt-10 space-y-0">
                {[
                  { week: "3-4 Weeks Before", tasks: ["Choose your proposal idea from this guide", "Purchase the ring and confirm her ring size", "Order any custom items (puzzle, cookies, sign)", "Enlist a friend for photography or setup help"] },
                  { week: "1-2 Weeks Before", tasks: ["Buy decorations (fairy lights, candles, flowers)", "Test your lighting setup in the proposal room", "Write and practice your proposal speech", "Confirm her schedule for the proposal day", "Set up a backup plan for unexpected events"] },
                  { week: "1 Day Before", tasks: ["Clean and prepare the room thoroughly", "Charge all electronic devices (camera, speakers, lights)", "Check the weather if using outdoor spaces", "Set up decorations that won't wilt or deflate"] },
                  { week: "Proposal Day", tasks: ["Set up remaining decorations while she's away", "Position your hidden camera or photographer", "Place the ring in your pocket or final location", "Take a deep breath and trust your plan", "When the moment feels right — propose!"] },
                ].map((phase) => (
                  <div key={phase.week} className="flex items-start gap-6 border-l-2 border-[#B76E79]/20 pb-8 pl-8 relative">
                    <div className="absolute left-[-9px] top-0 h-4 w-4 rounded-full bg-[#B76E79]" aria-hidden="true" />
                    <div>
                      <h3 className="font-['Playfair_Display'] text-[16px] font-bold text-[#B76E79] mb-2">{phase.week}</h3>
                      <ul className="space-y-1.5">
                        {phase.tasks.map((task, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-[14px] leading-[1.7] text-[#4a4a4a]">
                            <CheckCircle size={14} className="mt-0.5 shrink-0 text-[#B76E79]" aria-hidden="true" />
                            {task}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ===== BUDGET GUIDE ===== */}
            <section id="budget-guide" className="mt-24" aria-labelledby="budget-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Budget Guide
              </p>
              <h2 id="budget-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Proposal Budget Breakdown
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Here's what you can expect to spend at different budget levels, from the ring to the proposal setup.
              </p>

              <div className="mt-10 space-y-4">
                {[
                  { label: "Minimalist", range: "$0 - $50", details: "No decorations, simple knee-drop proposal. Add a handwritten note. Perfect for couples who value authenticity over extravagance." },
                  { label: "Budget Friendly", range: "$50 - $150", details: "Fairy lights, a few candles, rose petals and a small bouquet. Use household items to supplement decorations." },
                  { label: "Mid Range", range: "$150 - $400", details: "Balloons, fresh flowers, a custom banner, new table linens, a small gift and champagne for the celebration toast." },
                  { label: "Premium", range: "$400 - $800", details: "Custom neon sign, professional flower arrangement, hired photographer, personalised decorations and a higher-end dining experience." },
                  { label: "Luxury", range: "$800 - $5,000+", details: "Hotel suite, yacht charter, destination setup, professional videographer, premium catering and complete event coordination." },
                ].map((tier) => (
                  <div key={tier.label} className="border-b border-[#171717]/10 py-5">
                    <div className="flex items-center justify-between">
                      <span className="text-[14px] font-medium text-[#4a4a4a]">{tier.label}</span>
                      <span className="font-['Playfair_Display'] text-[18px] font-bold text-[#171717]">{tier.range}</span>
                    </div>
                    <p className="mt-1 text-[13px] leading-[1.6] text-[#4a4a4a]/70">{tier.details}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-[#B76E79]/20 bg-[#FFF9F5] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/60">✓ Average Cost</p>
                  <p className="mt-1 text-[16px] font-bold text-[#171717]">$100 - $400</p>
                </div>
                <div className="rounded-lg border border-[#B76E79]/20 bg-[#FFF9F5] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/60">💰 Save Money Tip</p>
                  <p className="mt-1 text-[13px] leading-[1.5] text-[#4a4a4a]">Borrow decorations from friends, buy flowers a day early and use items you already own at home.</p>
                </div>
                <div className="rounded-lg border border-[#B76E79]/20 bg-[#FFF9F5] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/60">✦ Where to Splurge</p>
                  <p className="mt-1 text-[13px] leading-[1.5] text-[#4a4a4a]">Invest in a hidden photographer. The photos will last forever, while decorations are temporary.</p>
                </div>
              </div>
            </section>

            {/* ===== RING BUYING GUIDE ===== */}
            <section id="ring-guide" className="mt-24" aria-labelledby="ring-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Ring Buying Guide
              </p>
              <h2 id="ring-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                How to Choose the Perfect Engagement Ring
              </h2>
              <div className="mt-6 space-y-6 text-[17px] leading-[1.95] text-[#4a4a4a]">
                <p>
                  Choosing an engagement ring is one of the most important decisions you'll make. This guide will help you navigate the process with confidence.
                </p>
              </div>

              <div className="mt-10 space-y-8">
                {[
                  {
                    title: "Know Her Style",
                    items: [
                      "Pay attention to the jewellery she already wears — gold or silver? Minimal or statement?",
                      "Ask her closest friends or family for style advice without raising suspicion",
                      "Check her Pinterest boards or saved Instagram posts for ring inspiration",
                      "Notice if she prefers classic, vintage, modern or unique designs",
                    ],
                  },
                  {
                    title: "Ring Basics Everyone Should Know",
                    items: [
                      "The four Cs: Cut (most important for sparkle), Colour, Clarity and Carat weight",
                      "Round brilliant cut is the most popular and sparkles the most",
                      "Solitaire settings are timeless, while halo settings add extra brilliance",
                      "Platinum and 18K gold are the most durable precious metals for engagement rings",
                    ],
                  },
                  {
                    title: "Finding Her Ring Size",
                    items: [
                      "Borrow a ring she wears on her left ring finger and have it measured by a jeweller",
                      "Trace the inside of one of her rings on paper (but be careful with accuracy)",
                      "Ask a friend who shares her ring size to help you compare",
                      "Most jewellers offer free resizing, so don't stress about getting it perfect",
                    ],
                  },
                  {
                    title: "Budgeting for the Ring",
                    items: [
                      "The 'two months' salary' rule is outdated — spend what you're comfortable with",
                      "A beautiful ring can be found at every price point from $500 to $10,000+",
                      "Consider lab-grown diamonds for a larger stone at a lower cost",
                      "Alternative gemstones (sapphire, morganite, emerald) are increasingly popular",
                    ],
                  },
                  {
                    title: "Where to Buy",
                    items: [
                      "Local jewellers offer personalised service and ring adjustments",
                      "Online retailers (Blue Nile, James Allen) offer competitive pricing and wide selection",
                      "Estate sales and vintage shops can yield unique, high-quality rings",
                      "Always check return policies, warranty and resizing options before purchasing",
                    ],
                  },
                ].map((section) => (
                  <div key={section.title} className="rounded-xl border border-[#B76E79]/10 bg-[#FFF9F5] p-6 sm:p-8">
                    <h3 className="font-['Playfair_Display'] text-[20px] font-bold text-[#171717] mb-4">{section.title}</h3>
                    <ul className="space-y-3">
                      {section.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-[14px] leading-[1.7] text-[#4a4a4a]">
                          <CheckCircle size={16} className="mt-0.5 shrink-0 text-[#B76E79]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* ===== SPEECH EXAMPLES ===== */}
            <section id="speech-examples" className="mt-24" aria-labelledby="speech-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Proposal Speech Examples
              </p>
              <h2 id="speech-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Proposal Speech Ideas for Girlfriend
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                The right words can make your proposal unforgettable. Here are four speech styles you can adapt. For more inspiration, explore our{" "}
                <Link href="/quotes/love-proposal-quotes" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">Proposal Quotes collection</Link> and{" "}
                <Link href="/love-letters/proposal-love-letters" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">Proposal Love Letters</Link>.
              </p>

              <div className="mt-10 space-y-4">
                {[
                  {
                    id: "short",
                    label: "Short & Sweet",
                    text: `"I've been waiting for the right moment to say this, and I've realised the right moment is simply whenever I'm with you. You make my life better just by being in it. I don't need a grand gesture to know that you're the one I want to spend forever with. So, [Name], from the bottom of my heart — will you marry me?"`,
                  },
                  {
                    id: "romantic",
                    label: "Romantic",
                    text: `"Do you remember the day we met? I didn't know it then, but that was the day my whole life changed. Every moment since — every laugh, every conversation, every quiet evening — has only confirmed what I already knew in my heart: you are my home. You're the first person I want to talk to in the morning and the last person I want to see at night. I want to build a life with you, grow old with you, and love you for the rest of my days. [Name], will you marry me?"`,
                  },
                  {
                    id: "emotional",
                    label: "Emotional",
                    text: `"I've practiced this speech more times than I can count, but now that you're here, none of those words seem good enough. So I'll just say what's true: you changed my life. Before you, I didn't know what it meant to be truly seen and loved. You've been my safe place through everything — the hard days, the celebrations, the ordinary Tuesday nights that became my favourite memories. I want to spend the rest of my life making sure you feel as loved as you've made me feel. [Name], will you make me the happiest person in the world and marry me?"`,
                  },
                  {
                    id: "playful",
                    label: "Playful",
                    text: `"So here's the thing — I spent a lot of time planning this, which means I clearly had too much free time while you were out. But honestly, I couldn't think of a better way to spend my time than figuring out how to ask the best question I'll ever ask. You're my favourite person to do nothing with, my favourite cooking partner, my favourite voice at the end of a long day. I love our life together, and I want to officially make it forever. So what do you say — want to keep doing this marriage thing with me?"`,
                  },
                ].map((speech) => (
                  <details key={speech.id} className="group border-b border-[#171717]/10 pb-4">
                    <summary className="flex cursor-pointer items-center justify-between py-3 text-[14px] font-semibold uppercase tracking-[0.2em] text-[#B76E79] marker:hidden">
                      {speech.label}
                      <span className="text-[20px] text-[#B76E79]/40 transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                    </summary>
                    <div className="mt-4 text-[15px] leading-[1.9] text-[#4a4a4a] italic">
                      "{speech.text}"
                    </div>
                  </details>
                ))}
              </div>

              <div className="mt-8 rounded-xl border border-[#B76E79]/20 bg-[#FFF9F5] p-6">
                <p className="text-[14px] leading-[1.8] text-[#4a4a4a]">
                  <strong>Need the perfect words?</strong> Explore our{" "}
                  <Link href="/quotes/love-proposal-quotes" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">proposal quotes</Link> and{" "}
                  <Link href="/love-letters/proposal-love-letters" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">proposal letters</Link> for more inspiration, or use our{" "}
                  <Link href="/love-letter-generator" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">love letter generator</Link> to craft something unique.
                </p>
              </div>
            </section>

            {/* ===== CHECKLIST ===== */}
            <section id="checklist" className="mt-24" aria-labelledby="checklist-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Proposal Checklist
              </p>
              <h2 id="checklist-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Complete Proposal Checklist
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Use this checklist to make sure nothing is missed. Print it out or save it to your phone as you plan.
              </p>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {[
                  "Choose your proposal idea from this guide",
                  "Purchase or confirm the ring is ready",
                  "Know her ring size",
                  "Choose the location for the proposal",
                  "Select a date and time",
                  "Confirm her schedule for the day",
                  "Buy decorations (fairy lights, candles, flowers, balloons)",
                  "Test lighting setup the night before",
                  "Write and practice your proposal speech",
                  "Arrange for a hidden photographer or camera setup",
                  "Prepare a celebration drink or meal",
                  "Set up decorations while she's away",
                  "Hide the ring securely until the moment",
                  "Create a playlist of your songs",
                  "Have a backup plan for weather (if outdoors)",
                  "Tell close friends or family if desired",
                  "Plan what you'll do after she says yes",
                  "Take a deep breath and enjoy the moment",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-[14px] leading-[1.6] text-[#4a4a4a]">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded border border-[#B76E79]/30 mt-0.5">
                      <CheckCircle size={12} className="text-[#B76E79]/40" aria-hidden="true" />
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </section>

            {/* ===== MISTAKES ===== */}
            <section id="mistakes" className="mt-24" aria-labelledby="mistakes-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Mistakes to Avoid
              </p>
              <h2 id="mistakes-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Common Proposal Mistakes — and How to Avoid Them
              </h2>

              <div className="mt-10 space-y-6">
                {[
                  {
                    mistake: "Not Knowing Her Ring Size",
                    fix: "Borrow a ring she wears on her left ring finger, trace it on paper, or ask a friend. Most jewellers resize for free within a certain period.",
                  },
                  {
                    mistake: "Overdecorating the Space",
                    fix: "Choose 2-3 focal elements rather than covering every surface. A cluttered room feels chaotic, not romantic. Let the space breathe.",
                  },
                  {
                    mistake: "Forgetting to Test Lighting",
                    fix: "Check your lighting setup the night before at the same time of day you'll propose. Fairy lights may look different than expected in your actual room lighting.",
                  },
                  {
                    mistake: "Not Hiding the Ring Securely",
                    fix: "Keep the ring in a zipped pocket until the moment. Never store it in a visible location. Use a locked drawer or friend's keeping if needed.",
                  },
                  {
                    mistake: "Choosing the Wrong Time",
                    fix: "Pick a time when she's relaxed and well-rested. Avoid proposing when she's tired, hungry, stressed or in a hurry.",
                  },
                  {
                    mistake: "Making the Speech Too Long",
                    fix: "Keep your speech between 1-3 minutes. Focus on what's in your heart rather than trying to cover every memory.",
                  },
                  {
                    mistake: "Not Having a Backup Plan",
                    fix: "If you're proposing outdoors, have an indoor backup ready. If candles won't light, have fairy lights ready. Always have a plan B.",
                  },
                  {
                    mistake: "Skipping Photography",
                    fix: "You'll want to remember this moment forever. Even a phone on a tripod is better than no photos. Hire a photographer if budget allows.",
                  },
                  {
                    mistake: "Proposing When She's Distracted",
                    fix: "Make sure her full attention is on you. Turn off the TV, put phones away and create a moment of connection before you begin.",
                  },
                  {
                    mistake: "Forgetting the Celebration",
                    fix: "Plan something to do after she says yes — champagne, dinner, a call to family. The moment after the proposal is just as important.",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="rounded-xl border border-[#B76E79]/10 p-6">
                    <div className="flex items-start gap-4">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#B76E79]/10 text-[12px] font-bold text-[#B76E79]">
                        {idx + 1}
                      </span>
                      <div>
                        <h3 className="text-[16px] font-bold text-[#171717] mb-1">Mistake: {item.mistake}</h3>
                        <p className="text-[14px] leading-[1.7] text-[#4a4a4a]">
                          <strong>Fix:</strong> {item.fix}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ===== DOS & DON'TS ===== */}
            <section id="dos-donts" className="mt-24" aria-labelledby="dosdonts-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Proposal Dos & Don'ts
              </p>
              <h2 id="dosdonts-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Proposal Dos and Don'ts for a Perfect Moment
              </h2>

              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                <div className="rounded-xl border border-green-200 bg-green-50/50 p-6">
                  <h3 className="text-[16px] font-bold text-green-800 mb-4 flex items-center gap-2">
                    <CheckCircle size={18} aria-hidden="true" /> Do
                  </h3>
                  <ul className="space-y-3">
                    {[
                      "Do plan ahead and practice your speech",
                      "Do choose a setting that reflects her personality",
                      "Do ask her parents for their blessing if that matters to her",
                      "Do have a photographer or camera set up",
                      "Do prepare a celebration for after the proposal",
                      "Do dress appropriately for the occasion",
                      "Do keep the ring secure until the moment",
                      "Do speak from the heart — she wants your genuine words",
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-[14px] leading-[1.6] text-green-800">
                        <CheckCircle size={14} className="mt-0.5 shrink-0 text-green-600" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-red-200 bg-red-50/50 p-6">
                  <h3 className="text-[16px] font-bold text-red-800 mb-4 flex items-center gap-2">
                    <span className="text-[18px]" aria-hidden="true">&#10005;</span> Don't
                  </h3>
                  <ul className="space-y-3">
                    {[
                      "Don't propose without knowing she'll say yes",
                      "Don't make the speech longer than 3 minutes",
                      "Don't propose when she's tired, stressed or unwell",
                      "Don't forget to check the ring fits before the proposal",
                      "Don't overdecorate — let the moment breathe",
                      "Don't propose in a cliché way unless she loves that",
                      "Don't forget to test your lighting and camera beforehand",
                      "Don't rush through the moment — savour every second",
                    ].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-[14px] leading-[1.6] text-red-800">
                        <span className="mt-0.5 shrink-0 text-[14px] text-red-500" aria-hidden="true">&#10005;</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* ===== FAQ ===== */}
            <section id="faq" className="mt-24" aria-labelledby="faq-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Frequently Asked Questions
              </p>
              <h2 id="faq-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Everything You Need to Know About Proposing to Your Girlfriend
              </h2>

              <div className="mt-10 space-y-4">
                {faqItems.map((faq) => (
                  <details key={faq.question} className="group border-b border-[#171717]/10 pb-4">
                    <summary className="flex cursor-pointer items-center justify-between py-3 text-[16px] font-medium text-[#171717] marker:hidden">
                      {faq.question}
                      <span className="text-[20px] text-[#B76E79]/40 transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                    </summary>
                    <div className="mt-2 text-[15px] leading-[1.9] text-[#4a4a4a]">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* ===== RELATED GUIDES ===== */}
            <section id="related" className="mt-24" aria-labelledby="related-heading">
              <div className="border-t border-[#171717]/10 pt-16">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Related Guides
                </p>
                <h2 id="related-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  More Proposal Inspiration
                </h2>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {[
                  { href: "/proposal-ideas", label: "All Proposal Ideas" },
                  { href: "/proposal-ideas/marriage-proposal-ideas-at-home", label: "Marriage Proposal Ideas at Home" },
                  { href: "/proposal-ideas/romantic-proposals", label: "Romantic Proposals" },
                  { href: "/proposal-ideas/beach-proposals", label: "Beach Proposals" },
                  { href: "/proposal-ideas/surprise-proposals", label: "Surprise Proposals" },
                  { href: "/proposal-ideas/adventure-proposals", label: "Adventure Proposals" },
                  { href: "/date-ideas/at-home-date-ideas", label: "At Home Date Ideas" },
                  { href: "/gifts/proposal-gifts", label: "Proposal Gifts" },
                  { href: "/love-letters/proposal-love-letters", label: "Proposal Love Letters" },
                  { href: "/messages/proposal-messages", label: "Proposal Messages" },
                  { href: "/quotes/love-proposal-quotes", label: "Proposal Quotes" },
                  { href: "/love-tools/relationship-compatibility-test", label: "Relationship Compatibility Test" },
                  { href: "/love-games/love-calculator", label: "Love Calculator" },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                  >
                    <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">
                      {link.label}
                    </span>
                    <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>

            {/* ===== TRUST SECTION ===== */}
            <section className="mt-24" aria-labelledby="trust-heading">
              <div className="border-t border-[#171717]/10 pt-16">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Why Trust LoveVerse
                </p>
                <h2 id="trust-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Our Commitment to Quality
                </h2>
              </div>
              <div className="mt-10 grid gap-6 sm:grid-cols-3">
                <div className="rounded-xl border border-[#171717]/10 p-6">
                  <Shield size={24} className="text-[#B76E79]" aria-hidden="true" />
                  <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Editorially Reviewed Content</h3>
                  <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                    Every proposal guide is researched and reviewed by relationship experts and wedding planners to ensure accuracy and actionable advice.
                  </p>
                </div>
                <div className="rounded-xl border border-[#171717]/10 p-6">
                  <Star size={24} className="text-[#B76E79]" aria-hidden="true" />
                  <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">200+ Curated Ideas</h3>
                  <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                    Our library of 200+ proposal ideas spans every style, budget and setting, each vetted for quality and romantic impact.
                  </p>
                </div>
                <div className="rounded-xl border border-[#171717]/10 p-6">
                  <Heart size={24} className="text-[#B76E79]" aria-hidden="true" />
                  <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Real Couple Stories</h3>
                  <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                    We feature real love stories and testimonials from couples who used our guides, so you can plan with confidence and inspiration.
                  </p>
                </div>
              </div>
              <div className="mt-8 rounded-xl border border-[#171717]/10 bg-[#FFF9F5] p-6">
                <p className="text-[13px] leading-[1.8] text-[#4a4a4a]">
                  <strong>Our editorial process:</strong> Every proposal guide on LoveVerse is researched, written and fact-checked by our editorial team. We consult wedding planners, relationship experts and real couples to ensure our advice is accurate, actionable and up to date. Our content is reviewed regularly and updated as trends, prices and best practices evolve. We do not accept payment for positive coverage — every recommendation is based on genuine research and expertise.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-2 text-[12px] text-[#4a4a4a]/50">
                <Shield size={12} aria-hidden="true" />
                <span>Last reviewed by <Link href="/authors/loveverse-editorial-team" className="text-[#B76E79] hover:underline">LoveVerse Editorial Team</Link> — July 23, 2026</span>
              </div>
            </section>

            {/* ===== INTERNAL LINKS ===== */}
            <section className="mt-24" aria-labelledby="internal-links-heading">
              <div className="border-t border-[#171717]/10 pt-16">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Explore LoveVerse
                </p>
                <h2 id="internal-links-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Plan Your Perfect Love Story
                </h2>
                <p className="mt-4 text-[16px] leading-[1.8] text-[#4a4a4a] max-w-[600px]">
                  Discover more inspiration across our proposal and gift ecosystem to plan the perfect romantic experience.
                </p>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {internalLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="group flex items-center justify-between border border-[#171717]/10 rounded-lg px-6 py-5 transition-all duration-300 hover:border-[#B76E79]/30 hover:bg-[#B76E79]/5"
                  >
                    <span className="text-[14px] font-medium text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">
                      {link.label}
                    </span>
                    <ArrowRight size={14} className="text-[#B76E79]/40 transition-all duration-300 group-hover:text-[#B76E79] group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </section>

          </div>
        </div>

        {/* ===== FINAL CTA ===== */}
        <section className="mt-40 relative overflow-hidden bg-[#171717] -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8" aria-labelledby="footer-cta-heading">
          <div className="absolute inset-0 bg-gradient-to-br from-[#B76E79]/10 via-transparent to-[#5D2333]/20" />
          <div className="absolute top-[-200px] right-[-200px] w-[500px] h-[500px] rounded-full bg-[#B76E79]/5 blur-[120px]" />
          <div className="absolute bottom-[-200px] left-[-200px] w-[500px] h-[500px] rounded-full bg-[#5D2333]/10 blur-[120px]" />

          <div className="relative z-10 py-24 sm:py-32 lg:py-40 text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
              Create Your Story
            </p>
            <h2 id="footer-cta-heading" className="font-['Playfair_Display'] mt-8 text-[36px] sm:text-[52px] lg:text-[72px] font-bold leading-[0.95] tracking-[-0.03em] text-white">
              Ready to Plan
              <span className="block italic text-[#B76E79]">Your Perfect Proposal?</span>
            </h2>
            <p className="font-['Poppins'] mt-6 text-[16px] leading-[1.8] text-white/50 max-w-[520px] mx-auto">
              Explore 200+ curated proposal ideas, read real love stories and find the perfect gifts to make your engagement unforgettable.
            </p>
            <div className="mt-12 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/proposal-ideas"
                className="inline-flex items-center gap-3 border-b-2 border-[#B76E79] pb-2 text-[13px] font-semibold uppercase tracking-[0.25em] text-white transition-colors duration-300 hover:text-[#B76E79]"
              >
                Explore All Ideas
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link
                href="/love-stories"
                className="inline-flex items-center gap-3 border-b-2 border-white/20 pb-2 text-[13px] font-semibold uppercase tracking-[0.25em] text-white/50 transition-colors duration-300 hover:text-[#B76E79] hover:border-[#B76E79]"
              >
                Read Love Stories
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <Link
                href="/gifts/proposal-gifts"
                className="inline-flex items-center gap-3 border-b-2 border-white/20 pb-2 text-[13px] font-semibold uppercase tracking-[0.25em] text-white/50 transition-colors duration-300 hover:text-[#B76E79] hover:border-[#B76E79]"
              >
                Proposal Gifts
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

      </div>
    </section>
  );
}

// ── Camera Icon Helper Component ────────────────────────────────────────────

function CameraIcon() {
  return (
    <span className="mt-1 shrink-0 text-[12px]" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#B76E79]">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
        <circle cx="12" cy="13" r="4" />
      </svg>
    </span>
  );
}