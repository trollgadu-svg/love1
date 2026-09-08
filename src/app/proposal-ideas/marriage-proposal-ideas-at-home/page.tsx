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
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

// ── Metadata ────────────────────────────────────────────────────────────────

const SLUG = "marriage-proposal-ideas-at-home";
const CANONICAL_URL = `https://www.myloveverse.com/proposal-ideas/${SLUG}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: "Marriage Proposal Ideas at Home: 50+ Ways to Pop the Question",
  description:
    "Discover 50+ creative marriage proposal ideas at home. From romantic bedroom setups to surprise living room proposals — find the perfect way to say 'Will you marry me?'",
  keywords: [
    "marriage proposal ideas at home",
    "proposal ideas at home",
    "romantic proposal at home",
    "proposal decoration ideas",
    "surprise proposal at home",
    "simple proposal ideas at home",
    "DIY proposal ideas",
    "proposal setup at home",
    "proposal for girlfriend at home",
    "proposal for boyfriend at home",
    "home proposal decoration",
    "indoor proposal ideas",
    "budget proposal ideas",
    "living room proposal",
    "bedroom proposal",
    "terrace proposal",
    "balcony proposal",
    "candlelight proposal",
    "proposal with balloons",
    "proposal with fairy lights",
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
    title: "Marriage Proposal Ideas at Home: 50+ Ways to Pop the Question",
    description:
      "Discover 50+ creative marriage proposal ideas at home. From romantic bedroom setups to surprise living room proposals — find the perfect way to say yes.",
    url: CANONICAL_URL,
    siteName: "LoveVerse",
    locale: "en_US",
    type: "article",
    publishedTime: "2026-01-15",
    modifiedTime: "2026-07-23",
    images: [
      {
        url: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984904/resized_point3d-commercial-imaging-ltd-oxeCZrodz78-unsplash_h1oobz.webp",
        width: 1200,
        height: 630,
        alt: "Marriage proposal ideas at home with romantic decor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Marriage Proposal Ideas at Home: 50+ Ways to Pop the Question",
    description:
      "Discover 50+ creative marriage proposal ideas at home. From romantic bedroom setups to surprise living room proposals.",
    images: [
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984904/resized_point3d-commercial-imaging-ltd-oxeCZrodz78-unsplash_h1oobz.webp",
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
  {
    title: "Candlelit Living Room Setup",
    slug: "candlelit-living-room-proposal",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780932093/lon-christensen-GVGBs3oN6pg-unsplash_tajr7i.jpg",
      category: "Living Room",
    description:
      "Transform your living room into an intimate candlelit sanctuary with dozens of candles, soft throws and a cosy ambience that sets the stage for a heartfelt proposal.",
    budget: "$100 - $300",
    difficulty: "Easy",
    timeNeeded: "2-3 hours",
    decoration: "50+ candles, rose petals, fairy lights, soft blankets",
    bestFor: "Couples who love cosy, intimate evenings at home",
    pros: [
      "Extremely affordable and easy to set up",
      "Creates an incredibly romantic and warm atmosphere",
      "Works beautifully for evening proposals",
      "Minimal planning required",
    ],
    cons: [
      "Requires managing open flames safely",
      "Best suited for evening or after dark",
      "Photography needs extra care with low light",
    ],
    photographyTips: [
      "Use a wide aperture lens (f/1.8 or lower) to capture candlelight glow",
      "Place candles in the foreground for soft bokeh effects",
      "Shoot in manual mode with a low ISO (400-800) for warm tones",
    ],
    upgradeIdeas: [
      "Add a moving slideshow of your photos on the TV",
      "Create a personalised playlist playing softly in the background",
      "Scatter handwritten notes along the candle pathway",
    ],
  },
  {
    title: "Balcony Fairy Light Wonderland",
    slug: "fairy-light-balcony-proposal",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804684/resized_vita-vilcina-KtOid0FLjqU-unsplash_jw00vj.webp",
    category: "Balcony",
    description:
      "Drape your balcony in hundreds of warm fairy lights, add a small table with flowers and champagne, and propose under the stars right outside your home.",
    budget: "$80 - $200",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "100+ fairy lights, potted plants, small table setup, flowers",
    bestFor: "Couples with a balcony who want a private outdoor moment",
    pros: [
      "Uses outdoor space you already have",
      "Feels magical without being expensive",
      "Perfect for warm evenings",
      "Provides natural privacy at home",
    ],
    cons: [
      "Weather-dependent — rain or strong wind can disrupt the setup",
      "Small balconies may feel cramped",
      "Neighbour visibility may be a concern",
    ],
    photographyTips: [
      "Shoot during golden hour or twilight for the best light balance",
      "Use the fairy lights as a foreground frame",
      "Capture silhouette shots against the glowing lights",
    ],
    upgradeIdeas: [
      "Add a small Bluetooth speaker for romantic music",
      "Hang personalised photo cards among the lights",
      "Include a small cheeseboard or dessert table",
    ],
  },
  {
    title: "Bedroom Rose Petal Surprise",
    slug: "bedroom-rose-petal-proposal",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984913/resized_valeriia-bugaiova-_pPHgeHz1uk-unsplash_ujbo55.webp",
    category: "Bedroom",
    description:
      "Create a romantic bedroom surprise with rose petals leading to the bed, balloon decorations and a personalised message that ends with the ring.",
    budget: "$150 - $400",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Rose petals, heart-shaped balloons, banner, fairy lights",
    bestFor: "Couples who want a private, deeply personal proposal",
    pros: [
      "The most private and intimate setting possible",
      "Quick and easy to set up",
      "Highly personal — you can add inside jokes and memories",
      "Perfect for introverted partners",
    ],
    cons: [
      "Less dramatic than outdoor or public proposals",
      "Cleaning up rose petals afterwards takes time",
      "May feel less 'special' if you always spend time in the bedroom",
    ],
    photographyTips: [
      "Use natural window light for soft, flattering photos",
      "Photograph the rose petal trail before the reveal",
      "Capture the ring placed on a pillow or in a velvet box",
    ],
    upgradeIdeas: [
      'Write "Marry Me?" in rose petals on the bed',
      "Add a small gift box with a love letter beside the ring",
      "Create a photo timeline on the wall from your relationship",
    ],
  },
  {
    title: "Breakfast in Bed Proposal",
    slug: "breakfast-in-bed-proposal",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1780932093/lon-christensen-GVGBs3oN6pg-unsplash_tajr7i.jpg",
    category: "Bedroom",
    description:
      "Serve a beautifully arranged breakfast in bed with fresh flowers, their favourite morning treats and the ring box hidden beneath a napkin or beside the coffee cup.",
    budget: "$50 - $150",
    difficulty: "Very Easy",
    timeNeeded: "45 minutes - 1.5 hours",
    decoration: "Breakfast tray, fresh flowers, candles, small banner",
    bestFor: "Morning people and couples who love slow, cosy starts",
    pros: [
      "Extremely low cost and simple",
      "Feels natural and effortless",
      "Perfect for partners who appreciate thoughtful gestures",
      "Requires almost no planning",
    ],
    cons: [
      "Not ideal if your partner isn't a morning person",
      "Limited photo opportunities compared to evening setups",
      "Food needs to be prepared at the right time so it stays fresh",
    ],
    photographyTips: [
      "Use soft morning light from the window",
      "Capture the tray spread from above (flat lay style)",
      "Get a candid shot of their reaction as they notice the ring box",
    ],
    upgradeIdeas: [
      "Include a personalised menu card",
      "Add a small bouquet of their favourite flowers in a vase",
      "Serve champagne or mimosas to make it feel extra special",
    ],
  },
  {
    title: "Living Room Scavenger Hunt",
    slug: "living-room-scavenger-hunt",
    category: "Living Room",
    description:
      "Hide clues around your home that lead your partner through memories of your relationship, ending with the ring in a final treasure box.",
    budget: "$30 - $100",
    difficulty: "Moderate",
    timeNeeded: "3-4 hours planning, 30-60 minutes execution",
    decoration: "Envelopes, clue cards, small mementos, photos",
    bestFor: "Couples who love games, puzzles and storytelling",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804684/resized_vita-vilcina-KtOid0FLjqU-unsplash_jw00vj.webp",
    pros: [
      "Incredibly personal and interactive",
      "Builds anticipation and emotion gradually",
      "Celebrates your entire relationship journey",
      "Works for any budget",
    ],
    cons: [
      "Requires significant planning and creativity",
      "May not suit partners who dislike surprises or puzzles",
      "Clues can be lost or misunderstood under pressure",
    ],
    photographyTips: [
      "Station a friend or tripod camera at the final location",
      "Capture each clue being discovered",
      "Film the reveal of the final location for a keepsake video",
    ],
    upgradeIdeas: [
      "Include a small gift or memory item with each clue",
      "End with a hidden photographer capturing the moment",
      "Create a custom map or illustrated clue booklet",
    ],
  },
  {
    title: "Movie Night Surprise",
    slug: "movie-night-proposal",
    category: "Living Room",
    description:
      "Set up a personalised movie night with a custom video montage of your relationship that ends with the question 'Will you marry me?' on screen.",
    budget: "$50 - $200",
    difficulty: "Moderate",
    timeNeeded: "2-3 days planning, 2 hours setup",
    decoration: "Blankets, pillows, cinema-style snacks, string lights",
    bestFor: "Couples who bonded over movies and TV shows",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781718355/image-8_qwmldl.webp",
    pros: [
      "Deeply personal with a surprise video element",
      "Cosy and comfortable setting reduces nerves",
      "Creative way to tell your love story",
      "Easy to capture on camera",
    ],
    cons: [
      "Requires video editing skills or time to create the montage",
      "Technical difficulties can ruin the surprise",
      "Needs a screen and sound system set up in advance",
    ],
    photographyTips: [
      "Set up a camera facing the couple to capture their reaction",
      "Use warm lighting to match the cosy cinema feel",
      "Capture the moment they look from the screen to the ring",
    ],
    upgradeIdeas: [
      'Create VIP "premier night" tickets for them',
      "Serve gourmet popcorn and their favourite drinks",
      "Add a red carpet runner leading to the living room",
    ],
  },
  {
    title: "Rooftop Terrace Dinner",
    slug: "rooftop-terrace-dinner-proposal",
    category: "Terrace",
    description:
      "Transform your rooftop or terrace into a private restaurant with fairy lights, a small dining table and a homemade dinner followed by the proposal.",
    budget: "$200 - $500",
    difficulty: "Moderate",
    timeNeeded: "3-4 hours",
    decoration: "Dining table, chair cushions, string lights, lanterns, flowers",
    bestFor: "Couples who love dining under the open sky",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984922/resized_filipp-romanovski-azvXVTG3ccQ-unsplash_r16ljx.webp",
    pros: [
      "Feels like a luxury restaurant without the cost",
      "Private and intimate with a view of the sky",
      "Perfect for warm, clear evenings",
      "Can be as simple or elaborate as you like",
    ],
    cons: [
      "Weather-dependent — needs a backup plan",
      "Requires more setup effort than indoor options",
      "Mosquitoes or insects can be an issue in some seasons",
    ],
    photographyTips: [
      "Shoot during the blue hour (just after sunset) for stunning skies",
      "Use candlelight and string lights as natural lighting",
      "Capture the table spread before the proposal for context",
    ],
    upgradeIdeas: [
      "Hire a private chef for a night",
      "Create a personalised menu with your love story inside",
      "End the evening with sparklers or sky lanterns",
    ],
  },
  {
    title: "Garden Picnic Proposal",
    slug: "garden-picnic-proposal",
    category: "Garden",
    description:
      "Set up a beautiful picnic in your backyard or garden with a blanket, cushions, fresh flowers and a hamper filled with their favourite treats.",
    budget: "$80 - $250",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Picnic blanket, cushions, flowers, lanterns, picnic basket",
    bestFor: "Couples who love nature and outdoor dining",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781807489/resized_jan-jirasek-7HxZ440_TaM-unsplash_ymaeci.webp",
    pros: [
      "Uses outdoor space at home without needing a venue",
      "Budget-friendly and highly customisable",
      "Creates a relaxed, unhurried atmosphere",
      "Works for daytime or early evening",
    ],
    cons: [
      "Grass or damp ground can be uncomfortable",
      "Weather dependent — needs a backup plan",
      "Food needs to be prepared and kept fresh",
    ],
    photographyTips: [
      "Use natural daylight for bright, fresh photos",
      "Capture the picnic spread from above",
      "Include the surrounding greenery in wide shots",
    ],
    upgradeIdeas: [
      "Add a Bluetooth speaker playing soft acoustic music",
      "Include a personalised picnic blanket with your initials",
      "Serve champagne in elegant glass flutes",
    ],
  },
  {
    title: "Photo Gallery Memory Wall",
    slug: "photo-gallery-memory-wall",
    category: "Living Room",
    description:
      "Create a wall of printed photos from your relationship, arranged as a timeline that leads to a final frame reading 'Will you marry me?'.",
    budget: "$40 - $150",
    difficulty: "Moderate",
    timeNeeded: "3-4 hours planning, 1-2 hours setup",
    decoration: "Printed photos, string lights, fairy lights, frames, washi tape",
    bestFor: "Sentimental couples who cherish memories",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022194/resized_debby-hudson-1tCQcTjLoRQ-unsplash_jriycf.webp",
    pros: [
      "Extremely personal and emotionally powerful",
      "Celebrates your entire journey together",
      "Visually stunning and conversation-starting",
      "Can be kept as permanent wall art afterwards",
    ],
    cons: [
      "Requires printing photos and planning the layout",
      "Needs a blank wall large enough for the display",
      "May give away that something special is planned",
    ],
    photographyTips: [
      "Photograph the full wall before the reveal",
      "Capture your partner walking along the photo timeline",
      "Get close-ups of key photos that hold special meaning",
    ],
    upgradeIdeas: [
      "Add small handwritten captions beneath each photo",
      "Include ticket stubs, souvenirs or mementos alongside photos",
      "Create a matching digital slideshow for the TV",
    ],
  },
  {
    title: "Homemade Candlelit Dinner",
    slug: "homemade-candlelit-dinner",
    category: "Dining Room",
    description:
      "Cook their favourite meal, set the dining table with candles and flowers, and propose before dessert arrives.",
    budget: "$100 - $300",
    difficulty: "Moderate",
    timeNeeded: "3-4 hours",
    decoration: "Dining table setup, candles, flowers, tablecloth, charger plates",
    bestFor: "Foodie couples who share a love of cooking and dining",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781719182/resized_pexels-bertellifotografia-12802221_zvgt2o.webp",
    pros: [
      "Combines a romantic dinner with the proposal",
      "Shows effort and thoughtfulness through cooking",
      "Elegant yet personal",
      "Works for any budget based on the menu you choose",
    ],
    cons: [
      "Cooking under pressure can be stressful",
      "Timing the meal so everything is ready together requires skill",
      "Kitchen smells can linger during the proposal",
    ],
    photographyTips: [
      "Set up a tripod in the corner to capture the dinner scene",
      "Photograph the table setting in detail before serving",
      "Capture the ring reveal as you present dessert",
    ],
    upgradeIdeas: [
      "Create a printed menu card for the evening",
      "Pair each course with a wine or drink selection",
      "Include a personalised dessert with the ring hidden creatively",
    ],
  },
  {
    title: "Hot Chocolate & Stars",
    slug: "hot-chocolate-stars-proposal",
    category: "Balcony",
    description:
      "Set up a warm, cosy stargazing evening on your balcony with blankets, hot chocolate and a telescope. The ring is revealed under the stars.",
    budget: "$50 - $150",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Warm blankets, cushions, hot chocolate station, dim lights",
    bestFor: "Couples who enjoy quiet, cosy nights and stargazing",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804684/resized_vita-vilcina-KtOid0FLjqU-unsplash_jw00vj.webp",
    pros: [
      "Very budget-friendly and easy to set up",
      "Creates a warm, intimate atmosphere despite the cold",
      "Perfect for winter or cooler months",
      "Feels thoughtful and unique",
    ],
    cons: [
      "Only works if you have a balcony or outdoor space",
      "Cold weather may cut the evening short",
      "Limited lighting for photography",
    ],
    photographyTips: [
      "Use fairy lights to provide soft illumination for photos",
      "Capture candid moments of them enjoying the hot chocolate",
      "Photograph the ring warm and close-up to show detail",
    ],
    upgradeIdeas: [
      'Have a "stargazing map" that leads to coordinate directions to your home',
      "Serve gourmet hot chocolate with marshmallows and cream",
      "Add a heated blanket for extra comfort",
    ],
  },
  {
    title: "Spa Night Proposal",
    slug: "spa-night-proposal",
    category: "Bathroom",
    description:
      "Prepare a luxurious spa night at home with bath salts, candles, rose petals and soft music. Propose during the relaxing evening.",
    budget: "$80 - $200",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Candles, bath salts, rose petals, fluffy towels, bath tray",
    bestFor: "Couples who prioritise relaxation and self-care",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984913/resized_valeriia-bugaiova-_pPHgeHz1uk-unsplash_ujbo55.webp",
    pros: [
      "Encourages relaxation before the big moment",
      "Feels luxurious without a luxury price tag",
      "Creates a unique and memorable setting",
      "Works well for partners who love pampering",
    ],
    cons: [
      "Bathroom space may be limited",
      "Water and electronics (camera) need careful handling",
      "Proposal timing during a spa treatment can be tricky",
    ],
    photographyTips: [
      "Use candles as the primary light source for soft, warm images",
      "Capture the spa setup before your partner arrives",
      "Focus on candid reactions rather than posed shots",
    ],
    upgradeIdeas: [
      'Include a personalised "spa menu" for the evening',
      "Add a small gift like a silk robe or luxury skincare product",
      "Serve champagne or sparkling water with fruit",
    ],
  },
  {
    title: "Cook Together Date",
    slug: "cook-together-proposal",
    category: "Kitchen",
    description:
      "Turn a regular cooking date into a proposal by hiding the ring in a dessert, attaching it to a recipe card, or writing the question in chocolate sauce.",
    budget: "$60 - $200",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours",
    decoration: "Aprons, recipe cards, fresh ingredients, candles on counter",
    bestFor: "Couples who love cooking and spending time in the kitchen",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781718355/image-8_qwmldl.webp",
    pros: [
      "Combines an everyday activity with a surprise",
      "Very natural and low-pressure setting",
      "Allows for creative proposal delivery (dessert, recipe card etc.)",
      "Can be documented easily",
    ],
    cons: [
      "Kitchen can get messy during cooking",
      "The ring near food needs careful hygiene planning",
      "Might feel too casual for some partners",
    ],
    photographyTips: [
      "Set up a phone or camera on a tripod shooting the cooking area",
      "Capture the moment they discover the ring or message",
      "Get close-ups of the dessert or recipe card with the ring",
    ],
    upgradeIdeas: [
      "Create a custom recipe card with the proposal written on it",
      "Prepare their favourite cuisine from a special memory (first date etc.)",
      "End the meal with a dessert that says 'Marry Me' in chocolate sauce",
    ],
  },
  {
    title: "Hallway Surprise Tunnel",
    slug: "hallway-surprise-tunnel",
    category: "Entrance",
    description:
      "Decorate your hallway with balloons, streamers and photos. As they walk through, each step reveals a message that builds up to the proposal.",
    budget: "$50 - $150",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Balloons, streamers, photos hung from string, message cards",
    bestFor: "Couples who love surprises and dramatic reveals",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984922/resized_filipp-romanovski-azvXVTG3ccQ-unsplash_r16ljx.webp",
    pros: [
      "Creates a dramatic, memorable entrance",
      "Builds anticipation step by step",
      "Uses a space that's often overlooked",
      "Quick and affordable to set up",
    ],
    cons: [
      "Hallway may be narrow or short",
      "Balloons and decorations can make movement awkward",
      "Partner may spot the setup before entering",
    ],
    photographyTips: [
      "Position a camera at the end of the hallway to capture their approach",
      "Capture the decorated hallway before the reveal",
      "Get reaction shots as they read each message card",
    ],
    upgradeIdeas: [
      "Tie a small gift or memory item to each balloon string",
      "Include audio cues — play a song that builds to the proposal",
      "Use a balloon arch as the final frame for the proposal moment",
    ],
  },
  {
    title: "Wine & Cheese Evening",
    slug: "wine-cheese-proposal",
    category: "Dining Room",
    description:
      "Arrange a sophisticated wine and cheese tasting at home with a personalised label on the wine bottle that reads 'Will you marry me?'",
    budget: "$80 - $250",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Cheese board, wine glasses, charcuterie, flowers, candles",
    bestFor: "Couples who enjoy fine food, wine and elegant evenings",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781719182/resized_pexels-bertellifotografia-12802221_zvgt2o.webp",
    pros: [
      "Sophisticated and elegant without being expensive",
      "Encourages relaxed conversation",
      "Easy to set up with minimal stress",
      "Can be tailored to your partner's favourite foods",
    ],
    cons: [
      "Wine may make the moment feel less sharp if too much is consumed",
      "Requires some knowledge of wine and cheese pairings",
      "Not ideal if your partner doesn't drink alcohol",
    ],
    photographyTips: [
      "Capture the beautifully arranged cheese board in detail",
      "Photograph the moment they notice the personalised wine label",
      "Use candlelight for soft, warm photos",
    ],
    upgradeIdeas: [
      "Create a personalised wine label with your photo and the date",
      "Add a small love note tied to the wine bottle with ribbon",
      "Serve a multi-course cheese tasting with a printed menu",
    ],
  },
  {
    title: "Bookshelf Treasure Hunt",
    slug: "bookshelf-treasure-hunt",
    category: "Living Room",
    description:
      "Hide clues inside favourite books around your bookshelf. The final book has a hollowed-out centre holding the ring box.",
    budget: "$20 - $80",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Selected books, bookmarks with clues, small lights",
    bestFor: "Book-loving couples and avid readers",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022183/resized_eric-park-QbX8A8eHfzw-unsplash_esmjwt.webp",
    pros: [
      "Extremely low cost",
      "Incredibly personal if you choose meaningful books",
      "Quiet and intimate",
      "Uses existing home elements creatively",
    ],
    cons: [
      "Limited dramatic impact compared to other ideas",
      "Requires your partner to be patient with clues",
      "Bookshelf space may not be available",
    ],
    photographyTips: [
      "Capture your partner discovering each bookmark clue",
      "Photograph the final book with the ring inside",
      "Focus on their expression as they realise the final clue",
    ],
    upgradeIdeas: [
      "Choose books that represent milestones in your relationship",
      'Use a "first date" book or the first book you read together',
      "Include a handwritten note explaining why each book is meaningful",
    ],
  },
  {
    title: "Puzzle Piece Proposal",
    slug: "puzzle-piece-proposal",
    category: "Living Room",
    description:
      "Create a custom jigsaw puzzle with a photo of you two that, when completed, reveals 'Will you marry me?' in the centre.",
    budget: "$30 - $100",
    difficulty: "Moderate",
    timeNeeded: "1-2 hours (plus puzzle assembly time)",
    decoration: "Custom puzzle, table setup, soft lighting",
    bestFor: "Couples who enjoy quiet, focused activities together",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804684/resized_philip-jahn-PYkpulrIMG0-unsplash_prrnqi.webp",
    pros: [
      "Unique and creative approach",
      "Builds anticipation as the puzzle comes together",
      "Custom and personal to your relationship",
      "Makes a great keepsake afterwards",
    ],
    cons: [
      "Partner may not finish the puzzle in one sitting",
      "Requires ordering the custom puzzle in advance",
      "Not ideal for partners who dislike puzzles",
    ],
    photographyTips: [
      "Set up a time-lapse camera to capture the puzzle being assembled",
      "Photograph the moment they place the final piece revealing the message",
      "Capture close-ups of the finished puzzle with the ring",
    ],
    upgradeIdeas: [
      "Use a photo from a meaningful trip or milestone",
      "Glue and frame the completed puzzle as a keepsake",
      "Hide the ring under the puzzle box with a note",
    ],
  },
  {
    title: "Letter Jar Surprise",
    slug: "letter-jar-proposal",
    category: "Bedroom",
    description:
      "Fill a large jar with 365 handwritten notes — one for every day of the year — each containing a reason you love them. The final note says 'Will you marry me?'",
    budget: "$20 - $50",
    difficulty: "Moderate",
    timeNeeded: "Several hours over days (writing 365 notes)",
    decoration: "Large glass jar, coloured paper, ribbon, string lights",
    bestFor: "Deeply romantic and sentimental partners",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804684/resized_vita-vilcina-KtOid0FLjqU-unsplash_jw00vj.webp",
    pros: [
      "Incredibly heartfelt and romantic",
      "Shows immense effort and thought",
      "Creates a lasting gift they can read all year",
      "Very low cost",
    ],
    cons: [
      "Extremely time-consuming to write 365 notes",
      "Requires planning weeks in advance",
      "Partner may not read all the notes at once",
    ],
    photographyTips: [
      "Capture the jar displayed beautifully before they open it",
      "Photograph them pulling out and reading a few notes",
      "Get a close-up of the final proposal note in the jar",
    ],
    upgradeIdeas: [
      "Use different colours of paper for different categories",
      "Include small memory items inside the jar (ticket stubs, photos)",
      "Add a ribbon tied around the jar with a bow",
    ],
  },
  {
    title: "Video Game Proposal",
    slug: "video-game-proposal",
    category: "Living Room",
    description:
      "Create a custom level or message inside their favourite video game. When they reach the final checkpoint, 'Will you marry me?' appears on screen.",
    budget: "$0 - $50",
    difficulty: "Hard",
    timeNeeded: "Several days to weeks depending on game",
    decoration: "Gaming setup, snacks, themed decorations",
    bestFor: "Gaming couples and tech-savvy partners",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781811265/resized_darren-lawrence-EpeNGhitrlc-unsplash_wbdnn7.webp",
    pros: [
      "Uniquely personal to your shared hobby",
      "Creates an unforgettable gaming memory",
      "Can be integrated into games you already play together",
      "Shows creative effort and technical skill",
    ],
    cons: [
      "Requires technical know-how or modding skills",
      "Some games don't allow custom messages",
      "Partner may miss the message if they're focused on gameplay",
    ],
    photographyTips: [
      "Capture the screen showing the proposal message",
      "Photograph their reaction as they read the message on screen",
      "Film a video of the gaming setup and reveal process",
    ],
    upgradeIdeas: [
      "Design a custom in-game ring box or item",
      "Record a voice-over message that plays during the reveal",
      "Decorate the gaming area with themed snacks and drinks",
    ],
  },
  {
    title: "Balloon Ceiling Surprise",
    slug: "balloon-ceiling-surprise",
    category: "Living Room",
    description:
      "Fill the ceiling with helium balloons. Each balloon has a ribbon with a memory written on it. One special ribbon holds the ring.",
    budget: "$50 - $150",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "50+ helium balloons, ribbons, small paper tags, fairy lights",
    bestFor: "Playful, fun-loving couples",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984904/resized_point3d-commercial-imaging-ltd-oxeCZrodz78-unsplash_h1oobz.webp",
    pros: [
      "Visually stunning and dramatic",
      "Creates a party atmosphere",
      "Each ribbon adds a personal touch",
      "Works for any room with a ceiling",
    ],
    cons: [
      "Helium balloons can be expensive",
      "Balloons take up a lot of space",
      "May trigger fear of balloons in some people",
      "Latex allergies need to be considered",
    ],
    photographyTips: [
      "Capture the ceiling full of balloons from below before the reveal",
      "Photograph them reaching for a ribbon among the balloons",
      "Get a wide shot showing the full room filled with balloons",
    ],
    upgradeIdeas: [
      "Use heart-shaped balloons for extra romance",
      "Add small fairy lights intertwined with the balloon ribbons",
      "Include a personalised banner that drops down when they pull the right ribbon",
    ],
  },
  {
    title: "Staircase Petal Path",
    slug: "staircase-petal-path",
    category: "Entrance",
    description:
      "Line your staircase with rose petals, candles and photos. Every few steps has a framed memory, ending at the top where the ring waits.",
    budget: "$100 - $300",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Rose petals, candles in holders, framed photos, fairy lights on banister",
    bestFor: "Couples with a staircase who want a cinematic entrance",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984920/resized_camille-minouflet-d7M5Xramf8g-unsplash_ms89k6.webp",
    pros: [
      "Cinematic and visually beautiful",
      "Builds anticipation with every step",
      "Uses vertical space creatively",
      "Framed photos add emotional depth",
    ],
    cons: [
      "Only works if you have a staircase",
      "Candles on stairs can be a safety hazard",
      "Cleaning petals from stairs takes effort",
    ],
    photographyTips: [
      "Photograph the staircase from the bottom before they ascend",
      "Capture each step and the framed memories",
      "Position a camera at the top to catch their final expression",
    ],
    upgradeIdeas: [
      "Include a small gift on every third step",
      "Use battery-operated LED candles for safety",
      "Play a song that gets louder as they climb the stairs",
    ],
  },
  {
    title: "Home Cinema Proposal",
    slug: "home-cinema-proposal",
    category: "Living Room",
    description:
      "Turn your living room into a private cinema with a projector, blanket fort or sheet screen. The trailer for your relationship plays before the main feature.",
    budget: "$100 - $300",
    difficulty: "Moderate",
    timeNeeded: "3-4 hours",
    decoration: "Projector, screen/sheet wall, blankets, cushions, snack bar",
    bestFor: "Couples who love movie nights and cosy indoor dates",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781718355/image-8_qwmldl.webp",
    pros: [
      "Immersive and memorable experience",
      "Customisable with your own video content",
      "Cosy and comfortable setting",
      "Works in any room with a blank wall",
    ],
    cons: [
      "Requires a projector or large screen",
      "Setting up the video content takes time and skill",
      "Lighting needs to be controlled for proper viewing",
    ],
    photographyTips: [
      "Capture the screen showing the proposal message",
      "Photograph your partner watching the video montage",
      "Get a shot of both of you with the screen in the background",
    ],
    upgradeIdeas: [
      "Create custom movie tickets for the evening",
      "Serve cinema-style snacks in personalised boxes",
      "Include a red carpet and movie poster of your relationship",
    ],
  },
  {
    title: "Mirror Message Surprise",
    slug: "mirror-message-surprise",
    category: "Bathroom",
    description:
      "Write 'Will you marry me?' on the bathroom mirror using lipstick or erasable markers. Add rose petals and candles around the sink.",
    budget: "$20 - $60",
    difficulty: "Very Easy",
    timeNeeded: "30 minutes",
    decoration: "Lipstick or whiteboard markers, candles, rose petals, fairy lights",
    bestFor: "Couples who appreciate simple, spontaneous gestures",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984914/resized_reisetopia-aI6Su7Mu9Ro-unsplash_zgtgcs.webp",
    pros: [
      "Extremely quick and easy to set up",
      "Almost zero cost",
      "Creates a surprising and intimate moment",
      "Works for any bathroom",
    ],
    cons: [
      "Very simple — may not feel 'special enough' for some",
      "Lipstick can be messy to clean",
      "Moment depends on them using the bathroom first",
    ],
    photographyTips: [
      "Capture the mirror message before they see it",
      "Photograph their reflection as they spot the message",
      "Get a close-up of the ring reflected in the mirror",
    ],
    upgradeIdeas: [
      "Add a trail of rose petals leading to the bathroom",
      "Have soft music playing when they enter the room",
      "Place the ring box beside the sink with a small note",
    ],
  },
  {
    title: "Blanket Fort Proposal",
    slug: "blanket-fort-proposal",
    category: "Living Room",
    description:
      "Build a romantic blanket fort with glowing fairy lights inside. Spend the evening inside with snacks, and propose in your cosy hideaway.",
    budget: "$30 - $100",
    difficulty: "Moderate",
    timeNeeded: "1-2 hours",
    decoration: "Blankets, sheets, pillows, fairy lights, cushions, floor mats",
    bestFor: "Playful, nostalgic couples who love childhood throwbacks",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804684/resized_vita-vilcina-KtOid0FLjqU-unsplash_jw00vj.webp",
    pros: [
      "Fun, creative and nostalgic",
      "Very low cost using household items",
      "Creates a private world inside your home",
      "Makes for adorable photo opportunities",
    ],
    cons: [
      "Takes up significant living room space",
      "May collapse if not built sturdily",
      "Not ideal for hot weather or small spaces",
    ],
    photographyTips: [
      "Photograph the fort exterior before entering",
      "Capture the warm glow from inside the fort",
      "Get candid shots of you both inside enjoying the space",
    ],
    upgradeIdeas: [
      "Line the inside walls with photos of your relationship",
      "Add a small battery-powered lantern for cosy lighting",
      "Prepare a 'fort picnic' with finger foods and drinks",
    ],
  },
  {
    title: "Sunrise Balcony Breakfast",
    slug: "sunrise-balcony-breakfast",
    category: "Balcony",
    description:
      "Wake up early, set a beautiful breakfast on the balcony and watch the sunrise together. The ring appears as the sun rises.",
    budget: "$50 - $150",
    difficulty: "Moderate",
    timeNeeded: "1 hour setup, early wake-up",
    decoration: "Small table, breakfast setup, fresh flowers, warm blankets",
    bestFor: "Early risers and couples who appreciate peaceful moments",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804684/resized_vita-vilcina-KtOid0FLjqU-unsplash_jw00vj.webp",
    pros: [
      "Magical and intimate start to the day",
      "Natural lighting is perfect for photos",
      "Feels thoughtful and effort-filled",
      "Sets a romantic tone for the entire day",
    ],
    cons: [
      "Requires waking up very early",
      "Weather dependent",
      "Not ideal if your partner is not a morning person",
    ],
    photographyTips: [
      "Use the golden sunrise light for warm, glowing photos",
      "Capture the sunrise behind the couple for silhouette shots",
      "Photograph the breakfast setup against the morning sky",
    ],
    upgradeIdeas: [
      "Play soft morning music as the sun rises",
      "Serve fresh pastries from their favourite bakery",
      "Add a small bouquet of flowers in a vase on the table",
    ],
  },
  {
    title: "DIY Photo Booth Proposal",
    slug: "diy-photo-booth-proposal",
    category: "Living Room",
    description:
      "Create a DIY photo booth with a backdrop of photos, props and a sign that says 'The best decision I ever made'. The final photo reveals the ring.",
    budget: "$50 - $150",
    difficulty: "Easy",
    timeNeeded: "2-3 hours",
    decoration: "Backdrop, fairy lights, photo props, polaroid camera, banner",
    bestFor: "Fun-loving couples who enjoy being silly together",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022192/resized_gilber-franco-WTYUFK84i4k-unsplash_udj6i3.webp",
    pros: [
      "Interactive and fun — reduces proposal nerves",
      "Creates instant keepsakes (the photos)",
      "Customisable with your own props and backdrop",
      "Can double as engagement announcement photos",
    ],
    cons: [
      "Requires a camera or instant camera setup",
      "Backdrop materials may need to be purchased",
      "May give away that a special moment is planned",
    ],
    photographyTips: [
      "Capture the full photo booth setup before using it",
      "Take photos throughout the booth session for natural moments",
      'End with a photo of both of you with the ring visible',
    ],
    upgradeIdeas: [
      "Create a custom backdrop that matches your love story",
      "Include a hashtag sign for social media announcements",
      "Provide a guest book for photos and messages from future events",
    ],
  },
  {
    title: "Favourite Meal Surprise",
    slug: "favourite-meal-surprise",
    category: "Dining Room",
    description:
      "Prepare your partner's absolute favourite meal from appetiser to dessert. The ring is presented with the final course or hidden under the napkin.",
    budget: "$100 - $300",
    difficulty: "Moderate",
    timeNeeded: "3-5 hours",
    decoration: "Table linens, candles, flowers, their favourite drinks",
    bestFor: "Foodie couples with a clear favourite cuisine",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781719182/resized_pexels-bertellifotografia-12802221_zvgt2o.webp",
    pros: [
      "Shows deep thoughtfulness — knowing their favourite meal",
      "Creates a familiar, comforting atmosphere",
      "Every course builds towards the big moment",
      "Highly personal and memorable",
    ],
    cons: [
      "Cooking an entire multi-course meal is stressful",
      "Requires advanced planning for ingredients",
      "Food allergies or dietary restrictions need careful attention",
    ],
    photographyTips: [
      "Capture each course as it's served",
      "Photograph the table setting in detail before they sit down",
      "Record the moment they discover the ring with the final course",
    ],
    upgradeIdeas: [
      'Recreate the meal from your first date or a memorable trip',
      "Print a custom menu card explaining why each dish was chosen",
      "Pair each course with a note about a fond memory",
    ],
  },
  {
    title: "Paint Night Proposal",
    slug: "paint-night-proposal",
    category: "Living Room",
    description:
      "Set up a paint night at home with canvases, paints and brushes. You both paint, but your canvas slowly reveals 'Will you marry me?' as you paint over it.",
    budget: "$40 - $100",
    difficulty: "Easy",
    timeNeeded: "2-3 hours",
    decoration: "Easels, canvases, paints, brushes, aprons, string lights",
    bestFor: "Creative, artistic couples",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781811265/resized_darren-lawrence-EpeNGhitrlc-unsplash_wbdnn7.webp",
    pros: [
      "Creative and interactive proposal",
      "You both create something meaningful together",
      "The finished painting becomes a keepsake",
      "Relaxed and low-pressure environment",
    ],
    cons: [
      "Requires basic art supplies",
      "Your partner may not be interested in painting",
      "Paint can be messy if not careful",
    ],
    photographyTips: [
      "Capture both of you painting side by side",
      "Photograph the moment they notice your canvas message",
      "Get a shot of both finished paintings together",
    ],
    upgradeIdeas: [
      "Use a tutorial video that leads to painting a meaningful scene",
      "Prepare a glass of wine or champagne to sip while painting",
      "Keep the painting displayed as home decor afterwards",
    ],
  },
  {
    title: "Sunset Balcony Candlelight",
    slug: "sunset-balcony-candlelight",
    category: "Balcony",
    description:
      "Set up the balcony with candles lining the railing, a small table with two glasses and propose as the sun sets over the city skyline.",
    budget: "$100 - $250",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Candles in holders, small table, tablecloth, fairy lights",
    bestFor: "Couples who love sunset views and intimate moments",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984922/resized_filipp-romanovski-azvXVTG3ccQ-unsplash_r16ljx.webp",
    pros: [
      "Creates a stunning natural backdrop (the sunset)",
      "Feels luxurious at a low cost",
      "Private and intimate",
      "Perfect timing — the sunset adds natural drama",
    ],
    cons: [
      "Weather dependent",
      "Sunset timing requires precision",
      "Wind can blow out candles on high floors",
    ],
    photographyTips: [
      "Capture the sunset colours behind the couple",
      "Photograph the candlelit balcony from inside the room",
      "Use silhouettes against the glowing sunset sky",
    ],
    upgradeIdeas: [
      'Play a song that has meaning to your relationship',
      "Add a small bluetooth speaker with romantic music",
      "Serve sunset-coloured cocktails or champagne",
    ],
  },
  {
    title: "Memory Box Proposal",
    slug: "memory-box-proposal",
    category: "Living Room",
    description:
      "Present a beautifully decorated box filled with souvenirs from your relationship — ticket stubs, photos, dried flowers. The ring is at the bottom.",
    budget: "$30 - $100",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Decorative box, tissue paper, fairy lights, mementos",
    bestFor: "Sentimental couples who cherish keepsakes",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022194/resized_debby-hudson-1tCQcTjLoRQ-unsplash_jriycf.webp",
    pros: [
      "Celebrates your entire relationship",
      "Low cost and easy to assemble",
      "Highly personalised and emotional",
      "The box becomes a permanent keepsake",
    ],
    cons: [
      "Requires keeping mementos over time",
      "Partner may recognise the box if they've seen it before",
      "Less dramatic than elaborate setups",
    ],
    photographyTips: [
      "Photograph the box and its contents spread out beautifully",
      "Capture their reaction as they see each item",
      "Document the final layer where the ring appears",
    ],
    upgradeIdeas: [
      "Layer the box with items from each year of your relationship",
      "Include a final letter that explains why you want to marry them",
      "Decorate the box with photos or decoupage",
    ],
  },
  {
    title: "Pet Involvement Proposal",
    slug: "pet-involvement-proposal",
    category: "Living Room",
    description:
      "Tie the ring box to your pet's collar with a note attached. When your partner pets them, they discover the ring and the question.",
    budget: "$0 - $50",
    difficulty: "Easy",
    timeNeeded: "30 minutes - 1 hour",
    decoration: "Pet accessory (bow tie, bandana), note card, ribbon",
    bestFor: "Pet-loving couples who include their furry friend in everything",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781807489/resized_jan-jirasek-7HxZ440_TaM-unsplash_ymaeci.webp",
    pros: [
      "Extremely cute and heartwarming",
      "Makes your pet part of the special moment",
      "Very low cost and simple",
      "Creates a story you'll tell forever",
    ],
    cons: [
      "Pet may not cooperate or could knock the ring off",
      "The ring needs to be securely attached",
      "Not suitable if your pet is nervous or excitable",
    ],
    photographyTips: [
      "Capture your partner discovering the ring on the pet",
      "Get photos of the pet with the ring accessory beforehand",
      "Document the entire family (you, partner and pet) together after",
    ],
    upgradeIdeas: [
      'Get the pet a special "Will you marry me?" bandana or bow tie',
      "Have the pet walk in carrying a small pillow with the ring",
      "Include a pet-themed love note with the ring",
    ],
  },
  {
    title: "Seasonal Decoration Proposal",
    slug: "seasonal-decoration-proposal",
    category: "Living Room",
    description:
      "Use the current season's decorations (Christmas, Halloween, Spring flowers) to hide the proposal. A bauble, pumpkin or Easter egg holds the ring.",
    budget: "$50 - $200",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Seasonal decor items, fairy lights, themed props",
    bestFor: "Couples who love celebrating holidays and seasons",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984914/resized_reisetopia-aI6Su7Mu9Ro-unsplash_zgtgcs.webp",
    pros: [
      "Perfectly timed to a holiday or season",
      "Creates a theme that makes the proposal feel extra special",
      "Decorations may already be up, reducing setup",
      "Great photo opportunities with seasonal elements",
    ],
    cons: [
      "Only works during specific seasons or holidays",
      "The ring could be accidentally discovered or lost in decorations",
      "Seasonal decor may not feel timeless in photos",
    ],
    photographyTips: [
      "Incorporate the seasonal decorations into the photos",
      "Use natural seasonal light (Christmas lights, autumn sun)",
      "Capture the moment they discover the ring in the decoration",
    ],
    upgradeIdeas: [
      'Create a "12 days of proposal" style countdown',
      "Hide a clue in a different decoration each day leading up to it",
      "Use the season's signature scents — pine, cinnamon, flowers",
    ],
  },
  {
    title: "Indoor Camping Proposal",
    slug: "indoor-camping-proposal",
    category: "Living Room",
    description:
      "Pitch a tent in your living room, add sleeping bags, fairy lights and a 'campfire' made of candles or fairy lights. Propose under the indoor stars.",
    budget: "$50 - $150",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours",
    decoration: "Tent, sleeping bags, fairy lights, candles, pillows, star projector",
    bestFor: "Outdoorsy couples who can't get to the wilderness",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804684/resized_vita-vilcina-KtOid0FLjqU-unsplash_jw00vj.webp",
    pros: [
      "Unique and creative indoor experience",
      "Cost-effective compared to real camping",
      "Works regardless of weather or season",
      "Creates a cosy, private 'campsite' atmosphere",
    ],
    cons: [
      "Takes up significant living room space",
      "Floor may be uncomfortable for sleeping",
      "Real tent setup requires some effort",
    ],
    photographyTips: [
      "Capture the tent setup with fairy lights glowing inside",
      "Photograph the 'campfire' setup for a cosy feel",
      "Get shots of you both inside the tent together",
    ],
    upgradeIdeas: [
      "Use a star projector on the ceiling for an indoor night sky",
      "Prepare camping snacks like s'mores, hot dogs and hot chocolate",
      "Add a telescope pointed at a photo of you both",
    ],
  },
  {
    title: "Study Room Surprise",
    slug: "study-room-surprise",
    category: "Study",
    description:
      "If your partner loves to read or work in their study, decorate the room with fairy lights, notes on the desk and the ring placed inside a favourite book.",
    budget: "$30 - $100",
    difficulty: "Easy",
    timeNeeded: "1 hour",
    decoration: "Fairy lights, bookmarks, notes, candles, small flowers",
    bestFor: "Introverted partners who love quiet, personal spaces",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022189/resized_mick-haupt-VbI0LMaGMlg-unsplash_sluqak.webp",
    pros: [
      "Highly personal to their interests",
      "Quiet and intimate — perfect for introverts",
      "Easy setup with minimal materials",
      "The study feels like 'their' space",
    ],
    cons: [
      "Room may be small or cluttered",
      "Less visual impact than larger room setups",
      "Partner may not enter the study at the planned time",
    ],
    photographyTips: [
      "Capture the study decorated with fairy lights and notes",
      "Photograph the specific book or desk item holding the ring",
      "Get candid shots of them discovering the setup",
    ],
    upgradeIdeas: [
      'Place a note that says "Look inside" on their current read',
      "Create a reading nook with extra cushions and blankets",
      "Include a new book about marriage or love as part of the gift",
    ],
  },
  {
    title: "Dessert Only Dinner",
    slug: "dessert-only-dinner-proposal",
    category: "Kitchen",
    description:
      "Skip the main course and go straight to dessert. Prepare elaborate desserts and hide the ring inside a dessert box, on a cake or atop a cupcake.",
    budget: "$50 - $150",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Dessert table, candles, flowers, serving plates, fairy lights",
    bestFor: "Couples with a sweet tooth",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781718355/image-8_qwmldl.webp",
    pros: [
      "Fun, lighthearted and unexpected",
      "Focuses on the best part of any meal",
      "Easy to customise with their favourite sweets",
      "Creates a memorable photo spread",
    ],
    cons: [
      "Not ideal if your partner prefers savoury food",
      "Sugar rush may not be ideal before an emotional moment",
      "Dessert-only may feel incomplete to some",
    ],
    photographyTips: [
      "Photograph the dessert table spread in detail",
      "Capture the moment they spot the ring on the dessert",
      "Get a close-up of the specific dessert holding the ring",
    ],
    upgradeIdeas: [
      "Commission a custom cake with 'Will you marry me?' on it",
      "Create a tasting menu of their favourite desserts from your relationship",
      "Pair each dessert with a note about a sweet memory",
    ],
  },
  {
    title: "Time Capsule Proposal",
    slug: "time-capsule-proposal",
    category: "Living Room",
    description:
      "Create a time capsule filled with items from your relationship and letters to your future selves. Include a letter that says 'Open when you say yes'.",
    budget: "$40 - $120",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours",
    decoration: "Decorative box or capsule, letters, mementos, ribbon",
    bestFor: "Couples who love planning their future together",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022194/resized_debby-hudson-1tCQcTjLoRQ-unsplash_jriycf.webp",
    pros: [
      "Deeply thoughtful and future-focused",
      "Creates a tradition you can continue",
      "Low cost and meaningful",
      "Provides a built-in anniversary activity",
    ],
    cons: [
      "Partner may want to open the capsule immediately",
      "Requires creative writing for the letters",
      "Less immediate visual impact than decorations",
    ],
    photographyTips: [
      "Photograph the capsule and its contents laid out",
      "Capture them reading the proposal letter",
      "Document the capsule being sealed together after the yes",
    ],
    upgradeIdeas: [
      'Set a date to open the capsule on your wedding day or anniversary',
      "Include a bottle of wine or champagne to be opened together later",
      "Add predictions for your future that you can revisit",
    ],
  },
  {
    title: "Karaoke Night Surprise",
    slug: "karaoke-night-proposal",
    category: "Living Room",
    description:
      "Set up a karaoke machine at home. Sing a song that's meaningful to your relationship, then change the lyrics at the end to ask the question.",
    budget: "$50 - $150",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours",
    decoration: "Karaoke machine or app, microphone, string lights, snacks",
    bestFor: "Musical couples who aren't afraid to be silly",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781811265/resized_darren-lawrence-EpeNGhitrlc-unsplash_wbdnn7.webp",
    pros: [
      "Fun and entertaining approach",
      "Shows courage and creativity",
      "Can be recorded for a hilarious keepsake",
      "Reduces nerves through music and laughter",
    ],
    cons: [
      "Requires musical confidence (singing in front of your partner)",
      "Technical issues with the equipment may disrupt the moment",
      "Not ideal if your partner is shy about singing",
    ],
    photographyTips: [
      "Film the entire performance from start to finish",
      "Capture the moment they realise the lyrics have changed",
      "Get a photo of both of you with the microphone after",
    ],
    upgradeIdeas: [
      "Write personalised lyrics that tell your love story",
      "Prepare a duet where you both sing the final part together",
      "Create a custom backing track with a recorded intro message",
    ],
  },
  {
    title: "Fireplace Proposal",
    slug: "fireplace-proposal",
    category: "Living Room",
    description:
      "Light a fire in the fireplace, lay out blankets and pillows on the floor and create a cosy winter evening that ends with the ring.",
    budget: "$50 - $200",
    difficulty: "Easy",
    timeNeeded: "1-2 hours",
    decoration: "Firewood, blankets, pillows, candles, marshmallow station",
    bestFor: "Winter-loving couples who adore cosy nights in",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984922/resized_filipp-romanovski-azvXVTG3ccQ-unsplash_r16ljx.webp",
    pros: [
      "Creates a naturally romantic atmosphere",
      "Warm and cosy — perfect for cold months",
      "The fire provides natural lighting and ambience",
      "Can include s'mores or hot chocolate for extra charm",
    ],
    cons: [
      "Only works if you have a fireplace",
      "Fire safety needs attention",
      "Warmth may not be needed in warmer months",
    ],
    photographyTips: [
      "Use the fire as backlighting for warm, glow-filled photos",
      "Capture silhouettes against the firelight",
      "Photograph the cosy setup before they arrive",
    ],
    upgradeIdeas: [
      'Prepare a s\'mores kit with a custom "Marry Me" marshmallow',
      "Read a love letter by firelight before the proposal",
      "Add a playlist of acoustic love songs playing softly",
    ],
  },
  {
    title: "Pillow Talk Surprise",
    slug: "pillow-talk-surprise",
    category: "Bedroom",
    description:
      "Place the ring box under their pillow with a note. When they go to bed, they discover it. Simple, sweet and intimate.",
    budget: "$0 - $30",
    difficulty: "Very Easy",
    timeNeeded: "5 minutes",
    decoration: "Pillow, note card, optional rose on the bed",
    bestFor: "Couples with a simple, quiet love style",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984913/resized_valeriia-bugaiova-_pPHgeHz1uk-unsplash_ujbo55.webp",
    pros: [
      "Extremely simple and quick",
      "Zero cost if you use a note you already have",
      "Very intimate and private",
      "Perfect for low-key partners",
    ],
    cons: [
      "Very simple — may not feel special enough",
      "Partner may find the ring before the intended moment",
      "No dramatic build-up or reveal",
    ],
    photographyTips: [
      "Capture the pillow with the ring box on top before they see it",
      "Photograph their reaction as they lift the pillow",
      "Get a simple, intimate shot of the ring on the bed",
    ],
    upgradeIdeas: [
      "Add a trail of rose petals from the door to the bed",
      "Write a longer love letter to accompany the ring",
      "Have a favourite song playing when they enter the bedroom",
    ],
  },
  {
    title: "Proposal in a Box",
    slug: "proposal-in-a-box",
    category: "Living Room",
    description:
      "Wrap a series of boxes of decreasing size. The smallest box contains the ring. Each unwrapping builds anticipation.",
    budget: "$20 - $80",
    difficulty: "Easy",
    timeNeeded: "1 hour",
    decoration: "Gift boxes, wrapping paper, ribbon, bow",
    bestFor: "Partners who love unwrapping gifts and surprises",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022194/resized_debby-hudson-1tCQcTjLoRQ-unsplash_jriycf.webp",
    pros: [
      "Builds wonderful anticipation with each layer",
      "Simple but effective concept",
      "Very low cost",
      "Can be done with items already at home",
    ],
    cons: [
      "Partner may guess the final item quickly",
      "Many layers of wrapping creates waste",
      "Small boxes may look suspicious",
    ],
    photographyTips: [
      "Photograph the stack of boxes before unwrapping begins",
      "Capture each layer being unwrapped",
      "Document the final reveal of the ring box",
    ],
    upgradeIdeas: [
      "Write a clue or memory on each layer of wrapping paper",
      "Include a small gift in each box (candy, note, photo)",
      "Use a box-within-a-box structure with 7+ layers",
    ],
  },
  {
    title: "DIY Flower Wall Proposal",
    slug: "diy-flower-wall-proposal",
    category: "Living Room",
    description:
      "Create a stunning flower wall using artificial or real flowers attached to a grid or board. The centre reads 'Will you marry me?' in flowers.",
    budget: "$100 - $400",
    difficulty: "Hard",
    timeNeeded: "4-8 hours",
    decoration: "Flower wall grid, artificial or real flowers, letters, fairy lights",
    bestFor: "Couples who love Instagram-worthy aesthetics",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984920/resized_camille-minouflet-d7M5Xramf8g-unsplash_ms89k6.webp",
    pros: [
      "Stunning visual centrepiece",
      "Makes for incredible photos",
      "The flower wall can be reused for the wedding",
      "Shows immense effort and creativity",
    ],
    cons: [
      "Time-consuming and labour-intensive",
      "Artificial flowers can be costly for good quality",
      "Requires wall space and structural setup",
    ],
    photographyTips: [
      "Capture the full flower wall before the reveal",
      "Photograph your partner in front of the wall with the ring",
      "Use the flowers as a natural frame for close-up shots",
    ],
    upgradeIdeas: [
      'Incorporate your partner\'s favourite flowers into the wall',
      "Add neon lettering on top of the flower wall",
      "Use the flower wall as a backdrop for engagement photos later",
    ],
  },
  {
    title: "Neon Sign Proposal",
    slug: "neon-sign-proposal",
    category: "Living Room",
    description:
      "Order a custom neon sign that says 'Marry Me?' and unveil it in your home. The glow creates a stunning, modern proposal setting.",
    budget: "$150 - $400",
    difficulty: "Easy",
    timeNeeded: "1 hour (plus ordering time)",
    decoration: "Neon sign, dark room for glow effect, minimal extras",
    bestFor: "Modern, trend-conscious couples",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984921/resized_javier-gonzalez-fotografo-Lq5rJl4nvA8-unsplash_fvoszu.webp",
    pros: [
      "Creates a stunning visual centrepiece",
      "The sign can be kept as home decor afterwards",
      "Very dramatic reveal in a dark room",
      "Minimal additional decoration needed",
    ],
    cons: [
      "Neon signs can be expensive",
      "Requires advance ordering and shipping time",
      "The sign may not match all home decor styles",
    ],
    photographyTips: [
      "Photograph the sign glowing in a dimly lit room",
      "Capture your partner's face lit by the neon glow",
      "Get a wide shot showing the sign and the couple together",
    ],
    upgradeIdeas: [
      'Customise the sign with your pet names or a special phrase',
      "Use the sign as a wedding decor piece afterwards",
      "Add a dimmer switch for a dramatic reveal effect",
    ],
  },
  {
    title: "Anniversary Date Proposal",
    slug: "anniversary-date-proposal",
    category: "Dining Room",
    description:
      "Use your anniversary as the occasion. Decorate the dining room with photos from every year together and propose before the anniversary toast.",
    budget: "$100 - $300",
    difficulty: "Moderate",
    timeNeeded: "3-4 hours",
    decoration: "Anniversary banner, photos from each year, candles, flowers",
    bestFor: "Couples celebrating a milestone anniversary",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781719182/resized_pexels-bertellifotografia-12802221_zvgt2o.webp",
    pros: [
      "The date already has emotional significance",
      "Photos from every year tell your story",
      "Less suspicious — anniversaries are naturally special",
      "Creates a layered celebration (anniversary + engagement)",
    ],
    cons: [
      "The proposal may overshadow the anniversary itself",
      "Requires gathering photos from multiple years",
      "If you've been together a long time, many photos are needed",
    ],
    photographyTips: [
      "Capture the anniversary photo display before the meal",
      "Photograph them looking at each year's photos",
      "Document the moment the anniversary toast becomes a proposal",
    ],
    upgradeIdeas: [
      'Create a "year-by-year" timeline as a wall display',
      "Include a bottle of wine from your first anniversary",
      "Recreate elements from your first date or early relationship",
    ],
  },
  {
    title: "Surprise Home Makeover",
    slug: "surprise-home-makeover-proposal",
    category: "Living Room",
    description:
      "While your partner is out, completely transform one room with decorations, photos, flowers and lighting. They return home to a proposal-ready space.",
    budget: "$200 - $500",
    difficulty: "Hard",
    timeNeeded: "4-6 hours",
    decoration: "Full room transformation, flowers, banners, balloons, lighting",
    bestFor: "Couples where one partner is away for several hours",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984904/resized_point3d-commercial-imaging-ltd-oxeCZrodz78-unsplash_h1oobz.webp",
    pros: [
      "Maximum surprise and dramatic impact",
      "Complete control over setup without interruption",
      "Transforms a familiar space into something magical",
      "Creates a 'wow' moment when they walk in",
    ],
    cons: [
      "Requires your partner to be away for several hours",
      "Significant effort and time required",
      "Risk of them returning early or unexpectedly",
    ],
    photographyTips: [
      "Capture the before and after of the room transformation",
      "Position a camera at the entrance to catch their reaction",
      "Document the reveal moment as they walk through the door",
    ],
    upgradeIdeas: [
      "Enlist friends to help with the setup for a bigger transformation",
      "Create a path from the front door with clues or photos",
      "Have their favourite song playing when they walk in",
    ],
  },
  {
    title: "Birthday Surprise Proposal",
    slug: "birthday-surprise-proposal",
    category: "Living Room",
    description:
      "Propose during their birthday celebration. The final birthday gift is the ring. The birthday cake can also have the message written on it.",
    budget: "$100 - $400",
    difficulty: "Moderate",
    timeNeeded: "3-4 hours",
    decoration: "Birthday decorations, cake, balloons, birthday banner, gifts",
    bestFor: "Couples whose birthday falls near the proposal date",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984920/resized_filipp-romanovski-3u79wTZfc-w-unsplash_ainv2z.webp",
    pros: [
      "Combines two celebrations into one memorable day",
      "The birthday party provides natural cover for planning",
      "Friends and family may already be gathered",
      "The ring as a gift feels natural",
    ],
    cons: [
      "The birthday person may feel the attention is divided",
      "If they don't like surprises, this can backfire",
      "The proposal may overshadow their birthday in future years",
    ],
    photographyTips: [
      "Capture the birthday setup before the proposal moment",
      "Photograph them opening the final gift (the ring)",
      "Document the cake being cut with the marriage proposal message",
    ],
    upgradeIdeas: [
      'Have the bakery write "Will you marry me?" on the cake',
      "Tie the ring to a balloon string inside the gift box",
      "Coordinate with party guests to hold up proposal signs",
    ],
  },
  {
    title: "Music Video Proposal",
    slug: "music-video-proposal",
    category: "Living Room",
    description:
      "Create a lyric video set to 'your song' where the final lyric changes to 'Will you marry me?'. Play it on the TV and propose when it ends.",
    budget: "$0 - $50",
    difficulty: "Moderate",
    timeNeeded: "3-5 hours (video creation) + 1 hour setup",
    decoration: "TV or projector setup, minimal room decor, fairy lights",
    bestFor: "Music-loving couples with a special song",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804684/resized_philip-jahn-PYkpulrIMG0-unsplash_prrnqi.webp",
    pros: [
      "Extremely personal and creative",
      "Uses your special song as the emotional anchor",
      "The video becomes a keepsake forever",
      "Low cost but high emotional impact",
    ],
    cons: [
      "Requires video editing skills or software",
      "Technical issues can derail the moment",
      "Building the video takes significant time",
    ],
    photographyTips: [
      "Film their reaction as they watch the video",
      "Capture the screen showing the final proposal message",
      "Get a shot of both of you with the video paused on the question",
    ],
    upgradeIdeas: [
      "Include clips from friends and family giving blessings",
      "Use photos from your entire relationship in the video",
      "Record a cover of your song with custom lyrics",
    ],
  },
  {
    title: "Indoor Garden Party",
    slug: "indoor-garden-party",
    category: "Living Room",
    description:
      "Fill your home with houseplants, flowers and greenery to create an indoor garden. Set up a small table with tea or champagne among the plants.",
    budget: "$100 - $300",
    difficulty: "Moderate",
    timeNeeded: "3-5 hours",
    decoration: "Houseplants, cut flowers, greenery garlands, fairy lights, table setting",
    bestFor: "Plant lovers and nature enthusiasts",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781807489/resized_jan-jirasek-7HxZ440_TaM-unsplash_ymaeci.webp",
    pros: [
      "Unique and visually stunning",
      "Brings nature indoors regardless of weather",
      "Can use plants you already own",
      "Creates a fresh, vibrant atmosphere",
    ],
    cons: [
      "Requires a significant number of plants",
      "Some plants may trigger allergies",
      "Soil and water can create mess",
    ],
    photographyTips: [
      "Capture the indoor garden setup from multiple angles",
      "Use natural light streaming through windows for freshness",
      "Photograph the couple framed by greenery and flowers",
    ],
    upgradeIdeas: [
      "Give each plant a label with a quality you love about them",
      "Create a 'love garden' where each plant represents a year together",
      "Use the plants as wedding decor or centrepieces later",
    ],
  },
  {
    title: "Recipe Card Proposal",
    slug: "recipe-card-proposal",
    category: "Kitchen",
    description:
      "Present a recipe card for 'A Lifetime Together'. The ingredients list qualities you love about them, and the final step is 'Say yes'.",
    budget: "$10 - $40",
    difficulty: "Very Easy",
    timeNeeded: "30 minutes - 1 hour",
    decoration: "Recipe card, small gift box, ribbon, simple kitchen decor",
    bestFor: "Couples who love cooking and creative DIY gestures",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781718355/image-8_qwmldl.webp",
    pros: [
      "Very low cost and simple",
      "Incredibly creative and personal",
      "Can be presented as part of a cooking date",
      "The recipe card becomes a keepsake",
    ],
    cons: [
      "Very simple — may not feel like a 'real proposal' to some",
      "Partner may not understand the concept immediately",
      "Less dramatic than elaborate setups",
    ],
    photographyTips: [
      "Capture the recipe card in detail with the ring beside it",
      "Photograph them reading the card and realising",
      "Get a shot of the card and ring together on the kitchen counter",
    ],
    upgradeIdeas: [
      "Frame the recipe card afterwards as wall art",
      'Create a full recipe book of your relationship',
      "Include a small jar of 'secret ingredient' (cinnamon, vanilla) with the ring",
    ],
  },
  {
    title: "Fortune Cookie Proposal",
    slug: "fortune-cookie-proposal",
    category: "Dining Room",
    description:
      "Order custom fortune cookies with messages that lead to 'Will you marry me?'. The final cookie contains the proposal message.",
    budget: "$30 - $80",
    difficulty: "Easy",
    timeNeeded: "1-2 hours (plus ordering time)",
    decoration: "Chinese takeout setup, candles, chopsticks, tea lights",
    bestFor: "Couples who love takeout nights and playful surprises",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781719182/resized_pexels-bertellifotografia-12802221_zvgt2o.webp",
    pros: [
      "Fun, unexpected and creative",
      "Custom fortune cookies are affordable",
      "Builds anticipation through multiple cookies",
      "Works with a casual takeout night theme",
    ],
    cons: [
      "Requires ordering custom cookies in advance",
      "Partner may break the cookie without reading the fortune",
      "The ring cannot be hidden inside a real cookie",
    ],
    photographyTips: [
      "Capture the takeout spread with the cookies prominently placed",
      "Photograph them reading each fortune",
      "Document the moment they read the final proposal fortune",
    ],
    upgradeIdeas: [
      'Create a "Chinese takeout" themed proposal night',
      "Add the ring box beside the final fortune cookie",
      "Use chopsticks with personalised messages printed on them",
    ],
  },
  {
    title: "Handwritten Letter Trail",
    slug: "handwritten-letter-trail",
    category: "Entrance",
    description:
      "Place handwritten letters around the house, each describing a chapter of your relationship. The final letter asks the question.",
    budget: "$10 - $30",
    difficulty: "Moderate",
    timeNeeded: "3-4 hours writing + 1 hour placement",
    decoration: "Letters in envelopes, candles, flowers at the final location",
    bestFor: "Romantic writers and couples who love words",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022194/resized_debby-hudson-1tCQcTjLoRQ-unsplash_jriycf.webp",
    pros: [
      "Deeply romantic and personal",
      "Celebrates your entire relationship through writing",
      "Very low cost",
      "The letters become treasured keepsakes",
    ],
    cons: [
      "Writing takes significant time and emotional energy",
      "Partner may find letters out of order",
      "Requires planning the trail route through your home",
    ],
    photographyTips: [
      "Capture each letter in its placement location",
      "Photograph them reading each letter",
      "Document the final letter and the ring reveal",
    ],
    upgradeIdeas: [
      "Seal each envelope with a wax stamp for elegance",
      "Use scented paper or spray with your signature scent",
      "Tie each letter with a ribbon that matches your colour theme",
    ],
  },
    {
    title: "Board Game Night Proposal",
    slug: "board-game-night-proposal",
    category: "Living Room",
    description:
      "Customise a board game you both love. Create a 'Will you marry me?' card that appears during gameplay, or modify the game's winning condition.",
    budget: "$30 - $100",
    difficulty: "Moderate",
    timeNeeded: "2-3 hours",
    decoration: "Board game setup, snacks, themed decorations, fairy lights",
    bestFor: "Couples who love board games and friendly competition",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804684/resized_philip-jahn-PYkpulrIMG0-unsplash_prrnqi.webp",
    pros: [
      "Extremely creative and personalised",
      "Builds anticipation naturally through gameplay",
      "Fun and reduces proposal nerves",
      "The customised game becomes a keepsake",
    ],
    cons: [
      "Partner may not draw the right card or reach the right space",
      "Requires modifying or creating game components",
      "Competitive partners may be too focused on winning",
    ],
    photographyTips: [
      "Capture the game board with the proposal card visible",
      "Photograph the moment they draw the special card",
      "Document the game night setup before starting",
    ],
    upgradeIdeas: [
      "Create a fully custom board game about your relationship",
      "Include trivia cards about your relationship history",
      "Make the winning move require reading a love note",
    ],
  },
  {
    title: "No-Reason Surprise Proposal",
    slug: "no-reason-surprise-proposal",
    category: "Living Room",
    description:
      "The simplest of all: propose on an ordinary day with no special setup. Just walk in, get down on one knee and ask. Pure, unfiltered love.",
    budget: "$0",
    difficulty: "Very Easy",
    timeNeeded: "5 minutes",
    decoration: "None required",
    bestFor: "Couples who value authenticity over elaborate planning",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782022183/resized_eric-park-QbX8A8eHfzw-unsplash_esmjwt.webp",
    pros: [
      "Zero cost and no planning stress",
      "Feels completely authentic and spontaneous",
      "Highlights the relationship, not the setting",
      "Proves love doesn't need a grand stage",
    ],
    cons: [
      "No memorable photo or video (unless planned secretly)",
      "May feel anticlimactic if your partner expected more effort",
      "No keepsake from the proposal setting",
    ],
    photographyTips: [
      "If you want photos, set up a hidden camera or phone beforehand",
      "Capture the genuine surprise and emotion on their face",
      "Take a selfie together immediately after to mark the moment",
    ],
    upgradeIdeas: [
      'Use a meaningful location in your home for the knee-drop',
      "Slip a note into their hand as you go down that says 'Marry me?'",
      "Have a favourite song playing already on a loop",
    ],
  },
];

const faqItems: Array<{ question: string; answer: string }> = [
  {
    question: "What is the best room for a home proposal?",
    answer:
      "The best room depends on your partner's preferences and your home layout. The living room offers the most space for decoration, while the bedroom provides maximum privacy. Balconies and terraces work well for couples who love outdoor settings. Choose the room where you both feel most comfortable and where you've shared meaningful moments together.",
  },
  {
    question: "How much does a home proposal typically cost?",
    answer:
      "A home proposal can cost anywhere from $0 (a simple knee-drop) to $500+ (full room transformation). Most home proposals fall between $50 and $300 depending on decorations, flowers and any special items like custom signs or balloons. The beauty of a home proposal is that you can control the budget completely.",
  },
  {
    question: "How long does it take to plan a home proposal?",
    answer:
      "Simple home proposals can be planned in a day or even hours. More elaborate setups with decorations, scavenger hunts or custom elements may take 1-2 weeks of planning and a few hours of setup on the day. We recommend at least 1-2 weeks for stress-free planning.",
  },
  {
    question: "How do I keep the home proposal a surprise?",
    answer:
      "Plan the setup while your partner is at work, out with friends, or running errands. Enlist a trusted friend to keep them occupied if needed. Store decorations and the ring in a hidden spot they never look. If you share a small space, a friend's house or car can serve as a staging area.",
  },
  {
    question: "What if my partner doesn't like surprises?",
    answer:
      "If your partner prefers not to be surprised, consider planning the proposal together. You can still create a beautiful home proposal — they'll know it's coming but not the exact moment or details. Some couples even decorate together, which can be a wonderful bonding experience.",
  },
  {
    question: "Should I hire a photographer for a home proposal?",
    answer:
      "It's highly recommended if capturing the moment is important to you. A hidden photographer can discreetly document the proposal without being noticed. If hiring a photographer isn't in the budget, set up a camera on a tripod or use a smartphone to record the moment. Even amateur footage is better than no footage.",
  },
  {
    question: "How do I hide the ring during setup?",
    answer:
      "Keep the ring on your person at all times during setup (in a zipped pocket or small pouch). Store it in a secure location that your partner never accesses — a locked drawer, your car's glove compartment, or with a trusted friend. Only bring the ring out at the final moment.",
  },
  {
    question: "What decorations work best for a home proposal?",
    answer:
      "Fairy lights, candles and rose petals are the most popular and effective home proposal decorations. Balloons add a playful touch, flowers bring elegance, and photos create emotional depth. Focus on one or two statement elements rather than overcrowding the space.",
  },
  {
    question: "Can I propose at home if I live in a small apartment?",
    answer:
      "Absolutely. Small spaces can feel even more intimate and romantic. Use vertical space (walls, ceilings) for decorations, choose multi-functional furniture as your proposal stage, and focus on lighting to transform the space. A small apartment proposal can be just as memorable as a grand one.",
  },
  {
    question: "What time of day is best for a home proposal?",
    answer:
      "Evening is popular because candlelight and fairy lights create a magical atmosphere. However, morning proposals (like breakfast in bed) can be equally charming. Choose a time when you'll both be relaxed, uninterrupted and able to fully enjoy the moment together afterwards.",
  },
  {
    question: "Should I include family or friends in the home proposal?",
    answer:
      "This depends entirely on your partner's personality. Some people love an audience and would appreciate family or friends hidden nearby to celebrate immediately. Others prefer complete privacy for such an intimate moment. If unsure, ask yourself: would your partner want to share this moment or savour it alone?",
  },
  {
    question: "How do I handle a home proposal if we have roommates?",
    answer:
      "Coordinate with your roommates in advance. Arrange for them to be out during the proposal and celebration. If that's not possible, have the proposal in your bedroom and decorate just that space. Most roommates will be happy to help if asked in advance.",
  },
  {
    question: "What if my partner is too tired or stressed for the proposal?",
    answer:
      "Choose a day when your partner is likely to be relaxed — a weekend, a day off, or after a good night's sleep. If they arrive home stressed, consider postponing. A proposal should feel joyful, not forced. The right moment will come naturally.",
  },
  {
    question: "How do I capture the proposal on camera without being obvious?",
    answer:
      "Set up a camera on a tripod in advance, positioned to capture the main area where you'll propose. Use a wide-angle lens to ensure good framing. Pretend you're taking a selfie or a photo of the room. A hidden camera or smartphone with a voice-activated recorder can also work.",
  },
  {
    question: "What should I wear for a home proposal?",
    answer:
      "Dress as you would for a special date at home — smart casual or slightly dressed up. Avoid overly casual clothes like pyjamas or gym wear. Choose something that makes you feel confident but comfortable. If your partner is coming home unsuspecting, ensure your outfit doesn't look suspiciously formal.",
  },
  {
    question: "How do I propose at home if I have kids?",
    answer:
      "Home proposals with children present can be beautiful and inclusive. You can involve children in the setup, have them present the ring, or have them hold a sign. Alternatively, arrange for the kids to be with a sitter for the evening and reveal the news to them afterwards.",
  },
  {
    question: "What if the ring doesn't fit?",
    answer:
      "This is common and nothing to worry about. Most jewellers offer free resizing within a certain period. Focus on the emotional moment — the ring can be adjusted later. You can even make a fun story out of it and turn the resizing into a shared errand.",
  },
  {
    question: "Can I propose at home during a holiday?",
    answer:
      "Holiday home proposals can be extra special because the home is already decorated. Christmas lights, Easter decorations or birthday banners provide natural ambience. However, consider whether you want the proposal memory tied to a holiday forever — some couples love this, while others prefer a neutral date.",
  },
  {
    question: "How do I follow up after a home proposal?",
    answer:
      "After they say yes, spend time together celebrating — whether that's a champagne toast, a special dinner, or simply cuddling on the sofa. Call family and friends if you want to share the news. Take photos together with the ring. Consider writing down your feelings about the moment while it's fresh.",
  },
  {
    question: "What are the most common mistakes in home proposals?",
    answer:
      "The most common mistakes include: overdecorating so the space feels cluttered, forgetting to test the lighting beforehand, not hiding the ring securely, choosing a time when your partner is tired or stressed, and not having a backup plan if something goes wrong (like the candles not lighting or the balloons deflating).",
  },
  {
    question: "Is a home proposal less special than a destination proposal?",
    answer:
      "Not at all. A home proposal can be even more meaningful because it happens in the space where your relationship lives. Home proposals are often more personal, less stressful and more focused on the emotional connection than the setting. Many couples say their home proposal felt more authentic and true to their relationship.",
  },
  {
    question: "How do I make a home proposal feel like a special event?",
    answer:
      "Transform the space with lighting (fairy lights, candles), add meaningful decorations (photos, flowers), create a special playlist of your songs, prepare a celebratory drink or meal, and dress up slightly to mark the occasion. The combination of these elements will make an ordinary evening feel extraordinary.",
  },
  {
    question: "Should I propose before or after a home-cooked meal?",
    answer:
      "Both approaches work well. Proposing before the meal means you can celebrate throughout dinner. Proposing after the meal builds anticipation and allows you to enjoy the dinner without nerves. Proposing during dessert (with the ring hidden in or near the dessert) offers a middle ground that combines both benefits.",
  },
];

const tocItems = [
  { id: "quick-answer", label: "Quick Answer" },
  { id: "why-home", label: "Why Home Proposals" },
  { id: "proposal-ideas", label: "50+ Proposal Ideas" },
  { id: "decoration-guide", label: "Decoration Guide" },
  { id: "planning-timeline", label: "Planning Timeline" },
  { id: "budget-guide", label: "Budget Guide" },
  { id: "speech-examples", label: "Speech Examples" },
  { id: "checklist", label: "Checklist" },
  { id: "mistakes", label: "Mistakes to Avoid" },
  { id: "faq", label: "FAQs" },
  { id: "related", label: "Related Guides" },
];

const internalLinks = [
  { href: "/proposal-ideas", label: "All Proposal Ideas" },
  { href: "/proposal-ideas/home-decoration-proposal", label: "Home Decoration Proposal" },
  { href: "/proposal-ideas/candlelight-dinner-proposal", label: "Candlelight Dinner Proposal" },
  { href: "/proposal-ideas/fairy-light-balcony-proposal", label: "Fairy Light Balcony Proposal" },
  { href: "/proposal-ideas/surprise-ring-box-proposal", label: "Surprise Ring Box Proposal" },
  { href: "/date-ideas/at-home-date-ideas", label: "At Home Date Ideas" },
  { href: "/gifts/proposal-gifts", label: "Proposal Gifts" },
  { href: "/love-letters/proposal-love-letters", label: "Proposal Love Letters" },
  { href: "/messages/proposal-messages", label: "Proposal Messages" },
  { href: "/quotes/love-proposal-quotes", label: "Love Proposal Quotes" },
];

const categoryLabels: Record<string, string> = {
  "Living Room": "Living Room Proposals",
  "Bedroom": "Bedroom Proposals",
  "Balcony": "Balcony & Terrace Proposals",
  "Terrace": "Balcony & Terrace Proposals",
  "Kitchen": "Kitchen Proposals",
  "Dining Room": "Dining Room Proposals",
  "Bathroom": "Bathroom Proposals",
  "Entrance": "Entrance & Hallway Proposals",
  "Study": "Study Proposals",
  "Garden": "Garden & Backyard Proposals",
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

export default function MarriageProposalIdeasAtHomePage() {
  const groupedIdeas = groupByCategory(proposalIdeasList);
  const categoryOrder = [
    "Living Room",
    "Bedroom",
    "Balcony",
    "Terrace",
    "Kitchen",
    "Dining Room",
    "Entrance",
    "Bathroom",
    "Study",
    "Garden",
  ];

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Marriage Proposal Ideas at Home: 50+ Ways to Pop the Question",
    description:
      "Discover 50+ creative marriage proposal ideas at home. From romantic bedroom setups to surprise living room proposals — find the perfect way to say 'Will you marry me?'",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984904/resized_point3d-commercial-imaging-ltd-oxeCZrodz78-unsplash_h1oobz.webp",
    author: { "@type": "Person", name: "LoveVerse Editorial Team", url: "https://www.myloveverse.com/authors/loveverse-editorial-team" },
    publisher: { "@type": "Organization", name: "LoveVerse", url: "https://www.myloveverse.com", logo: "https://www.myloveverse.com/logo.png" },
    datePublished: "2026-01-15",
    dateModified: "2026-07-23",
    mainEntityOfPage: CANONICAL_URL,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" },
      { "@type": "ListItem", position: 2, name: "Proposal Ideas", item: "https://www.myloveverse.com/proposal-ideas" },
      { "@type": "ListItem", position: 3, name: "Marriage Proposal Ideas at Home", item: CANONICAL_URL },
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
    name: "How To Plan a Marriage Proposal at Home",
    description: "Step-by-step guide to planning a memorable home proposal.",
    step: [
      { "@type": "HowToStep", position: 1, name: "Choose Your Room", text: "Select the room that feels most meaningful." },
      { "@type": "HowToStep", position: 2, name: "Select Your Idea", text: "Pick from 50+ proposal ideas based on budget and style." },
      { "@type": "HowToStep", position: 3, name: "Gather Decorations", text: "Collect fairy lights, candles, flowers and personal items." },
      { "@type": "HowToStep", position: 4, name: "Plan the Setup", text: "Set up decorations while your partner is away." },
      { "@type": "HowToStep", position: 5, name: "Prepare Your Speech", text: "Write heartfelt words from your relationship." },
      { "@type": "HowToStep", position: 6, name: "Capture the Moment", text: "Set up a camera or hire a hidden photographer." },
      { "@type": "HowToStep", position: 7, name: "Propose and Celebrate", text: "Pop the question and enjoy your engagement together." },
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "50+ Marriage Proposal Ideas at Home",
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
    name: "Marriage Proposal Ideas at Home: 50+ Ways to Pop the Question",
    description:
      "Discover 50+ creative marriage proposal ideas at home. From romantic bedroom setups to surprise living room proposals.",
    url: CANONICAL_URL,
    breadcrumb: { "@type": "BreadcrumbList", itemListElement: breadcrumbSchema.itemListElement },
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
            <li className="text-[#B76E79] font-medium truncate max-w-[250px]" aria-current="page">
              Marriage Proposal Ideas at Home
            </li>
          </ol>
        </nav>

        {/* ===== HERO ===== */}
        <div className="relative h-[320px] sm:h-[400px] lg:h-[460px] overflow-hidden bg-[#F6EEE7]" aria-labelledby="hero-heading">
          <SmartImage
            src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984904/resized_point3d-commercial-imaging-ltd-oxeCZrodz78-unsplash_h1oobz.webp"
            alt="Romantic home proposal setup with candles and fairy lights"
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
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className="text-yellow-400 fill-yellow-400" aria-hidden="true" />
                  ))}
                  <span className="ml-1">Trusted by couples</span>
                </span>
                <span className="text-white/30" aria-hidden="true">|</span>
                <span>200+ Proposal Ideas</span>
                <span className="text-white/30" aria-hidden="true">|</span>
                <span>Updated 2026</span>
              </div>
              <div className="inline-flex items-center gap-2 border border-white/20 rounded-full px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/60">
                <Heart size={10} aria-hidden="true" />
                LoveVerse Editorial Premium
              </div>
              <h1 id="hero-heading" className="font-['Playfair_Display'] mt-5 text-[30px] sm:text-[42px] lg:text-[52px] font-bold leading-[1.05] tracking-[-0.02em] text-white">
                Marriage Proposal Ideas at Home
              </h1>
              <p className="font-['Poppins'] mt-3 max-w-[600px] mx-auto text-[14px] leading-[1.7] text-white/50">
                50+ creative ways to ask the most important question without leaving your home. From candlelit living rooms to bedroom surprises, find the perfect idea for your love story.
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
                What is the Best Marriage Proposal at Home?
              </h2>
              <div className="mt-6 space-y-6 text-[17px] leading-[1.95] text-[#4a4a4a]">
                <p>
                  The best marriage proposal at home is one that feels authentic to your relationship. Whether you transform your living room with candles and fairy lights, create a romantic breakfast in bed, or simply get down on one knee during an ordinary evening — the most important ingredient is sincerity, not spectacle.
                </p>
                <p>
                  Home proposals have skyrocketed in popularity because they offer privacy, personalisation and total control over every detail. You can create a magical setting for a fraction of the cost of a restaurant or destination proposal, and the comfort of being in your own space helps both you and your partner feel relaxed and present.
                </p>
                <p>
                  This guide covers 50+ creative proposal ideas at home, with detailed breakdowns for each — including budget, difficulty, time needed, decoration suggestions, photography tips and upgrade ideas. Whether your budget is $0 or $500, there is a home proposal idea here for you.
                </p>
              </div>
            </section>

            {/* ===== WHY HOME PROPOSALS ===== */}
            <section id="why-home" className="mt-20" aria-labelledby="why-home-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Why Home Proposals Work
              </p>
              <h2 id="why-home-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Why Proposing at Home is a Beautiful Choice
              </h2>
              <div className="mt-6 space-y-6 text-[17px] leading-[1.95] text-[#4a4a4a]">
                <p>
                  There is a common misconception that a proposal needs to happen somewhere grand — a mountaintop, a fancy restaurant, or a faraway beach. But some of the most memorable proposals happen right at home, in the space where your relationship lives and breathes every day.
                </p>
                <p>
                  <strong>Privacy matters.</strong> At home, you control everything. No strangers watching, no restaurant staff hovering, no unexpected interruptions. You can be fully yourselves — crying, laughing, dancing, celebrating — without feeling self-conscious. This privacy allows the moment to be raw, real and completely yours.
                </p>
                <p>
                  <strong>Personalisation is limitless.</strong> Your home is filled with memories. That corner of the sofa where you binge-watched entire series together. The kitchen counter where you shared midnight snacks. The balcony where you watched sunsets. By proposing at home, you weave the proposal into the fabric of your shared life, making it inherently personal.
                </p>
                <p>
                  <strong>Cost is controllable.</strong> A restaurant proposal often costs hundreds of dollars before you even add the ring. A destination proposal can run into thousands. A home proposal can be as simple or elaborate as your budget allows — from a heartfelt knee-drop costing nothing to a full room transformation for a few hundred dollars.
                </p>
                <p>
                  <strong>Comfort reduces nerves.</strong> Proposing is nerve-wracking for most people. Being in a familiar environment where you feel safe and comfortable can significantly reduce anxiety. You can focus on the words you're saying and the person you're saying them to, rather than worrying about the setting or logistics.
                </p>
                <p>
                  <strong>The memory stays with the space.</strong> After a home proposal, every time you walk into that room, you'll remember the moment. The living room becomes more than a living room — it becomes where your forever began. That emotional connection to your home space is a gift that keeps giving.
                </p>
              </div>
              {/* Why trust box */}
              <div className="mt-8 rounded-xl border border-[#B76E79]/20 bg-[#B76E79]/5 p-6">
                <p className="text-[14px] leading-[1.8] text-[#4a4a4a]">
                  <strong>Why this matters:</strong> According to relationship experts, couples who prioritise personal, meaningful proposal settings report higher satisfaction with the engagement experience compared to those who focus on elaborate or expensive venues. Home proposals consistently rank among the most cherished proposal styles in couples surveys.
                </p>
              </div>
            </section>

            {/* ===== 50+ PROPOSAL IDEAS ===== */}
            <section id="proposal-ideas" className="mt-24" aria-labelledby="ideas-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Proposal Ideas
              </p>
              <h2 id="ideas-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                50+ Marriage Proposal Ideas at Home
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Browse through our curated collection of home proposal ideas, organised by room. Each idea includes budget, difficulty, time needed, decoration suggestions, pros, cons, photography tips and upgrade ideas to help you choose the perfect approach.
              </p>

              {categoryOrder.map((category) => {
                const ideas = groupedIdeas[category];
                if (!ideas || ideas.length === 0) return null;
                return (
                  <div key={category} className="mt-16">
                    <h3 id={`cat-${category.toLowerCase().replace(/\s+/g, "-")}`} className="font-['Playfair_Display'] text-[24px] sm:text-[28px] font-bold text-[#171717] border-b border-[#B76E79]/20 pb-4">
                      {categoryLabels[category] || `${category} Proposals`}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.7] text-[#4a4a4a]/70">
                      {category === "Living Room" && "The living room offers the most space and flexibility for decorations, lighting and creative setups."}
                      {category === "Bedroom" && "The bedroom provides the ultimate privacy for an intimate, personal proposal moment."}
                      {category === "Balcony" && "Balconies blend the comfort of home with fresh air and natural views — perfect for evening proposals under string lights."}
                      {category === "Terrace" && "Terraces offer more space than a balcony, allowing for dining setups, lounge areas and stargazing proposals."}
                      {category === "Kitchen" && "The kitchen is where many couples spend quality time together — cooking, talking and building a life."}
                      {category === "Dining Room" && "The dining room naturally lends itself to elegant candlelit dinners and celebratory meals."}
                      {category === "Entrance" && "Entrance and hallway proposals create dramatic reveals as your partner walks through the door."}
                      {category === "Bathroom" && "The bathroom can be transformed into a luxurious spa setting for a relaxing, intimate proposal."}
                      {category === "Study" && "A study or home office proposal feels personal and quiet — ideal for introspective couples."}
                      {category === "Garden" && "A garden or backyard brings nature into your home proposal with fresh air and natural beauty."}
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
                              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/70 mb-2">Upgrade Ideas</p>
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
                How to Decorate Your Home for a Proposal
              </h2>
              <div className="mt-6 space-y-6 text-[17px] leading-[1.95] text-[#4a4a4a]">
                <p>
                  Decorating your home for a proposal doesn't require a professional event planner. With a few thoughtful elements, you can transform any room into a romantic setting that feels both special and authentic. The key is to enhance the space without overwhelming it — the decoration should support the moment, not dominate it.
                </p>
              </div>

              <div className="mt-10 space-y-8">
                {[
                  {
                    title: "Lighting Sets the Mood",
                    items: [
                      "Fairy lights are the most versatile home proposal decoration — they add warmth, magic and instant romance to any room",
                      "Candles create soft, flickering light that flatters faces and creates an intimate atmosphere. Use LED candles if open flames are a concern",
                      "Dim your overhead lights and rely on ambient lighting sources for a cosy, cinematic feel",
                      "String lights along walls, ceilings, headboards or balcony railings for a starry-night effect",
                    ],
                  },
                  {
                    title: "Flowers and Petals",
                    items: [
                      "Rose petals create a classic romantic pathway or bed decoration. Use real petals for authenticity or high-quality silk for longevity",
                      "A bouquet or vase of fresh flowers adds elegance and natural beauty. Choose your partner's favourite blooms",
                      "Floral arches or wall installations create a stunning focal point for the proposal moment",
                      "Single stems placed in small bottles along a path can be an elegant, minimalist decoration",
                    ],
                  },
                  {
                    title: "Personal Touches",
                    items: [
                      "Photos from your relationship tell your story and make the space feel uniquely yours",
                      "Handwritten notes scattered around the room add intimacy and thoughtfulness",
                      "Mementos from your journey together — ticket stubs, souvenirs, gifts — create a nostalgic atmosphere",
                      "A playlist of your songs playing softly in the background adds an audio layer to the experience",
                    ],
                  },
                  {
                    title: "Balloons and Banners",
                    items: [
                      "Helium balloons add a playful, celebratory feel. Use them in clusters or as a ceiling canopy",
                      "A 'Will you marry me?' banner or letter sign creates an obvious focal point",
                      "Balloon arches framing doorways create a dramatic entrance to the proposal space",
                      "Heart-shaped balloons add an instantly romantic touch",
                    ],
                  },
                  {
                    title: "Tablescapes",
                    items: [
                      "If your proposal involves dining, the table setting is crucial. Use a tablecloth, charger plates, glassware and napkins for an elevated look",
                      "A centrepiece of flowers and candles anchors the table visually",
                      "Personalised menu cards or place settings add a thoughtful detail",
                      "Champagne flutes or wine glasses ready for the celebration toast",
                    ],
                  },
                  {
                    title: "Decoration Don'ts",
                    items: [
                      "Don't overcrowd the space — choose 2-3 focal elements rather than covering every surface",
                      "Don't use scented candles or flowers with overpowering fragrances — keep scents subtle",
                      "Don't forget to test your lighting setup the night before — how it looks in your head may differ from reality",
                      "Don't use decorations that block movement or create a tripping hazard",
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
                Your Home Proposal Planning Timeline
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Planning a home proposal is simpler than a venue-based proposal, but it still benefits from a clear timeline. Here's a suggested schedule to ensure everything comes together smoothly.
              </p>

              <div className="mt-10 space-y-0">
                {[
                  { week: "2-4 Weeks Before", tasks: ["Choose your proposal idea from this guide", "Purchase the ring and confirm sizing", "Order any custom items (custom puzzle, fortune cookies, neon sign)", "Enlist a friend for photography or setup help if needed"] },
                  { week: "1 Week Before", tasks: ["Buy decorations (fairy lights, candles, flowers, balloons)", "Test your lighting setup in the room you'll use", "Write your proposal speech and practice aloud", "Confirm your partner's schedule for the proposal day", "Set up a backup plan in case of unexpected events"] },
                  { week: "1 Day Before", tasks: ["Clean and prepare the room thoroughly", "Charge all electronic devices (camera, speakers, lights)", "Check the weather if using a balcony or garden", "Charge your phone and camera batteries", "Set up any decorations that won't wilt or deflate"] },
                  { week: "Proposal Day", tasks: ["Set up remaining decorations while partner is away", "Position your hidden camera or photographer", "Place the ring in your pocket or final location", "Take a deep breath and trust your plan", "When the moment feels right — propose!"] },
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
                Home Proposal Budget Breakdown
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                One of the greatest advantages of a home proposal is cost control. Here's what you can expect to spend at different budget levels.
              </p>

              <div className="mt-10 space-y-4">
                {[
                  { label: "Minimalist", range: "$0 - $50", details: "No decorations, simple knee-drop proposal. Cost is essentially zero. Add a handwritten note or use an existing candle or two." },
                  { label: "Budget Friendly", range: "$50 - $150", details: "Fairy lights, a few candles, rose petals and a small bouquet. Use household items you already own to supplement." },
                  { label: "Mid Range", range: "$150 - $350", details: "Balloons, fresh flowers, a banner or sign, new table linens, a small gift, champagne for the celebration toast." },
                  { label: "Premium", range: "$350 - $600", details: "Custom neon sign, professional flower arrangement, hired photographer, personalised decorations, higher-end dining setup." },
                  { label: "Ultimate", range: "$600+", details: "Full room transformation, professional lighting, videographer, custom furniture or decor purchases that become permanent home additions." },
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
                  <p className="mt-1 text-[16px] font-bold text-[#171717]">$100 - $300</p>
                </div>
                <div className="rounded-lg border border-[#B76E79]/20 bg-[#FFF9F5] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/60">💰 Save Money Tip</p>
                  <p className="mt-1 text-[13px] leading-[1.5] text-[#4a4a4a]">Use decorations you already own. Borrow balloons and lights from friends. Buy flowers a day early and store in water.</p>
                </div>
                <div className="rounded-lg border border-[#B76E79]/20 bg-[#FFF9F5] p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/60">✦ Where to Splurge</p>
                  <p className="mt-1 text-[13px] leading-[1.5] text-[#4a4a4a]">Invest in a hidden photographer. The photos will last forever, while decorations are temporary.</p>
                </div>
              </div>
            </section>

            {/* ===== SPEECH EXAMPLES ===== */}
            <section id="speech-examples" className="mt-24" aria-labelledby="speech-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Proposal Speech Examples
              </p>
              <h2 id="speech-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Marriage Proposal Speech Examples for Home Proposals
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                The right words can make your home proposal unforgettable. Here are four speech styles you can adapt. For more inspiration, explore our{" "}
                <Link href="/quotes/love-proposal-quotes" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">Proposal Quotes collection</Link> and{" "}
                <Link href="/love-letters/proposal-love-letters" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">Proposal Love Letters</Link>.
              </p>

              <div className="mt-10 space-y-4">
                {[
                  {
                    id: "short",
                    label: "Short & Sweet",
                    text: `"I've been thinking about this moment for a long time. I wanted to ask you in the place where we've built our life together — right here, at home. You make every day better just by being in it. I don't need a grand gesture to know that you're the person I want to spend forever with. So, [Name], will you marry me?"`,
                  },
                  {
                    id: "romantic",
                    label: "Romantic",
                    text: `"Do you remember our first night in this home? We sat on the floor because we didn't have furniture yet, and we talked until 3 AM about all the things we wanted to do together. That night, I realised that home isn't a place — it's you. Every laugh we've shared in this room, every meal we've cooked in that kitchen, every quiet Sunday morning — they've all convinced me that I want a lifetime of ordinary days with you. I want to come home to you forever. Will you marry me?"`,
                  },
                  {
                    id: "emotional",
                    label: "Emotional",
                    text: `"I've written this speech a dozen times, but now that you're here, none of those words seem good enough. So I'll just say what's true: you changed my life. Before you, I didn't know what it felt like to be truly seen and loved. You've been my safe place through everything — the hard days, the celebrations, the boring Tuesday nights that somehow became my favourite memories. I want to spend the rest of my life making sure you feel as loved as you've made me feel. [Name], will you make me the happiest person in the world and marry me?"`,
                  },
                  {
                    id: "playful",
                    label: "Playful",
                    text: `"So here's the thing — I decorated our home, which means I clearly had too much time on my hands while you were out. But honestly, I couldn't think of a better way to spend my time than planning how to ask the best question I'll ever ask. You're my favourite person to binge-watch shows with, my favourite cooking partner, my favourite voice to hear at the end of a long day. I love our life together, and I want to officially make it forever. What do you say — want to keep doing this marriage thing with me?"`,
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
                Complete Home Proposal Checklist
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Use this checklist to make sure nothing is missed. Print it out or save it to your phone as you plan your home proposal.
              </p>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {[
                  "Choose your proposal idea from this guide",
                  "Purchase or confirm the ring is ready",
                  "Know your partner's ring size",
                  "Choose the room for the proposal",
                  "Select a date and time",
                  "Confirm your partner's schedule",
                  "Buy decorations (fairy lights, candles, flowers, balloons)",
                  "Test lighting setup the night before",
                  'Write and practice your proposal speech',
                  "Arrange for a hidden photographer or camera setup",
                  "Prepare a celebration drink or meal",
                  "Set up decorations while partner is away",
                  "Hide the ring securely until the moment",
                  'Create a "Marry Me?" playlist of your songs',
                  "Have a backup plan for weather (if outdoors)",
                  "Tell close friends or family if desired",
                  "Plan what you'll do after they say yes",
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
                Common Home Proposal Mistakes — and How to Avoid Them
              </h2>

              <div className="mt-10 space-y-6">
                {[
                  {
                    mistake: "Overdecorating the Space",
                    fix: "Choose 2-3 focal elements rather than covering every surface. A room packed with decorations feels cluttered, not romantic. Let the space breathe.",
                  },
                  {
                    mistake: "Forgetting to Test Lighting",
                    fix: "Check your lighting setup the night before at the same time of day you'll propose. Fairy lights may look different than expected in your actual room lighting.",
                  },
                  {
                    mistake: "Not Hiding the Ring Securely",
                    fix: "Keep the ring on your person (zipped pocket) until the moment. Storing it in a visible location risks discovery. Never leave it in a jacket hanging on a chair.",
                  },
                  {
                    mistake: "Choosing the Wrong Time",
                    fix: "Pick a time when your partner is relaxed and well-rested. Avoid proposing when they're tired from work, hungry, stressed or in a hurry.",
                  },
                  {
                    mistake: "Making the Speech Too Long",
                    fix: "Keep your speech between 1-3 minutes. Longer speeches can feel overwhelming. Focus on what's in your heart, not on covering every memory.",
                  },
                  {
                    mistake: "Not Having a Backup Plan",
                    fix: "If you're proposing on a balcony or garden, have an indoor backup. If candles won't light, have fairy lights ready. If your partner comes home early, have a cover story.",
                  },
                  {
                    mistake: "Skipping Photography Arrangements",
                    fix: "You'll want to remember this moment forever. Even if you can't afford a photographer, set up a phone or camera on a tripod. The photos will be priceless.",
                  },
                  {
                    mistake: "Proposing When Your Partner is Distracted",
                    fix: "Make sure your partner's full attention is on you. Turn off the TV, put phones away, and create a moment of connection before you begin speaking.",
                  },
                  {
                    mistake: "Forgetting the Celebration",
                    fix: "Plan something to do after they say yes — champagne, a special meal, a call to family. The moment after the proposal is just as important as the proposal itself.",
                  },
                  {
                    mistake: "Neglecting Cleanup",
                    fix: "Rose petals stain carpets. Candles leave wax. Balloons deflate. Have a cleanup plan so your engagement isn't followed by hours of scrubbing. Better yet, prepare cleanup supplies in advance.",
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

            {/* ===== FAQ ===== */}
            <section id="faq" className="mt-24" aria-labelledby="faq-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Frequently Asked Questions
              </p>
              <h2 id="faq-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Everything Couples Ask About Home Proposals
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
                  More Proposal Ideas and Inspiration
                </h2>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {[
                  { href: "/proposal-ideas/home-decoration-proposal", label: "Home Decoration Proposal" },
                  { href: "/proposal-ideas/candlelight-dinner-proposal", label: "Candlelight Dinner Proposal" },
                  { href: "/proposal-ideas/fairy-light-balcony-proposal", label: "Fairy Light Balcony Proposal" },
                  { href: "/proposal-ideas", label: "All Proposal Ideas" },
                  { href: "/date-ideas/at-home-date-ideas", label: "At Home Date Ideas" },
                  { href: "/gifts/proposal-gifts", label: "Proposal Gifts" },
                  { href: "/love-letters/proposal-love-letters", label: "Proposal Love Letters" },
                  { href: "/messages/proposal-messages", label: "Proposal Messages" },
                  { href: "/quotes/love-proposal-quotes", label: "Proposal Quotes" },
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
              <span className="block italic text-[#B76E79]">Your Perfect Home Proposal?</span>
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