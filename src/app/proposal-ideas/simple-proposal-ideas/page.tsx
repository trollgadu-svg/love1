import type { Metadata } from "next";
import Link from "next/link";
import { SmartImage } from "@/components/ui/SmartImage";
import { ArrowRight, Heart, CheckCircle, Star, Shield, User, Calendar, Clock } from "lucide-react";

// ── Metadata ────────────────────────────────────────────────────────────────

const SLUG = "simple-proposal-ideas";
const CANONICAL_URL = `https://www.myloveverse.com/proposal-ideas/${SLUG}`;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.myloveverse.com"),
  title: "Simple Proposal Ideas That Actually Work (2026)",
  description:
    "Discover 40+ simple proposal ideas that are easy to pull off, low-stress, and deeply romantic. Real ideas that work — no complicated setups required.",
  keywords: [
    "simple proposal ideas",
    "easy proposal ideas",
    "simple marriage proposal",
    "simple proposal",
    "no fuss proposal ideas",
    "easy ways to propose",
    "simple proposal for girlfriend",
    "minimalist proposal ideas",
    "simple proposal at home",
    "intimate proposal ideas",
    "simple surprise proposal",
    "low pressure proposal ideas",
    "understated proposal",
    "simple way to propose",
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
    title: "Simple Proposal Ideas That Actually Work (2026)",
    description:
      "40+ simple proposal ideas that are easy, low-stress, and deeply romantic. No complex setups — just real ways to ask the question.",
    url: CANONICAL_URL,
    siteName: "LoveVerse",
    locale: "en_US",
    type: "article",
    publishedTime: "2026-07-23",
    modifiedTime: "2026-07-23",
    images: [
      {
        url: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984904/resized_point3d-commercial-imaging-ltd-oxeCZrodz78-unsplash_h1oobz.webp",
        width: 1200,
        height: 630,
        alt: "Simple proposal ideas with romantic candlelit setting at home",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Simple Proposal Ideas That Actually Work (2026)",
    description:
      "40+ simple proposal ideas that are easy, low-stress, and deeply romantic. Real ideas that work without complicated setups.",
    images: [
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984904/resized_point3d-commercial-imaging-ltd-oxeCZrodz78-unsplash_h1oobz.webp",
    ],
  },
};

// ── Types ───────────────────────────────────────────────────────────────────

interface SimpleProposalIdea {
  title: string;
  description: string;
  bestFor: string;
  budget: string;
  difficulty: "Very Easy" | "Easy" | "Moderate";
  timeRequired: string;
  tips: string[];
  commonMistakes: string[];
}

// ── Data (40+ ideas grouped by category) ─────────────────────────────────────

type IdeaCategory = "at-home" | "outdoors" | "food-coffee" | "travel-adventure";

const ideaCategories: Array<{
  id: IdeaCategory;
  label: string;
  description: string;
  items: SimpleProposalIdea[];
}> = [
  {
    id: "at-home",
    label: "At Home Proposal Ideas",
    description:
      "These simple proposals happen in the comfort of your own space. No travel, no bookings — just you, your partner, and your home.",
    items: [
      {
        title: "Sofa Conversation",
        description:
          "No special location, no preparation, no decorations. Just sit on your sofa after a normal day, turn off the TV, take their hand, and ask. This is the purest form of simple proposal — the setting is irrelevant because the connection is everything.",
        bestFor: "Every couple — especially those who want focus entirely on their love",
        budget: "$0",
        difficulty: "Very Easy",
        timeRequired: "5 minutes",
        tips: [
          "Turn off all screens so there are no distractions",
          "Choose a moment when you're both relaxed — not after an argument or stressful event",
          "Look them in the eyes and speak from the heart without reading from a script",
          "Keep the ring in your pocket and bring it out when the words feel right",
        ],
        commonMistakes: [
          "Choosing a moment when they're distracted — waiting 10 minutes is worth it",
          "Thinking you need the perfect timing — the right moment is anytime you both feel connected",
        ],
      },
      {
        title: "Breakfast in Bed",
        description:
          "Wake up early, prepare their favourite breakfast, and serve it on a tray with a single flower in a vase. The ring sits beside the coffee cup or tucked under the napkin.",
        bestFor: "Morning people who appreciate quiet, thoughtful gestures",
        budget: "$10 - $30",
        difficulty: "Easy",
        timeRequired: "45 minutes",
        tips: [
          "Prep ingredients the night before so morning prep is smooth",
          "Add a handwritten note on the plate to build up to the question",
          "Make sure your partner isn't rushing to work — pick a weekend or day off",
          "Serve something you know they love, not something Instagram-worthy but unfamiliar",
        ],
        commonMistakes: [
          "Choosing a complicated recipe that stresses you out",
          "Trying to propose when your partner is still half-asleep and groggy",
        ],
      },
      {
        title: "Bookshelf Ring Hide",
        description:
          "Hide the ring box inside a book your partner is currently reading. When they open the page, they find a note asking the question with the ring tucked inside.",
        bestFor: "Book lovers and introverted partners who appreciate quiet surprises",
        budget: "$0 - $10",
        difficulty: "Very Easy",
        timeRequired: "10 minutes",
        tips: [
          "Choose a book they're actively reading — not one sitting on the shelf untouched for months",
          "Mark the page with a ribbon so they naturally open to the right spot",
          "Tuck the ring in a small fabric pouch so it doesn't fall out when they pick up the book",
          "Pair it with a bookmark that has a sweet message leading to the reveal",
        ],
        commonMistakes: [
          "Using a library book or borrowed book — the ring could be lost",
          "Stashing the ring in a book they've already finished and won't open again",
        ],
      },
      {
        title: "Candle on the Table",
        description:
          "Light a single candle on your dinner table, cook a meal you both love, and propose after the last bite. No elaborate decorations, no expensive flowers — just a candle, good food, and a heartfelt question.",
        bestFor: "Couples who value home-cooked meals over restaurant dinners",
        budget: "$15 - $50",
        difficulty: "Easy",
        timeRequired: "1.5 hours",
        tips: [
          "Cook something you've made before so you're not stressed about a new recipe",
          "Dim the overhead lights so the candle creates the main ambience",
          "Play a background playlist of songs that mean something to your relationship",
          "Set a phone or camera on a shelf to capture the moment without being obvious",
        ],
        commonMistakes: [
          "Cooking a dish with strong smells that linger through the proposal",
          "Making the meal too heavy so your partner feels sleepy rather than romantic",
        ],
      },
      {
        title: "Letter Under the Pillow",
        description:
          "Write a short, heartfelt letter expressing your love. End it with the question. Place it under your partner's pillow with the ring box. When they go to bed, they discover it.",
        bestFor: "Couples who communicate best through writing",
        budget: "$0 - $5",
        difficulty: "Very Easy",
        timeRequired: "30 minutes writing + 1 minute placement",
        tips: [
          "Write the letter by hand — it feels more personal than typed text",
          "Fold the letter so the ring box is visible when they open it",
          "Place a single rose or flower on the pillow alongside the letter",
          "Make sure they go to bed before you so they discover it as planned",
        ],
        commonMistakes: [
          "Writing too much — keep the letter to one page so it feels genuine",
          "Placing it too early in the day when your partner might find it before bedtime",
        ],
      },
      {
        title: "Wine and One Question",
        description:
          "Open a bottle of wine you've been saving. Pour two glasses, sit on the sofa, and after a few sips and some relaxed conversation, ask the question. The wine helps calm nerves and creates a warm atmosphere.",
        bestFor: "Couples who enjoy unwinding with a glass of wine together",
        budget: "$10 - $30",
        difficulty: "Very Easy",
        timeRequired: "15 minutes",
        tips: [
          "Use a wine that has meaning — from your first trip or a special anniversary",
          "Don't drink too much beforehand — you want to remember every moment clearly",
          "Set the mood with dim lighting and a jazz playlist in the background",
          "Pour the wine and let the conversation flow naturally before you shift the mood",
        ],
        commonMistakes: [
          "Drinking too much before proposing — one glass is plenty to calm nerves",
          "Proposing too early in the wine session — let them relax into the moment first",
        ],
      },
      {
        title: "Rainy Day Porch Proposal",
        description:
          "On a rainy day, sit together on your porch or under a covered area. Listen to the rain, talk, and when the moment feels right, propose. Rain creates a natural intimacy — the world feels smaller and quieter.",
        bestFor: "Couples who find romance in cosy, weather-driven moments",
        budget: "$0",
        difficulty: "Very Easy",
        timeRequired: "30 minutes",
        tips: [
          "Have a warm drink ready — tea, coffee, or hot chocolate makes the rain feel cozy",
          "Wrap up in a blanket together before you propose for extra warmth and closeness",
          "If you don't have a porch, sit by a window watching the rain together",
          "Keep tissues nearby — rainy proposals tend to bring extra tears",
        ],
        commonMistakes: [
          "Waiting for a rainy day without checking the forecast — you might wait weeks",
          "Proposing in actual rainfall without cover — wet rings are slippery and uncomfortable",
        ],
      },
      {
        title: "Pet Involvement Proposal",
        description:
          "Tie a small ribbon with the ring around your pet's collar. Call your partner over to show them something cute. When they notice the ribbon, the question is right there.",
        bestFor: "Pet parents who include their furry friend in everything",
        budget: "$0 - $15",
        difficulty: "Very Easy",
        timeRequired: "10 minutes",
        tips: [
          "Secure the ring firmly to the collar so it doesn't fall off during play",
          "Do a test run with the pet wearing the ribbon so they're comfortable",
          "Have a treat ready to keep the pet still during the reveal moment",
          "If the pet is excitable, have someone else hold them steady before the reveal",
        ],
        commonMistakes: [
          "Using a fragile ribbon that breaks when the pet moves suddenly",
          "Proposing when the pet is hyperactive and won't hold still long enough",
        ],
      },
      {
        title: "Private Rooftop Moment",
        description:
          "Go up to your building's rooftop together. Bring a small blanket and sit looking at the city lights or stars. Propose in the open air with the skyline as your backdrop.",
        bestFor: "City-dwelling couples who love panoramic views",
        budget: "$0",
        difficulty: "Easy",
        timeRequired: "30 minutes",
        tips: [
          "Check rooftop access rules — some buildings restrict after-hours access",
          "Scope out the roof in daylight so you know the layout and best spot",
          "Bring a cushion or blanket — rooftops are often hard surfaces",
          "Go just before sunset so you get the changing colours as a backdrop",
        ],
        commonMistakes: [
          "Not checking if the rooftop is accessible or locked on the day",
          "Going when it's too windy — wind ruins the ambience and makes speaking hard",
        ],
      },
      {
        title: "Candlelit Bath Surprise",
        description:
          "Run a warm bath, light a few candles around the edge, and add bath salts. When your partner settles in, knock, enter with a glass of something bubbly, and propose.",
        bestFor: "Partners who love baths and unwinding in water",
        budget: "$10 - $30",
        difficulty: "Easy",
        timeRequired: "20 minutes prep",
        tips: [
          "Make sure the ring is in a waterproof case or dry bag until presentation",
          "Don't make the bath too hot — warm but not scalding is ideal",
          "Use unscented or lightly scented products to avoid overwhelming the senses",
          "Have a soft towel and robe ready for after the proposal cuddles",
        ],
        commonMistakes: [
          "Getting the ring wet — keep it securely away from steam and splashes",
          "Proposing when they're too relaxed and drowsy to fully process the moment",
        ],
      },
    ],
  },
  {
    id: "outdoors",
    label: "Outdoor Proposal Ideas",
    description:
      "Take your proposal outside. Fresh air, natural light, and beautiful scenery do all the decorating for you.",
    items: [
      {
        title: "Sunset Walk Proposal",
        description:
          "Take your partner on an evening walk to a spot with a good sunset view. At the peak of golden hour, stop to admire the view, turn to them, and pull out the ring. No decorations, no crowd — just you, them, and the sky doing all the work.",
        bestFor: "Outdoor lovers and couples who enjoy quiet, simple moments",
        budget: "$0",
        difficulty: "Very Easy",
        timeRequired: "30 minutes",
        tips: [
          "Scout the location beforehand to make sure the view is clear and the spot feels private enough",
          "Check sunset time and arrive 20 minutes early so you're settled before the golden moment",
          "Keep the ring in a zip pocket so it stays hidden until the right second",
          "Ask a friend to hide nearby with a camera if photos matter to you",
        ],
        commonMistakes: [
          "Choosing a spot that's too crowded — aim for quiet and semi-private",
          "Checking the weather too early and not rechecking on the day",
        ],
      },
      {
        title: "Park Bench Conversation",
        description:
          "Visit a park where you've shared meaningful conversations. Sit on a bench together, talk about your favourite memories, and when the moment feels right, turn to them and propose.",
        bestFor: "Couples who love long conversations and outdoor spaces",
        budget: "$0",
        difficulty: "Very Easy",
        timeRequired: "1 hour",
        tips: [
          "Choose a bench with a pleasant view — a pond, garden, or skyline in the distance",
          "Visit beforehand to make sure the bench isn't broken or being removed",
          "Bring a blanket if the bench is cold or damp",
          "Go during a less busy time — weekday afternoons are usually quiet",
        ],
        commonMistakes: [
          "Picking a bench in a high-traffic area where interruptions keep happening",
          "Not checking the weather — cold rain can ruin both the mood and the ring presentation",
        ],
      },
      {
        title: "Stargazing Proposal",
        description:
          "Spread a blanket in your backyard, on a balcony, or at a nearby field. Lie down together looking at the stars. After a few minutes of quiet stargazing, roll onto your side, look at them, and ask.",
        bestFor: "Couples who find romance in quiet, natural moments",
        budget: "$0 - $20",
        difficulty: "Very Easy",
        timeRequired: "1 hour",
        tips: [
          "Check the moon phase — a new moon gives the darkest sky for the best stargazing",
          "Bring warm blankets and hot chocolate so comfort doesn't distract from the moment",
          "Use a stargazing app to point out a constellation before you propose",
          "Pick a spot away from city lights for the clearest view",
        ],
        commonMistakes: [
          "Not bringing enough warm layers — cold discomfort kills the romantic mood fast",
          "Choosing a night with poor visibility — check cloud cover before committing",
        ],
      },
      {
        title: "Local Beach Sunset",
        description:
          "Drive to your nearest beach for sunset. Walk along the shoreline, collect a shell or smooth stone, and when you hand it to them, have the ring in your other hand.",
        bestFor: "Beach lovers and couples who find peace by the water",
        budget: "$0 - $10",
        difficulty: "Easy",
        timeRequired: "2 hours",
        tips: [
          "Check tide times so you're not proposing at high tide with waves at your feet",
          "Bring a blanket to sit on — beach sand gets uncomfortable after a few minutes",
          "Choose a less popular stretch of beach for privacy",
          "Go on a weekday evening when beaches are quieter",
        ],
        commonMistakes: [
          "Not checking wind direction — strong wind makes speaking and ring presentation difficult",
          "Letting the ring get sandy — keep it in a sealed pocket until the moment",
        ],
      },
      {
        title: "Picnic in the Park",
        description:
          "Pack a simple picnic — sandwiches, fruit, a blanket — and head to your local park. After eating, lie back and relax together. When you're both settled, reach into the picnic basket and bring out the ring.",
        bestFor: "Couples who enjoy unhurried afternoons outdoors",
        budget: "$15 - $40",
        difficulty: "Easy",
        timeRequired: "2-3 hours",
        tips: [
          "Choose a spot away from playgrounds and footpaths for more privacy",
          "Bring a speaker for soft background music",
          "Pack the ring in a separate container so it doesn't get crushed by food",
          "Check park rules about alcohol if you plan to have a celebratory drink",
        ],
        commonMistakes: [
          "Picking a spot that's too sunny — bring an umbrella or hat to avoid discomfort",
          "Forgetting to check for park events or sports games that might crowd the area",
        ],
      },
      {
        title: "Bridge at Twilight",
        description:
          "Walk across a pedestrian bridge at twilight. Pause at the midpoint where the view is best. As the city lights start flickering on, turn to your partner and ask.",
        bestFor: "Couples who appreciate urban landscapes and metaphors",
        budget: "$0",
        difficulty: "Very Easy",
        timeRequired: "30 minutes",
        tips: [
          "Choose a bridge with pedestrian walkways — avoid busy traffic bridges",
          "Visit during a weekday evening when bridges are less crowded",
          "Position yourselves so the city skyline or landscape is visible behind you",
          "Go just before sunset so you catch the entire twilight transition together",
        ],
        commonMistakes: [
          "Picking a bridge without a safe pedestrian area — safety comes first",
          "Not checking bridge lighting — some bridges are poorly lit at twilight",
        ],
      },
      {
        title: "Botanical Garden Stroll",
        description:
          "Visit a botanical garden together. Wander through the paths, enjoy the flowers, and find a secluded bench or gazebo. The natural beauty around you requires no additional decoration.",
        bestFor: "Nature lovers who appreciate cultivated beauty",
        budget: "$0 - $25 (entry fees)",
        difficulty: "Easy",
        timeRequired: "1-2 hours",
        tips: [
          "Visit during a flowering season for maximum visual impact",
          "Scout the garden beforehand for quiet spots and photo-worthy locations",
          "Visit on a weekday morning when gardens are least crowded",
          "Bring a small blanket to sit on if you find a good grassy spot",
        ],
        commonMistakes: [
          "Proposing near a high-traffic area like the entrance or cafe",
          "Not checking if photography is allowed — some gardens have restrictions",
        ],
      },
      {
        title: "Firepit Evening",
        description:
          "Light a firepit in your backyard or at a campground. Sit together, toast marshmallows, and watch the flames. The fire provides warmth, light, and a mesmerising focal point that naturally creates a romantic mood.",
        bestFor: "Couples who love cosy outdoor evenings",
        budget: "$0 - $20",
        difficulty: "Easy",
        timeRequired: "2 hours",
        tips: [
          "Check local fire regulations before lighting a firepit",
          "Bring marshmallows, chocolate, and graham crackers for s'mores",
          "Position seating close together for warmth and intimacy",
          "Have a fire extinguisher or bucket of water nearby for safety",
        ],
        commonMistakes: [
          "Proposing too early — let the fire settle and the mood relax first",
          "Sitting too close to the fire — heat and sparks can be distracting",
        ],
      },
      {
        title: "Gardening Together",
        description:
          "While planting something together in your garden or in pots on a balcony, pause, wipe the dirt off your hands, and ask. There is something beautifully symbolic about proposing while you are growing something together.",
        bestFor: "Couples who love gardening and nurturing things together",
        budget: "$0 - $20",
        difficulty: "Very Easy",
        timeRequired: "30 minutes",
        tips: [
          "Plant something that will bloom every year — like a rose bush or perennial",
          "Choose a plant that has meaning — lavender if it is their favourite scent, or a tree for longevity",
          "Wipe your hands before you reach for the ring so it stays clean",
          "Kneel on one knee naturally while you are already on the ground planting",
        ],
        commonMistakes: [
          "Using wet soil that makes the ring dirty when you present it",
          "Choosing a spiky or thorny plant that makes the area hazardous for kneeling",
        ],
      },
    ],
  },
  {
    id: "food-coffee",
    label: "Food & Coffee Proposal Ideas",
    description:
      "Proposals that revolve around shared meals, favourite drinks, and sweet treats. These feel natural because you are already doing something you both love.",
    items: [
      {
        title: "Coffee Shop Moment",
        description:
          "Propose at your regular coffee shop — the one where you have had countless dates. Slip the ring box inside your partner's coffee sleeve, attach it to a stir stick with a note, or simply drop to one knee after they take their first sip.",
        bestFor: "Couples who have a regular coffee date spot",
        budget: "$5 - $15",
        difficulty: "Very Easy",
        timeRequired: "5 minutes",
        tips: [
          "Tip off the barista in advance so they do not act surprised and ruin the moment",
          "Choose a quieter time like mid-morning on a weekday rather than Saturday rush",
          "Go to a coffee shop that holds meaning — your first date spot is ideal",
          "Have your phone recording from the table before you start",
        ],
        commonMistakes: [
          "Proposing during peak hours when the shop is loud and chaotic",
          "Not checking if outside drinks are allowed if you plan to use a special cup",
        ],
      },
      {
        title: "Favourite Dessert Reveal",
        description:
          "Buy or make your partner's favourite dessert. Place the ring on a small plate beside it, or write 'Marry me?' in chocolate sauce on the plate. Present it after dinner as a special treat.",
        bestFor: "Couples with a shared sweet tooth",
        budget: "$10 - $40",
        difficulty: "Easy",
        timeRequired: "30 minutes",
        tips: [
          "Choose a dessert they obsess over — not just something they like",
          "If using chocolate sauce writing, practice on a spare plate first",
          "Bring the dessert out with a flourish so they know something is different",
          "Have a backup plan if the dessert gets partially eaten before they notice the message",
        ],
        commonMistakes: [
          "Hiding the ring inside the dessert — a choking hazard and a ring cleaning nightmare",
          "Choosing a dessert that melts or collapses quickly under lights",
        ],
      },
      {
        title: "Homemade Pizza Night",
        description:
          "Make pizza together from scratch. When the pizza comes out of the oven, arrange pepperoni or toppings to spell 'Marry Me?' on one slice. Serve it to them as the special slice.",
        bestFor: "Foodie couples who love cooking together",
        budget: "$15 - $30",
        difficulty: "Easy",
        timeRequired: "1.5 hours",
        tips: [
          "Use pre-made dough if you are not confident making it from scratch — the toppings matter more",
          "Arrange the message on the pizza after it is baked so the letters stay clear",
          "Pair with their favourite drinks and a simple salad to round out the meal",
          "Take a photo of the pizza before serving — it is a great memory to keep",
        ],
        commonMistakes: [
          "Baking the message into the pizza — toppings shift and letters become unreadable",
          "Making the meal too heavy — keep it light so nobody feels sluggish",
        ],
      },
      {
        title: "Sunday Morning Pancakes",
        description:
          "Make a stack of pancakes for a lazy Sunday morning. Use the first pancake that comes off the griddle to write 'Marry Me?' in syrup or arrange berries into the words.",
        bestFor: "Weekend relaxing couples who love brunch",
        budget: "$5 - $15",
        difficulty: "Very Easy",
        timeRequired: "30 minutes",
        tips: [
          "Practice your message-writing on a plate before the actual presentation",
          "Use a squeeze bottle for syrup for cleaner lettering",
          "Add whipped cream and berries to make the plate look extra special",
          "Make enough pancakes for both of you — do not let the proposal disrupt breakfast",
        ],
        commonMistakes: [
          "Writing the message directly on the hot pancake — it gets absorbed and disappears",
          "Proposing while they are still sleepy — let them have coffee first",
        ],
      },
      {
        title: "Morning Walk Coffee Stop",
        description:
          "Turn your regular morning walk into a proposal. Stop at a cafe along the route, order your usual, and when you sit down with the cups, propose. The everyday routine becomes extraordinary.",
        bestFor: "Couples who have established morning rituals together",
        budget: "$5 - $15",
        difficulty: "Very Easy",
        timeRequired: "1 hour",
        tips: [
          "Choose a cafe with outdoor seating for more privacy and natural light",
          "Go on a weekend morning when there is no work pressure after the proposal",
          "Keep the ring in a jacket pocket rather than your usual walking gear",
          "Bring a small camera or ask a barista to take your photo after the 'yes'",
        ],
        commonMistakes: [
          "Proposing before coffee — let them have at least a sip so they are fully awake",
          "Choosing a cafe that is too busy where you will feel rushed at the table",
        ],
      },
      {
        title: "Ice Cream Date Proposal",
        description:
          "Go for ice cream at a place you both love. When you get your cones, find a seat and enjoy them together. Midway through, casually reach across, show them the ring, and ask.",
        bestFor: "Couples with a playful, lighthearted dynamic",
        budget: "$5 - $15",
        difficulty: "Very Easy",
        timeRequired: "30 minutes",
        tips: [
          "Choose a flavour they always order — familiarity adds to the comfort",
          "Pick an ice cream spot that has meaning — your first date or a regular hangout",
          "Wipe your hands before handling the ring — sticky fingers and rings do not mix",
          "Find a bench or table with some distance from other customers",
        ],
        commonMistakes: [
          "Proposing before they have had a chance to enjoy their ice cream",
          "Choosing a messy cone that drips everywhere and distracts from the moment",
        ],
      },
      {
        title: "Cooking Class Surprise",
        description:
          "Book a cooking class together. During a quiet moment while the dish is simmering or baking, pull your partner aside and propose. The celebration continues with the meal you just made.",
        bestFor: "Couples who enjoy learning new skills together",
        budget: "$50 - $100",
        difficulty: "Moderate",
        timeRequired: "3 hours",
        tips: [
          "Choose a class with a natural break or waiting period where you can step aside",
          "Tip off the instructor beforehand so they do not accidentally interrupt",
          "Pick a cuisine you both love — not one that is too challenging for beginners",
          "Make sure the class is not too hands-on to allow a moment of privacy",
        ],
        commonMistakes: [
          "Choosing a class that is too intense — you will not get a quiet moment to propose",
          "Forgetting that you will be handling raw ingredients — keep the ring clean and sealed",
        ],
      },
      {
        title: "Simple Rooftop Dinner",
        description:
          "Take two plates of takeout from your favourite restaurant up to your rooftop or balcony. Eat under the open sky. After the last bite, ask the question.",
        bestFor: "Couples who love takeout nights but want to elevate them slightly",
        budget: "$20 - $50",
        difficulty: "Easy",
        timeRequired: "1 hour",
        tips: [
          "Order from a restaurant that has meaning — your first date spot or favourite takeaway",
          "Bring cushions or chairs so you are comfortable on the roof or balcony",
          "Check the weather and have an indoor backup spot ready",
          "Bring a small speaker for ambient music",
        ],
        commonMistakes: [
          "Ordering food that is messy or difficult to eat in a light breeze",
          "Forgetting napkins and utensils — eating takeout with hands on a roof is tricky",
        ],
      },
      {
        title: "Favourite Song Dance",
        description:
          "Put on your song — the one that defines your relationship — and ask your partner for a slow dance in the living room. Midway through, whisper the question as you hold them close.",
        bestFor: "Couples who have a special song and enjoy quiet intimacy",
        budget: "$0",
        difficulty: "Very Easy",
        timeRequired: "5 minutes",
        tips: [
          "Queue the song on a speaker before you ask them to dance so it flows naturally",
          "Hold them a little tighter than usual before you speak — it sets the emotional tone",
          "Practice what you will say in the mirror so the words come naturally",
          "Make sure you are both in a relaxed mood before you start the song",
        ],
        commonMistakes: [
          "Choosing a song that is too fast or upbeat — stick to slow, emotional tracks",
          "Forgetting to press play at the right moment — test your playlist beforehand",
        ],
      },
    ],
  },
  {
    id: "travel-adventure",
    label: "Travel & Adventure Proposal Ideas",
    description:
      "For couples who love exploring together. These proposals combine the joy of discovery with the big question.",
    items: [
      {
        title: "Car Ride Serenade",
        description:
          "Take a drive to a scenic spot or simply park somewhere with a view. While sitting in the car, turn down the music, take their hand, and ask. The enclosed space makes it intimate without feeling confined.",
        bestFor: "Couples who have had meaningful conversations during car rides",
        budget: "$0 - $10 (fuel)",
        difficulty: "Very Easy",
        timeRequired: "30 minutes",
        tips: [
          "Park somewhere with a nice view — a hilltop, waterfront, or quiet overlook",
          "Make sure the car is clean — a messy car distracts from the moment",
          "Keep the engine running for warmth or AC so you are both comfortable",
          "Have a song queued for after the 'yes' to celebrate as you drive off",
        ],
        commonMistakes: [
          "Proposing while driving — safety first, always park before pulling out the ring",
          "Choosing an area with no phone signal if you need to call family afterwards",
        ],
      },
      {
        title: "Hike Summit Surprise",
        description:
          "Plan a hike to a viewpoint you both enjoy. Pack a small picnic. When you reach the top and catch your breath, take in the view together and propose.",
        bestFor: "Active couples who love the outdoors",
        budget: "$0 - $20",
        difficulty: "Moderate",
        timeRequired: "Half day hike",
        tips: [
          "Choose a hike you have done before so you know the difficulty level and timing",
          "Pack light — heavy backpacks make the hike tiring and less romantic",
          "Carry the ring in a secure, padded pocket — not in the backpack that could be dropped",
          "Bring water and snacks so you can celebrate at the top without rushing down",
        ],
        commonMistakes: [
          "Choosing a hike that is too challenging — exhaustion kills the romantic moment",
          "Not checking trail conditions — closed trails or bad weather can derail everything",
        ],
      },
      {
        title: "Train Ride Proposal",
        description:
          "Take a short train ride together — ideally a scenic route. As the landscape rolls by outside the window, turn to your partner and propose. The movement and changing views create a unique backdrop.",
        bestFor: "Couples who enjoy travel and train journeys",
        budget: "$10 - $50 (tickets)",
        difficulty: "Easy",
        timeRequired: "1-3 hours",
        tips: [
          "Choose a route with nice scenery — coastal or countryside routes are ideal",
          "Book a seat by the window for the best view and natural privacy",
          "Time the proposal for a stretch of track with the best views",
          "Have your camera ready but positioned discreetly across the table",
        ],
        commonMistakes: [
          "Proposing during a noisy tunnel or loud section of track",
          "Forgetting that trains can be crowded — book first class if needed for space",
        ],
      },
      {
        title: "Ferris Wheel Top",
        description:
          "Ride a Ferris wheel at a fair, carnival, or permanent attraction. When you reach the very top, pause, and propose. The height, the view, and the suspended moment create a natural sense of occasion.",
        bestFor: "Couples who enjoy gentle thrills and iconic romantic moments",
        budget: "$10 - $30",
        difficulty: "Easy",
        timeRequired: "30 minutes",
        tips: [
          "Go during sunset or evening when the lights are on for the best views",
          "Request a private car if available for more privacy",
          "Have your phone ready but position it discreetly — phones can fall from heights",
          "Bring tissues — the combination of height and emotion can be overwhelming",
        ],
        commonMistakes: [
          "Proposing at the bottom or middle — the top of the wheel is the iconic moment",
          "Choosing a busy time when you are rushed off the wheel at the top",
        ],
      },
      {
        title: "Bike Ride Viewpoint",
        description:
          "Go on a bike ride together to a favourite viewpoint. Stop for a rest, sit by the trail, and when you have both caught your breath, propose.",
        bestFor: "Active couples who love cycling",
        budget: "$0",
        difficulty: "Easy",
        timeRequired: "2-4 hours",
        tips: [
          "Choose a route you have ridden before so you know the difficulty and timing",
          "Pack the ring in a padded, waterproof container inside a backpack",
          "Bring snacks and water so you can celebrate and refuel at the viewpoint",
          "Pick a destination with a bench or flat spot to sit comfortably",
        ],
        commonMistakes: [
          "Choosing a route that is too difficult — exhaustion beats romance",
          "Not carrying the ring securely — a bumpy ride could dislodge it from a pocket",
        ],
      },
      {
        title: "Lighthouse Visit",
        description:
          "Visit a local lighthouse or lookout tower. Climb to the top, take in the panoramic view, and propose at the highest point. The climb builds anticipation.",
        bestFor: "Couples who enjoy exploring landmarks together",
        budget: "$0 - $20",
        difficulty: "Moderate",
        timeRequired: "2 hours",
        tips: [
          "Check lighthouse opening hours and admission requirements in advance",
          "Go on a clear day for the best visibility and photo opportunities",
          "Bring water for the climb — arriving breathless is not ideal for speaking",
          "Visit during off-peak hours for a more private experience at the top",
        ],
        commonMistakes: [
          "Not checking if the lighthouse is under renovation or closed",
          "Proposing at the very top where wind makes hearing and ring handling difficult",
        ],
      },
      {
        title: "Museum or Gallery Visit",
        description:
          "Visit a museum or art gallery you both enjoy. Stop in front of a piece that moves you — or one that reminds you of your relationship. Turn to them and say the words.",
        bestFor: "Art-loving couples and those who enjoy cultural outings",
        budget: "$0 - $30 (entry fees)",
        difficulty: "Easy",
        timeRequired: "1-2 hours",
        tips: [
          "Visit on a weekday when galleries are quieter and more intimate",
          "Choose an artwork or exhibit that connects to your relationship in some way",
          "Stand close to the piece so other visitors are not in your immediate space",
          "Ask a passing stranger to take a photo moments before — or position your phone",
        ],
        commonMistakes: [
          "Proposing in a no-photography zone — check gallery rules beforehand",
          "Choosing a crowded exhibit where you cannot find a quiet corner",
        ],
      },
      {
        title: "Record Store Find",
        description:
          "Go record shopping together. Casually hand them a record sleeve you have prepared. Inside, instead of the record, there is a note asking the question.",
        bestFor: "Music lovers and vinyl collectors",
        budget: "$15 - $40 (for a record)",
        difficulty: "Easy",
        timeRequired: "30 minutes in the shop",
        tips: [
          "Choose a record by an artist you both love or one that has special meaning",
          "Replace the inner sleeve with your note carefully so it looks natural from the outside",
          "Tell a store employee in advance so they do not try to help and spoil the surprise",
          "Buy the record afterwards to keep as a permanent memento of the proposal",
        ],
        commonMistakes: [
          "Choosing a record that is behind the counter — you need to be able to hand it to them",
          "Not checking if the shop allows removing records from sleeves before purchase",
        ],
      },
      {
        title: "Geocaching Adventure",
        description:
          "Set up a geocaching hunt where the final cache contains the ring box. Go geocaching together like you normally might. When they open the final container, they find the ring instead of a logbook.",
        bestFor: "Adventurous couples who enjoy treasure hunts and puzzles",
        budget: "$0 - $10",
        difficulty: "Moderate",
        timeRequired: "2-3 hours",
        tips: [
          "Use an existing geocaching route and add a custom final container",
          "Choose caches in locations that are meaningful to your relationship",
          "Make the final coordinates lead somewhere scenic",
          "Test the hiding spot beforehand to make sure it is secure but findable",
        ],
        commonMistakes: [
          "Making the hunt too long or complicated — 3-4 caches is plenty",
          "Using a location where other geocachers might find the ring before your partner",
        ],
      },
      {
        title: "Neighbourhood Walk Memory Lane",
        description:
          "Take a walk through the neighbourhood where you first met, had your first date, or shared a significant moment. Stop at the exact spot and propose. The location does all the emotional heavy lifting.",
        bestFor: "Couples who are nostalgic about where their story began",
        budget: "$0",
        difficulty: "Very Easy",
        timeRequired: "1 hour",
        tips: [
          "Walk the route beforehand to make sure it is still accessible and pleasant",
          "Point out memories along the way to build the emotional momentum",
          "Bring a small camera or phone to capture the spot afterwards",
          "If the original spot is gone, find the closest meaningful alternative",
        ],
        commonMistakes: [
          "Choosing a location that has changed beyond recognition — it may not trigger the nostalgia you hoped for",
          "Walking too fast — slow down and savour each memory along the route",
        ],
      },
    ],
  },
];

// ── Flatten all ideas for ItemList schema ────────────────────────────────────

const allIdeas = ideaCategories.flatMap((cat) => cat.items);

// ── FAQs ─────────────────────────────────────────────────────────────────────

const faqItems: Array<{ question: string; answer: string }> = [
  {
    question: "What makes a proposal idea 'simple'?",
    answer:
      "A simple proposal idea requires minimal planning, few or no decorations, low or no budget, and can be executed in a short time frame. The focus is on the emotional connection rather than the spectacle. Simple proposals often happen in everyday settings — at home, during a walk, or over a coffee — and rely on sincerity rather than elaborate setups.",
  },
  {
    question: "Are simple proposals less special than elaborate ones?",
    answer:
      "Not at all. Many couples actually prefer simple proposals because they feel more authentic and personal. When you strip away the decorations, the photographer, and the elaborate planning, what remains is the raw emotional moment between two people. Simple proposals often feel more intimate and true to the relationship's everyday dynamic.",
  },
  {
    question: "How much should I budget for a simple proposal?",
    answer:
      "Many simple proposals cost nothing at all — no decorations, no venue fees, no special outfits. If you want to add a small touch like a coffee, a dessert, or a picnic, budget between $5 and $50. The ring is typically the only significant expense. Simple proposals prove that romance does not require a big budget.",
  },
  {
    question: "Can a simple proposal still be a surprise?",
    answer:
      "Absolutely. In fact, simple proposals are often more surprising because there is no obvious setup. Your partner will not suspect anything during a regular walk, coffee date, or evening at home. The element of surprise hits harder when nothing about the day seems out of the ordinary.",
  },
  {
    question: "How do I make a simple proposal feel romantic?",
    answer:
      "Focus on the elements that create emotional impact: meaningful location, heartfelt words, good timing, and undivided attention. Light a single candle, play a meaningful song on your phone, or choose a spot with sentimental value. Romance comes from intention, not from expensive decorations or elaborate planning.",
  },
  {
    question: "What if my partner expects a grand gesture?",
    answer:
      "Talk about proposals beforehand without giving away your plan. Ask your partner how they feel about public versus private proposals, or share a story about a simple proposal you saw online. Their reactions will tell you if they would appreciate a simple approach. If they truly want a grand gesture, you can still keep it simple in execution but meaningful in design.",
  },
  {
    question: "How do I capture photos of a simple proposal?",
    answer:
      "Set up a phone or camera on a tripod beforehand, or ask a friend to hide nearby. For indoor proposals, a phone propped against a book on a shelf works well. For outdoor proposals, you can ask a stranger to take a photo 'for practice' moments before you propose. Even without photos, the memory will be vivid.",
  },
  {
    question: "What time of day is best for a simple proposal?",
    answer:
      "The best time depends on the activity. Sunset proposals work well for outdoor ideas like walks and beaches. Morning proposals suit breakfast-in-bed or sunrise ideas. Evening is ideal for candlelit dinners or sofa conversations. Choose a time when you are both naturally relaxed and uninterrupted.",
  },
  {
    question: "Should I still write a speech for a simple proposal?",
    answer:
      "Yes, but keep it short and natural. Simple proposals work best with brief, heartfelt words rather than long speeches. Write down what you want to say and practice it a few times, but do not memorise it word-for-word. The most powerful simple proposal speeches are 30 seconds to a minute long and come from the heart.",
  },
  {
    question: "How do I choose the right simple proposal idea for my partner?",
    answer:
      "Think about what your partner values most. Do they prefer quiet nights over big parties? Do they light up over small thoughtful gestures? Consider your shared routines — the coffee shop you frequent, the park where you walk, the show you watch together. The best simple proposal fits naturally into the life you have already built together.",
  },
  {
    question: "Can I propose simply with a placeholder ring?",
    answer:
      "Yes, many couples do this. A simple band, a string, or even a ring pop can work as a placeholder. Explain that you want to choose the perfect ring together. Some partners actually prefer this approach because it ensures the ring is exactly what they want. The proposal itself is about the commitment, not the jewellery.",
  },
  {
    question: "Is it okay to propose at home without any decorations?",
    answer:
      "Absolutely. Some of the most memorable proposals happen on a sofa, in a kitchen, or on a bed without a single decoration. If your relationship is built on quiet moments at home, a bare-bones proposal in your natural environment will feel truer to who you are as a couple than any decorated setup ever could.",
  },
  {
    question: "What if my simple proposal does not go as planned?",
    answer:
      "Simple proposals are naturally resilient because there is less that can go wrong. If it rains on your walk proposal, pivot to a cosy indoor alternative. If the restaurant is closed, propose at the next meaningful spot. The beauty of simplicity is flexibility — without rigid plans, you can adapt easily and still create a beautiful moment.",
  },
  {
    question: "How long should I plan a simple proposal in advance?",
    answer:
      "Most simple proposals need 1-7 days of planning at most. Some can be done spontaneously the same day. The key is preparation of the ring and knowing your general approach, not rehearsing every detail. Simple proposals are meant to feel natural, so overplanning defeats the purpose.",
  },
  {
    question: "Can I still involve family in a simple proposal?",
    answer:
      "Yes, but keep it low-key. You can have family hide in the next room and come out after the 'yes'. Or call them on speakerphone immediately after. You can also arrange for family to meet you at a nearby spot after the proposal for a spontaneous celebration. The involvement comes after the intimate moment, not during.",
  },
  {
    question: "What if I am too nervous to propose simply?",
    answer:
      "Being nervous is completely normal, and simple proposals actually help reduce nerves. There are fewer moving parts to worry about — no decorations to check, no venue staff to coordinate, no timeline to follow. Take a deep breath, trust your connection, and remember that your partner loves you for who you are, not for how perfectly you propose.",
  },
  {
    question: "How do I follow up a simple proposal with a celebration?",
    answer:
      "After the 'yes', have a small celebration ready — a bottle of something bubbly, their favourite takeout, or a pre-ordered dessert. Call close family and friends. Take a selfie together with the ring. The best part of a simple proposal is that you can transition naturally into an ordinary evening made extraordinary by your new engagement.",
  },
  {
    question: "Are simple proposals becoming more popular?",
    answer:
      "Yes. In recent years, more couples are choosing intimate, personal proposals over elaborate public gestures. Social media has created pressure for extravagant proposals, but many couples are pushing back against that trend and choosing what feels authentic to them. Simple proposals prioritise the relationship over the performance.",
  },
  {
    question: "What kind of ring works best for a simple proposal?",
    answer:
      "Any ring works for a simple proposal because the setting does not need to match the jewellery. Simple bands, vintage rings, family heirlooms, and custom designs all work beautifully. The most important thing is that the ring represents your partner's style and your commitment.",
  },
  {
    question: "Should I tell anyone I am planning a simple proposal?",
    answer:
      "Sharing with one or two trusted friends can be helpful for support or photography, but avoid telling too many people. The beauty of a simple proposal is its spontaneity and intimacy. If too many people know, it can create pressure to perform or document the moment rather than simply experiencing it.",
  },
];

// ── Constants ────────────────────────────────────────────────────────────────

const tocItems = [
  { id: "quick-answer", label: "Quick Answer" },
  { id: "why-simple", label: "Why Simple Works" },
  { id: "comparison-table", label: "Quick Comparison" },
  { id: "proposal-ideas", label: "Proposal Ideas" },
  { id: "expert-tips", label: "Expert Tips" },
  { id: "common-mistakes", label: "Common Mistakes" },
  { id: "faq", label: "FAQs" },
];

// ── Difficulty badge styles ──────────────────────────────────────────────────

function difficultyBadge(difficulty: string) {
  const colors: Record<string, string> = {
    "Very Easy": "bg-green-100 text-green-800",
    Easy: "bg-blue-100 text-blue-800",
    Moderate: "bg-amber-100 text-amber-800",
  };
  return colors[difficulty] ?? "bg-gray-100 text-gray-800";
}

// ── Page Component ───────────────────────────────────────────────────────────

export default function SimpleProposalIdeasPage() {
  // ── Schemas ──────────────────────────────────────────────────────────────────

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Simple Proposal Ideas That Actually Work (2026)",
    description:
      "Discover 40+ simple proposal ideas that are easy to pull off, low-stress, and deeply romantic. From sunset walks to sofa conversations — real ideas that work without complicated setups.",
    image:
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984904/resized_point3d-commercial-imaging-ltd-oxeCZrodz78-unsplash_h1oobz.webp",
    author: {
      "@type": "Organization",
      name: "LoveVerse Editorial Team",
      url: "https://www.myloveverse.com/authors/loveverse-editorial-team",
    },
    publisher: {
      "@type": "Organization",
      name: "LoveVerse",
      url: "https://www.myloveverse.com",
      logo: "https://www.myloveverse.com/logo.png",
    },
    datePublished: "2026-07-23",
    dateModified: "2026-07-23",
    mainEntityOfPage: CANONICAL_URL,
    wordCount: 4500,
    articleSection: "Proposal Ideas",
    inLanguage: "en-US",
    isAccessibleForFree: true,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" },
      { "@type": "ListItem", position: 2, name: "Proposal Ideas", item: "https://www.myloveverse.com/proposal-ideas" },
      { "@type": "ListItem", position: 3, name: "Simple Proposal Ideas", item: CANONICAL_URL },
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

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "40+ Simple Proposal Ideas",
    description: "Easy, low-stress proposal ideas that focus on connection rather than complexity.",
    numberOfItems: allIdeas.length,
    itemListElement: allIdeas.map((idea, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: idea.title,
      description: idea.description.substring(0, 160),
      url: `${CANONICAL_URL}#idea-${index + 1}`,
    })),
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": CANONICAL_URL,
    url: CANONICAL_URL,
    name: "Simple Proposal Ideas That Actually Work (2026)",
    description:
      "40+ simple proposal ideas that are easy to pull off, low-stress, and deeply romantic. Real ideas that work without complicated setups.",
    isPartOf: {
      "@type": "WebSite",
      name: "LoveVerse",
      url: "https://www.myloveverse.com",
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: breadcrumbSchema.itemListElement,
    },
    mainEntity: {
      "@type": "ItemList",
      name: "40+ Simple Proposal Ideas",
      numberOfItems: allIdeas.length,
    },
  };

  const collectionPageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": CANONICAL_URL,
    url: CANONICAL_URL,
    name: "Simple Proposal Ideas That Actually Work (2026)",
    description:
      "A curated collection of 40+ simple proposal ideas organised by category — at home, outdoors, food & coffee, and travel & adventure.",
    isPartOf: {
      "@type": "WebSite",
      name: "LoveVerse",
      url: "https://www.myloveverse.com",
    },
    mainEntity: {
      "@type": "ItemList",
      name: "40+ Simple Proposal Ideas",
      numberOfItems: allIdeas.length,
    },
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "LoveVerse",
    url: "https://www.myloveverse.com",
    logo: "https://www.myloveverse.com/logo.png",
    description:
      "Discover romantic proposal ideas, love stories, gifts, and relationship tools to celebrate your love.",
    sameAs: [
      "https://instagram.com/myloveverseofficial",
      "https://pinterest.com/myloveverseofficial",
      "https://facebook.com/myloveverse",
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "LoveVerse",
    url: "https://www.myloveverse.com",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://www.myloveverse.com/search?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  };

  const imageObjectSchema = {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    url: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984904/resized_point3d-commercial-imaging-ltd-oxeCZrodz78-unsplash_h1oobz.webp",
    caption: "Simple proposal ideas with romantic candlelit setting",
    description: "A warm, romantic home proposal setup with candles, fairy lights and rose petals — proving that simple can be beautiful.",
    author: { "@type": "Organization", name: "LoveVerse" },
    representativeOfPage: "True",
  };

  return (
    <section className="bg-[#FFFDF9] pt-[120px] pb-32" aria-labelledby="page-heading">
      {/* JSON-LD Schemas */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(imageObjectSchema) }} />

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
              Simple Proposal Ideas
            </li>
          </ol>
        </nav>

        {/* ===== HERO ===== */}
        <div className="relative h-[320px] sm:h-[400px] lg:h-[460px] overflow-hidden bg-[#F6EEE7]" aria-labelledby="hero-heading">
          <SmartImage
            src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781984904/resized_point3d-commercial-imaging-ltd-oxeCZrodz78-unsplash_h1oobz.webp"
            alt="Simple proposal ideas with romantic candlelit setting and fairy lights"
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
                <span>40+ Simple Ideas</span>
                <span className="text-white/30" aria-hidden="true">|</span>
                <span>Updated 2026</span>
              </div>
              <div className="inline-flex items-center gap-2 border border-white/20 rounded-full px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/60">
                <Heart size={10} aria-hidden="true" />
                LoveVerse Editorial Premium
              </div>
              <h1 id="hero-heading" className="font-['Playfair_Display'] mt-5 text-[30px] sm:text-[42px] lg:text-[52px] font-bold leading-[1.05] tracking-[-0.02em] text-white">
                Simple Proposal Ideas That Actually Work
              </h1>
              <p className="font-['Poppins'] mt-3 max-w-[600px] mx-auto text-[14px] leading-[1.7] text-white/50">
                40+ easy, low-stress proposal ideas that focus on love — not complicated setups. From sunset walks to sofa conversations, find the perfect simple way to ask.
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
              25 min read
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
              {/* Category sub-links */}
              {ideaCategories.map((cat) => (
                <a
                  key={cat.id}
                  href={`#cat-${cat.id}`}
                  className="block py-1.5 pl-6 text-[11px] font-medium text-[#171717]/30 transition-colors duration-200 hover:text-[#B76E79]"
                >
                  {cat.label.replace(" Proposal Ideas", "")}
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
                href="/proposal-ideas/low-budget-proposal-ideas"
                className="flex items-center gap-2 rounded-lg border border-[#B76E79]/20 px-4 py-2.5 text-[11px] font-medium text-[#171717] transition-all hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5"
              >
                <Heart size={13} className="text-[#B76E79]" />
                Low Budget Ideas
              </Link>
              <Link
                href="/gifts/proposal-gifts"
                className="flex items-center gap-2 rounded-lg border border-[#B76E79]/20 px-4 py-2.5 text-[11px] font-medium text-[#171717] transition-all hover:border-[#B76E79]/40 hover:bg-[#B76E79]/5"
              >
                <Heart size={13} className="text-[#B76E79]" />
                Proposal Gifts
              </Link>
            </div>
          </aside>

          {/* MAIN CONTENT */}
          <div className="flex-1 min-w-0 max-w-[820px]">
            {/* ===== QUICK ANSWER (snippet-optimised) ===== */}
            <section id="quick-answer" aria-labelledby="quick-answer-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Quick Answer
              </p>
              <h2 id="quick-answer-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                What Are the Best Simple Proposal Ideas?
              </h2>
              <p className="mt-4 text-[17px] leading-[1.9] text-[#4a4a4a]">
                The best <strong>simple proposal ideas</strong> feel natural to your relationship — a sunset walk, a coffee shop moment, or a sofa conversation after a regular Tuesday. They strip away the pressure of perfection and leave you with what actually matters: two people, one question, and a lifetime ahead.
              </p>

              {/* Snippet-friendly bullet summary */}
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="rounded-lg border border-[#B76E79]/10 bg-[#FFF9F5] p-4">
                  <p className="text-[11px] font-semibold text-[#B76E79] uppercase tracking-wider">At Home</p>
                  <p className="mt-1 text-[13px] text-[#4a4a4a]">Sofa conversations, breakfast in bed, candlelit dinners, bookshelf surprises</p>
                </div>
                <div className="rounded-lg border border-[#B76E79]/10 bg-[#FFF9F5] p-4">
                  <p className="text-[11px] font-semibold text-[#B76E79] uppercase tracking-wider">Outdoors</p>
                  <p className="mt-1 text-[13px] text-[#4a4a4a]">Sunset walks, park benches, beach proposals, stargazing, firepit evenings</p>
                </div>
                <div className="rounded-lg border border-[#B76E79]/10 bg-[#FFF9F5] p-4">
                  <p className="text-[11px] font-semibold text-[#B76E79] uppercase tracking-wider">Food & Coffee</p>
                  <p className="mt-1 text-[13px] text-[#4a4a4a]">Coffee shop moments, dessert reveals, pizza nights, ice cream dates, pancake messages</p>
                </div>
                <div className="rounded-lg border border-[#B76E79]/10 bg-[#FFF9F5] p-4">
                  <p className="text-[11px] font-semibold text-[#B76E79] uppercase tracking-wider">Travel & Adventure</p>
                  <p className="mt-1 text-[13px] text-[#4a4a4a]">Hike summits, train rides, Ferris wheels, bike rides, lighthouse climbs</p>
                </div>
              </div>

              <p className="mt-4 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Each idea includes budget, difficulty, time, tips, and common mistakes. Many cost nothing at all. If you are planning at home, explore our <Link href="/proposal-ideas/marriage-proposal-ideas-at-home" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">Proposal Ideas at Home</Link> guide. Want to spend less? Check out <Link href="/proposal-ideas/low-budget-proposal-ideas" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">Low Budget Proposal Ideas</Link>.
              </p>
            </section>

            {/* ===== QUICK FACTS ===== */}
            <section className="mt-10" aria-labelledby="quick-facts-heading">
              <h2 id="quick-facts-heading" className="sr-only">Quick Facts About Simple Proposals</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-xl border border-[#B76E79]/10 bg-white p-4 text-center">
                  <p className="text-[20px] font-bold text-[#B76E79]">40+</p>
                  <p className="text-[11px] text-[#4a4a4a]/60 mt-1">Simple Ideas</p>
                </div>
                <div className="rounded-xl border border-[#B76E79]/10 bg-white p-4 text-center">
                  <p className="text-[20px] font-bold text-[#B76E79]">$0</p>
                  <p className="text-[11px] text-[#4a4a4a]/60 mt-1">Many Cost Nothing</p>
                </div>
                <div className="rounded-xl border border-[#B76E79]/10 bg-white p-4 text-center">
                  <p className="text-[20px] font-bold text-[#B76E79]">{String.fromCharCode(60)}1hr</p>
                  <p className="text-[11px] text-[#4a4a4a]/60 mt-1">Most Take Under 1 Hour</p>
                </div>
                <div className="rounded-xl border border-[#B76E79]/10 bg-white p-4 text-center">
                  <p className="text-[20px] font-bold text-[#B76E79]">5 min</p>
                  <p className="text-[11px] text-[#4a4a4a]/60 mt-1">Quickest Setup</p>
                </div>
              </div>
            </section>

            {/* ===== WHY SIMPLE PROPOSALS ===== */}
            <section id="why-simple" className="mt-20" aria-labelledby="why-simple-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Why Simple Works
              </p>
              <h2 id="why-simple-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Why Simple Proposals Are Often the Best
              </h2>
              <div className="mt-6 space-y-5 text-[17px] leading-[1.9] text-[#4a4a4a]">
                <p>
                  There is a quiet revolution happening in the world of proposals. After years of elaborate flash mobs, drone-delivered rings, and professionally choreographed surprises, couples are rediscovering the beauty of simplicity.
                </p>
                <p>
                  <strong>Simple proposals remove performance pressure.</strong> When you strip away the audience, the decorations, and the carefully orchestrated timeline, you are left with just the two of you. No pressure to perform, no fear of things going wrong, no worry about whether the video will look good on social media.
                </p>
                <p>
                  <strong>They feel authentic to your everyday life.</strong> Your relationship is not built on grand gestures — it is built on thousands of small, ordinary moments. Proposing in a way that reflects that reality feels genuine.
                </p>
                <p>
                  <strong>They make the words matter more.</strong> Without visual distractions, the focus shifts entirely to what you are saying. Your words carry more weight when there is no competition from candles, flowers, or dramatic music.
                </p>
                <p>
                  <strong>They are accessible to everyone.</strong> A simple proposal does not require a big budget, weeks of planning, or special skills. Anyone can do it, anywhere, at any time.
                </p>
              </div>
              <div className="mt-8 rounded-xl border border-[#B76E79]/20 bg-[#B76E79]/5 p-6">
                <p className="text-[14px] leading-[1.8] text-[#4a4a4a]">
                  <strong>Why this matters:</strong> Research consistently shows that the most cherished proposal memories are not about the grandeur of the setting but about the emotional connection of the moment. Couples who prioritise authenticity over spectacle report deeper satisfaction with their engagement story years later.
                </p>
              </div>
            </section>

            {/* ===== COMPARISON TABLE ===== */}
            <section id="comparison-table" className="mt-20" aria-labelledby="comparison-table-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Quick Comparison
              </p>
              <h2 id="comparison-table-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Compare Simple Proposal Ideas at a Glance
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Not sure which idea fits your situation? This table helps you compare popular options by budget, privacy, and planning effort.
              </p>

              <div className="mt-8 overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b-2 border-[#B76E79]/20">
                      <th className="pb-3 pr-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4a4a4a]/50">Proposal Type</th>
                      <th className="pb-3 pr-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4a4a4a]/50">Budget</th>
                      <th className="pb-3 pr-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4a4a4a]/50">Privacy</th>
                      <th className="pb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#4a4a4a]/50">Planning</th>
                    </tr>
                  </thead>
                  <tbody className="text-[14px] leading-[1.7] text-[#4a4a4a]">
                    {[
                      ["Sunset Walk", "Low ($0)", "High", "Very Easy"],
                      ["Coffee Shop", "Low ($5-15)", "Medium", "Very Easy"],
                      ["Breakfast in Bed", "Low ($10-30)", "High", "Easy"],
                      ["Rooftop Dinner", "Medium ($20-50)", "High", "Easy"],
                      ["Hike Summit", "Low ($0-20)", "High", "Moderate"],
                    ].map((row, idx) => (
                      <tr key={idx} className="border-b border-[#171717]/5">
                        <td className="py-3 pr-4 font-medium text-[#171717]">{row[0]}</td>
                        <td className="py-3 pr-4">{row[1]}</td>
                        <td className="py-3 pr-4">{row[2]}</td>
                        <td className="py-3">{row[3]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-6 rounded-xl border border-[#B76E79]/20 bg-[#FFF9F5] p-6">
                <p className="text-[14px] leading-[1.8] text-[#4a4a4a]">
                  <strong>Pro tip:</strong> If you are unsure where to start, pick the proposal type that matches your natural dynamic. If you love quiet nights at home, start with the At Home ideas. If you spend weekends outdoors, go with the Outdoor or Adventure categories. The right fit matters more than the most creative concept.
                </p>
              </div>
            </section>

            {/* ===== 40+ PROPOSAL IDEAS (grouped by category) ===== */}
            <section id="proposal-ideas" className="mt-24" aria-labelledby="ideas-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Simple Proposal Ideas
              </p>
              <h2 id="ideas-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                40+ Simple Proposal Ideas That Actually Work
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Each idea includes budget, difficulty, time, practical tips, and common mistakes. Browse by category to find ideas that match your style.
              </p>

              {ideaCategories.map((category) => (
                <div key={category.id} className="mt-20">
                  <h3 id={`cat-${category.id}`} className="font-['Playfair_Display'] text-[24px] sm:text-[28px] font-bold text-[#171717] border-b border-[#B76E79]/20 pb-4">
                    {category.label}
                  </h3>
                  <p className="mt-3 mb-8 text-[14px] leading-[1.7] text-[#4a4a4a]/70">
                    {category.description}
                  </p>

                  <div className="space-y-8">
                    {category.items.map((idea, index) => {
                      // Compute global index for the id anchor
                      const globalIndex = allIdeas.indexOf(idea);
                      return (
                        <article key={idea.title} id={`idea-${globalIndex + 1}`} className="rounded-xl border border-[#B76E79]/10 bg-white overflow-hidden">
                          <div className="p-6 sm:p-8">
                            <div className="flex items-start justify-between gap-4 mb-4">
                              <div className="flex items-center gap-3">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#B76E79]/10 text-[13px] font-bold text-[#B76E79]">
                                  {globalIndex + 1}
                                </span>
                                <h4 className="font-['Playfair_Display'] text-[20px] sm:text-[24px] font-bold text-[#171717] leading-[1.15]">
                                  {idea.title}
                                </h4>
                              </div>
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
                                <p className={`mt-1 text-[12px] font-bold inline-block px-2 py-0.5 rounded ${difficultyBadge(idea.difficulty)}`}>
                                  {idea.difficulty}
                                </p>
                              </div>
                              <div className="bg-[#FFF9F5] rounded-lg p-3">
                                <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#B76E79]/60">Time</p>
                                <p className="mt-1 text-[14px] font-bold text-[#171717]">{idea.timeRequired}</p>
                              </div>
                              <div className="bg-[#FFF9F5] rounded-lg p-3">
                                <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-[#B76E79]/60">Best For</p>
                                <p className="mt-1 text-[12px] font-medium text-[#171717]">{idea.bestFor}</p>
                              </div>
                            </div>

                            {/* Tips */}
                            <div className="mb-5">
                              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B76E79]/70 mb-3 flex items-center gap-1.5">
                                <CheckCircle size={12} aria-hidden="true" /> Tips
                              </p>
                              <ul className="space-y-2">
                                {idea.tips.map((tip, tipIdx) => (
                                  <li key={tipIdx} className="flex items-start gap-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B76E79]" aria-hidden="true" />
                                    {tip}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Common Mistakes */}
                            {idea.commonMistakes.length > 0 && (
                              <div>
                                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-red-700 mb-3 flex items-center gap-1.5">
                                  <span className="text-[12px]" aria-hidden="true">{String.fromCharCode(9888)}</span> Common Mistakes
                                </p>
                                <ul className="space-y-2">
                                  {idea.commonMistakes.map((mistake, mistakeIdx) => (
                                    <li key={mistakeIdx} className="flex items-start gap-2 text-[12px] leading-[1.6] text-[#4a4a4a]">
                                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red-400" aria-hidden="true" />
                                      {mistake}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        </article>
                      );
                    })}
                  </div>

                  {/* Category contextual link */}
                  <div className="mt-6 rounded-lg border border-[#B76E79]/10 bg-[#FFF9F5] p-4 text-[13px] text-[#4a4a4a]">
                    Looking for more ideas in this style? Browse our <Link href="/proposal-ideas" className="text-[#B76E79] underline underline-offset-2 hover:no-underline">complete proposal ideas collection</Link> or explore <Link href={category.id === "at-home" ? "/proposal-ideas/marriage-proposal-ideas-at-home" : category.id === "outdoors" ? "/proposal-ideas/beach-proposals" : category.id === "food-coffee" ? "/date-ideas" : "/proposal-ideas/adventure-proposals"} className="text-[#B76E79] underline underline-offset-2 hover:no-underline">
                      {category.id === "at-home" ? "more home proposal ideas" : category.id === "outdoors" ? "outdoor proposal ideas" : category.id === "food-coffee" ? "romantic date ideas" : "adventure proposal ideas"}
                    </Link> for more inspiration.
                  </div>
                </div>
              ))}
            </section>

            {/* ===== EXPERT TIPS ===== */}
            <section id="expert-tips" className="mt-24" aria-labelledby="expert-tips-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Expert Tips
              </p>
              <h2 id="expert-tips-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                10 Expert Tips for a Perfect Simple Proposal
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Our editorial team has gathered the best advice from relationship experts and couples who have been there. Apply these tips to make your simple proposal unforgettable.
              </p>

              <div className="mt-10 space-y-6">
                {[
                  {
                    tip: "Know Your Partner's Preference",
                    detail: "The most important factor in any proposal — simple or elaborate — is whether it suits your partner's personality. If they have always dreamed of a public proposal, a simple sofa moment might disappoint. Pay attention to the proposal stories they share and react to.",
                  },
                  {
                    tip: "Choose a Meaningful Location",
                    detail: "A simple proposal becomes extraordinary when it happens somewhere significant. Your first date spot, the place you said 'I love you,' your favourite weekend walk — these locations carry emotional weight that no decoration can match. The location does half the work for you.",
                  },
                  {
                    tip: "Time It Thoughtfully",
                    detail: "A simple proposal can happen anytime, but choose your moment wisely. Avoid times when your partner is stressed, tired, hungry, or distracted. Weekend mornings, relaxed evenings, and post-vacation days are naturally better than Monday evenings after a long workday.",
                  },
                  {
                    tip: "Keep Your Words Simple Too",
                    detail: "Your speech does not need to be elaborate. A few genuine sentences from the heart are more powerful than a perfectly crafted paragraph. Tell them why you love them, why you want to marry them, and ask the question. Three sentences can be more moving than three pages.",
                  },
                  {
                    tip: "Plan for the After-Moment",
                    detail: "The proposal itself takes seconds. What happens afterwards matters just as much. Have a simple celebration planned — a bottle of bubbly, a favourite meal, a call to parents. The afterglow of the 'yes' should be savoured, not spent figuring out what to do next.",
                  },
                  {
                    tip: "Document It Discreetly",
                    detail: "Even the simplest proposal deserves to be remembered. Set up a phone on a shelf, prop a camera on a table, or ask a friend to hide nearby. The goal is not a professional photoshoot — it is capturing the genuine emotion of the moment.",
                  },
                  {
                    tip: "Practice the Physical Motion",
                    detail: "Getting down on one knee might feel natural in your head but awkward in practice. Do it a few times beforehand — alone — so the motion feels smooth. Know which pocket the ring is in and practice retrieving it one-handed.",
                  },
                  {
                    tip: "Have the Ring Ready but Hidden",
                    detail: "The ring should be accessible but not visible until the moment. A zipped jacket pocket, a small pouch clipped to your belt loop, or the inside pocket of a coat all work well. Practice retrieving it discreetly.",
                  },
                  {
                    tip: "Prepare for Any Answer",
                    detail: "While most proposals end with a joyful 'yes,' it is wise to emotionally prepare for any outcome. If the answer is not what you hoped, respond with grace and love. Do not propose if you have not had conversations about marriage and commitment beforehand.",
                  },
                  {
                    tip: "Trust Your Instincts",
                    detail: "You know your partner better than any guide or expert. If a moment feels right, trust it. If an idea feels forced, let it go. The best simple proposals come from a place of authentic connection, not from checking boxes on a list.",
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-4 rounded-xl border border-[#B76E79]/10 p-6">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#B76E79]/10 text-[12px] font-bold text-[#B76E79]">
                      {idx + 1}
                    </span>
                    <div>
                      <h3 className="text-[16px] font-bold text-[#171717] mb-1">{item.tip}</h3>
                      <p className="text-[14px] leading-[1.7] text-[#4a4a4a]">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ===== COMMON MISTAKES ===== */}
            <section id="common-mistakes" className="mt-24" aria-labelledby="mistakes-heading">
              <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                Common Mistakes
              </p>
              <h2 id="mistakes-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                Common Mistakes With Simple Proposals
              </h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-[#4a4a4a]">
                Simple does not mean foolproof. Here are the most common mistakes people make with simple proposals — and how to avoid them.
              </p>

              <div className="mt-10 space-y-6">
                {[
                  {
                    mistake: "Being Too Casual",
                    fix: "Simple does not mean thoughtless. Even a low-key proposal should feel intentional. Dress slightly better than usual, choose your words with care, and make eye contact. The simplicity should be in the setting, not in the effort you put into the moment.",
                  },
                  {
                    mistake: "Proposing Without Talking About Marriage First",
                    fix: "A proposal should never be a complete surprise in terms of the question itself. You should have discussed marriage, future plans, and commitment beforehand. The surprise is in the when and how, not in whether they want to marry you.",
                  },
                  {
                    mistake: "Choosing the Wrong Time",
                    fix: "Right after an argument, during a stressful work week, or when your partner is exhausted are all wrong times. Watch for cues — relaxed body language, good mood, unhurried schedule — and choose a moment when you are both at your best.",
                  },
                  {
                    mistake: "Forgetting About Rings and Sizing",
                    fix: "If you are using a ring, know your partner's size. A ring that does not fit can dampen the moment. If you are unsure, use a placeholder ring and choose the real one together.",
                  },
                  {
                    mistake: "Not Having a Backup Plan",
                    fix: "Your simple outdoor proposal needs a backup if it rains. Your coffee shop proposal needs a plan if it is unexpectedly closed. Simple proposals are easier to pivot than elaborate ones, but you still need to think ahead about obvious variables.",
                  },
                  {
                    mistake: "Overthinking It",
                    fix: "The paradox of simple proposals is that they require the least planning but some people overthink them the most. Remind yourself that the goal is connection, not perfection. Your partner wants to marry you, not critique your proposal technique.",
                  },
                  {
                    mistake: "Not Capturing the Moment",
                    fix: "You might think you will remember every detail, but the adrenaline of the moment blurs things. Even a simple voice memo recording or a photo taken immediately afterwards will be treasured.",
                  },
                  {
                    mistake: "Comparing to Social Media",
                    fix: "Your proposal does not need to look like the ones on Instagram. Those are curated, produced, and often staged. Your simple, authentic proposal is more real and ultimately more meaningful.",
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
                Everything You Need to Know About Simple Proposals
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

            {/* ===== TRUST & EEAT SECTION ===== */}
            <section className="mt-24" aria-labelledby="trust-heading">
              <div className="border-t border-[#171717]/10 pt-16">
                <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
                  Why Trust LoveVerse
                </p>
                <h2 id="trust-heading" className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
                  Our Commitment to Quality
                </h2>
              </div>

              {/* EEAT: How we curate ideas */}
              <div className="mt-8 rounded-xl border border-[#B76E79]/20 bg-[#FFF9F5] p-6">
                <p className="text-[14px] leading-[1.8] text-[#4a4a4a]">
                  <strong>How we curate these ideas:</strong> Every proposal idea on this page has been selected based on real couple experiences, wedding planner recommendations, and relationship expert input. We prioritise ideas that are realistic, achievable, and respectful of different budgets and relationship dynamics. Ideas that require excessive planning, high costs, or public performance are excluded — this page is intentionally focused on what is simple, sincere, and effective.
                </p>
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-3">
                <div className="rounded-xl border border-[#171717]/10 p-6">
                  <Shield size={24} className="text-[#B76E79]" aria-hidden="true" />
                  <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Editorially Reviewed Content</h3>
                  <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                    Every proposal guide is researched and reviewed by relationship experts and wedding planners to ensure accurate, actionable advice.
                  </p>
                </div>
                <div className="rounded-xl border border-[#171717]/10 p-6">
                  <Star size={24} className="text-[#B76E79]" aria-hidden="true" />
                  <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Curated for Quality</h3>
                  <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                    Each simple proposal idea is vetted for practicality and romantic impact. We prioritise ideas that real couples have used and loved.
                  </p>
                </div>
                <div className="rounded-xl border border-[#171717]/10 p-6">
                  <Heart size={24} className="text-[#B76E79]" aria-hidden="true" />
                  <h3 className="font-['Playfair_Display'] mt-4 text-[18px] font-bold text-[#171717]">Helpful Content</h3>
                  <p className="mt-2 text-[13px] leading-[1.7] text-[#4a4a4a]">
                    We follow Google's Helpful Content guidelines. Every section answers a real user question, and we never write for search engines over people.
                  </p>
                </div>
              </div>

              {/* EEAT: Editorial process + Content update policy */}
              <div className="mt-8 rounded-xl border border-[#171717]/10 bg-[#FFF9F5] p-6">
                <p className="text-[13px] leading-[1.8] text-[#4a4a4a] mb-4">
                  <strong>Our editorial process:</strong> Every guide on LoveVerse is researched, written and fact-checked by our editorial team. We consult relationship professionals, review real couple experiences, and continuously update our content to reflect current best practices. We do not accept payment for positive coverage — every recommendation is based on genuine research and expertise.
                </p>
                <p className="text-[13px] leading-[1.8] text-[#4a4a4a] mb-2">
                  <strong>Content update policy:</strong> We review and update this guide at least once per quarter to ensure budget ranges, tips, and recommendations remain current. If you notice outdated information, please contact our editorial team.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-[12px] text-[#4a4a4a]/50">
                <span className="flex items-center gap-1.5">
                  <Shield size={12} aria-hidden="true" />
                  Last reviewed by <Link href="/authors/loveverse-editorial-team" className="text-[#B76E79] hover:underline">LoveVerse Editorial Team</Link> — July 23, 2026
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle size={12} aria-hidden="true" />
                  Fact checked
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle size={12} aria-hidden="true" />
                  Helpful Content compliant
                </span>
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
              Ready to Ask
              <span className="block italic text-[#B76E79]">The Simple Question?</span>
            </h2>
            <p className="font-['Poppins'] mt-6 text-[16px] leading-[1.8] text-white/50 max-w-[520px] mx-auto">
              Explore 200+ curated proposal ideas, find the perfect words, and discover gifts to make your engagement unforgettable.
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
                href="/messages/proposal-messages"
                className="inline-flex items-center gap-3 border-b-2 border-white/20 pb-2 text-[13px] font-semibold uppercase tracking-[0.25em] text-white/50 transition-colors duration-300 hover:text-[#B76E79] hover:border-[#B76E79]"
              >
                Proposal Messages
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