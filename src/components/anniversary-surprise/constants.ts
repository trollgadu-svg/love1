import type {
  Feature,
  PackagePlan,
  Testimonial,
  ShowcaseTemplate,
  FaqItem,
  TimelineItem,
  GalleryItem,
} from "./types";

export const INSTAGRAM_URL = "https://instagram.com/YOUR_INSTAGRAM_USERNAME";

export const BASE_URL = "https://www.myloveverse.com";

export const ANNI_URL = `${BASE_URL}/anniversary-surprise`;

export const timelineItems: TimelineItem[] = [
  { year: "2019", title: "The First Hello", text: "Two strangers, one crowded café, and a smile that stopped time.", emoji: "☕" },
  { year: "2020", title: "Our First Adventure", text: "A weekend trip that turned into a lifetime of wanderlust together.", emoji: "✈️" },
  { year: "2021", title: "The Question", text: "On a quiet beach at sunset, you asked me to be yours forever.", emoji: "💍" },
  { year: "2022", title: "A Thousand Mornings", text: "Wake-up calls, shared coffees, and love notes on the fridge.", emoji: "🌅" },
  { year: "2023", title: "Stronger Through Storms", text: "Every challenge became another reason we held on tighter.", emoji: "⛈️" },
  { year: "2024", title: "Still Choosing You", text: "Every single day, with every single breath, I choose you.", emoji: "❤️" },
  { year: "2025", title: "Forever Begins", text: "This anniversary — our story, wrapped in light and delivered to your heart.", emoji: "✨" },
];

export const galleryItems: GalleryItem[] = [
  { emoji: "🌹", label: "Rose Garden", gradient: "from-rose-500/30 to-pink-600/20" },
  { emoji: "🌊", label: "Beach Sunset", gradient: "from-orange-400/30 to-rose-500/20" },
  { emoji: "🏔️", label: "Mountain Escape", gradient: "from-indigo-500/30 to-purple-600/20" },
  { emoji: "🎆", label: "New Year Kiss", gradient: "from-amber-400/30 to-pink-500/20" },
  { emoji: "🌧️", label: "Rainy Walks", gradient: "from-sky-500/30 to-indigo-600/20" },
  { emoji: "🍜", label: "First Dinner", gradient: "from-red-500/30 to-orange-500/20" },
];

export const features: Feature[] = [
  { icon: "timer", title: "Countdown Timer", description: "A cinematic countdown that builds anticipation to the exact moment of your anniversary." },
  { icon: "lock", title: "Secret URL", description: "A private link known only to you and your partner — no index, no exposure." },
  { icon: "shield", title: "Password Protection", description: "Optional passcode gate that keeps your intimate memories completely secure." },
  { icon: "palette", title: "Custom Theme", description: "Choose from hand-crafted luxury palettes designed by professional art directors." },
  { icon: "type", title: "Premium Fonts", description: "Elegant typography pairings from Playfair Display to Cormorant Garamond." },
  { icon: "image", title: "Unlimited Photos", description: "Upload as many photos as your love story holds — no limits, ever." },
  { icon: "video", title: "Videos", description: "Embed heartfelt video messages that play at the perfect emotional moment." },
  { icon: "music", title: "Music", description: "Your song, beautifully integrated with a floating glass music player." },
  { icon: "history", title: "Timeline", description: "A memory timeline that walks through every milestone of your journey together." },
  { icon: "book", title: "Interactive Story", description: "Turn your relationship into an immersive, scrollable love story." },
  { icon: "gift", title: "Gift Reveal", description: "A luxury animated gift box that opens to reveal your personal message." },
  { icon: "sparkles", title: "Confetti", description: "Celebratory confetti bursts that fill the screen with joy and color." },
  { icon: "users", title: "Guest Wishes", description: "Collect heartfelt wishes from friends and family, displayed beautifully." },
  { icon: "brush", title: "Custom Colors", description: "Fine-tune every color to match your partner's favorite shades perfectly." },
  { icon: "wand", title: "Premium Animations", description: "Silky Framer Motion animations that make every scroll feel cinematic." },
  { icon: "bolt", title: "Instant Delivery", description: "Your surprise is live the moment you finish — no waiting, no delays." },
  { icon: "server", title: "Fast Hosting", description: "Edge-network hosting that loads your surprise instantly, anywhere on Earth." },
  { icon: "cloud", title: "Cloud Backup", description: "Your memories are safely backed up, so they're never lost." },
  { icon: "smartphone", title: "Mobile Friendly", description: "Pixel-perfect on every phone, from compact to flagship displays." },
  { icon: "tablet", title: "Tablet Optimized", description: "Beautifully balanced layouts for every tablet in between." },
  { icon: "monitor", title: "Desktop Optimized", description: "A breathtaking full-screen experience on desktop and 4K displays." },
  { icon: "search", title: "SEO Friendly", description: "Perfectly structured metadata so your surprise page stays private yet found by you." },
  { icon: "infinity", title: "Lifetime Access", description: "Buy once, keep forever. Your anniversary surprise never expires." },
  { icon: "share", title: "Easy Sharing", description: "Share via WhatsApp, Instagram, SMS, or email with one elegant tap." },
];

export const packages: PackagePlan[] = [
  {
    name: "Starter",
    price: "₹999",
    yearlyPrice: "₹799",
    tagline: "A beautiful beginning",
    features: [
      "Secret URL",
      "Countdown Timer",
      "Photo Gallery (50)",
      "Love Letter",
      "Music Player",
      "Mobile Optimized",
      "Lifetime Access",
    ],
    cta: "Start Your Surprise",
  },
  {
    name: "Premium",
    price: "₹2,499",
    yearlyPrice: "₹1,999",
    tagline: "Our most loved experience",
    highlight: true,
    features: [
      "Everything in Starter",
      "Unlimited Photos",
      "Video Messages",
      "Memory Timeline",
      "Guest Wishes",
      "Password Protection",
      "Custom Theme",
      "Confetti & Fireworks",
      "Premium Fonts",
      "Priority Support",
    ],
    cta: "Create Premium Surprise",
  },
  {
    name: "Luxury",
    price: "₹4,999",
    yearlyPrice: "₹3,999",
    tagline: "The ultimate expression",
    features: [
      "Everything in Premium",
      "Custom Domain",
      "Interactive Story",
      "Advanced Animations",
      "Guest Wishes Unlimited",
      "Custom Colors & Themes",
      "Dedicated Designer",
      "Video Reveal",
      "Cloud Backup Plus",
      "Concierge Support",
    ],
    cta: "Go Luxury",
  },
];

export const comparisonMatrix = [
  { feature: "Secret URL", starter: true, premium: true, luxury: true },
  { feature: "Countdown Timer", starter: true, premium: true, luxury: true },
  { feature: "Photo Gallery", starter: "50", premium: "Unlimited", luxury: "Unlimited" },
  { feature: "Love Letter", starter: true, premium: true, luxury: true },
  { feature: "Music Player", starter: true, premium: true, luxury: true },
  { feature: "Video Messages", starter: false, premium: true, luxury: true },
  { feature: "Memory Timeline", starter: false, premium: true, luxury: true },
  { feature: "Guest Wishes", starter: false, premium: true, luxury: "Unlimited" },
  { feature: "Password Protection", starter: false, premium: true, luxury: true },
  { feature: "Custom Themes", starter: false, premium: true, luxury: true },
  { feature: "Confetti & Fireworks", starter: false, premium: true, luxury: true },
  { feature: "Custom Domain", starter: false, premium: false, luxury: true },
  { feature: "Interactive Story", starter: false, premium: false, luxury: true },
  { feature: "Dedicated Designer", starter: false, premium: false, luxury: true },
  { feature: "Priority Support", starter: false, premium: true, luxury: "Concierge" },
];

export const testimonials: Testimonial[] = [
  {
    name: "Arjun & Meera",
    location: "Mumbai, India",
    quote:
      "She cried for twenty minutes. No gift has ever made my wife feel this seen. The timeline of our ten years together had her in tears before she even reached the letter.",
    rating: 5,
    anniversary: "10th Anniversary",
    emoji: "👫",
    gradient: "from-rose-500/20 to-pink-600/10",
  },
  {
    name: "Daniel & Sofia",
    location: "London, UK",
    quote:
      "We live 4,000 miles apart. This digital anniversary surprise closed the distance in a way a phone call never could. The fireworks at the end felt like she was right beside me.",
    rating: 5,
    anniversary: "Long Distance · 3 Years",
    emoji: "🌍",
    gradient: "from-purple-500/20 to-indigo-600/10",
  },
  {
    name: "Rohan & Ananya",
    location: "Bangalore, India",
    quote:
      "I've bought flowers, jewelry, and fancy dinners. Nothing — absolutely nothing — compares to the look on her face when she opened this surprise. Worth every rupee.",
    rating: 5,
    anniversary: "5th Anniversary",
    emoji: "💍",
    gradient: "from-amber-500/20 to-orange-600/10",
  },
  {
    name: "Kevin & Rachel",
    location: "New York, USA",
    quote:
      "The music player started playing our wedding song and I lost it. This isn't a website. It's a time machine that brought back every important moment of our relationship.",
    rating: 5,
    anniversary: "7th Anniversary",
    emoji: "🎵",
    gradient: "from-sky-500/20 to-blue-600/10",
  },
  {
    name: "Priya & Vikram",
    location: "Delhi, India",
    quote:
      "My husband is not a crier. He cried. The guest wishes from our friends and family were the cherry on top — it felt like our entire world showed up to celebrate us.",
    rating: 5,
    anniversary: "8th Anniversary",
    emoji: "🥂",
    gradient: "from-emerald-500/20 to-teal-600/10",
  },
  {
    name: "Tom & Hannah",
    location: "Sydney, Australia",
    quote:
      "Time zones and distance couldn't stop this. She opened it at midnight her time and called me in tears. This is the most thoughtful gift format I've ever discovered.",
    rating: 5,
    anniversary: "1st Anniversary",
    emoji: "🌏",
    gradient: "from-pink-500/20 to-rose-600/10",
  },
];

export const showcaseTemplates: ShowcaseTemplate[] = [
  {
    id: "romantic",
    name: "Romantic",
    tagline: "Soft blush tones, floating petals, and a heartbeat of warm light.",
    gradient: "from-rose-400/30 via-pink-500/20 to-red-500/10",
    accent: "text-rose-300",
    font: "Playfair Display",
    badges: ["Blush", "Velvet", "Petals"],
  },
  {
    id: "minimal",
    name: "Minimal",
    tagline: "Whisper-quiet elegance. Negative space that lets your words breathe.",
    gradient: "from-slate-400/20 via-white/10 to-gray-500/10",
    accent: "text-slate-200",
    font: "Poppins Light",
    badges: ["Mono", "Airy", "Refined"],
  },
  {
    id: "luxury-gold",
    name: "Luxury Gold",
    tagline: "Champagne shimmer, gold-leaf borders, and regal sophistication.",
    gradient: "from-amber-300/30 via-yellow-500/15 to-orange-600/10",
    accent: "text-amber-300",
    font: "Cormorant Garamond",
    badges: ["Gold", "Champagne", "Royal"],
  },
  {
    id: "modern",
    name: "Modern",
    tagline: "Bold gradients, glassmorphism, and cutting-edge motion design.",
    gradient: "from-violet-500/30 via-purple-600/15 to-fuchsia-500/10",
    accent: "text-violet-300",
    font: "Poppins SemiBold",
    badges: ["Glass", "Bold", "Vibrant"],
  },
  {
    id: "dark",
    name: "Dark Elegance",
    tagline: "Midnight noir with ember accents and a cinematic atmosphere.",
    gradient: "from-zinc-700/30 via-neutral-800/20 to-black/40",
    accent: "text-zinc-200",
    font: "Playfair Display",
    badges: ["Noir", "Cinema", "Ember"],
  },
  {
    id: "floral",
    name: "Floral",
    tagline: "Garden-fresh pastels and delicate botanical illustrations.",
    gradient: "from-green-300/30 via-emerald-400/15 to-teal-500/10",
    accent: "text-emerald-300",
    font: "Cormorant Garamond",
    badges: ["Bloom", "Garden", "Fresh"],
  },
  {
    id: "elegant",
    name: "Elegant",
    tagline: "Pearl whites, soft gold, and a timeless editorial refinement.",
    gradient: "from-orange-200/25 via-yellow-100/10 to-amber-300/10",
    accent: "text-amber-200",
    font: "Playfair Display",
    badges: ["Pearl", "Ivory", "Timeless"],
  },
];

export const faqItems: FaqItem[] = [
  {
    question: "What is an anniversary surprise website?",
    answer:
      "An anniversary surprise website is a personalized digital experience you create for your partner. It combines a countdown timer, love letter, photo gallery, memory timeline, music player, video messages, and a celebratory finale — all delivered through a beautiful private link on your special day. It's the most thoughtful way to celebrate an anniversary in the digital age.",
  },
  {
    question: "How do I create an online anniversary surprise?",
    answer:
      "Creating an online anniversary surprise with LoveVerse takes under 30 minutes. Choose a package, upload your photos and videos, write your love letter, pick a theme and music, preview your creation, then send the private link to your partner. Our intuitive builder handles everything else.",
  },
  {
    question: "Can I create a personalized anniversary website for my husband or wife?",
    answer:
      "Absolutely. Our personalized anniversary websites are crafted for husbands, wives, boyfriends, and girlfriends. Every detail — from the photos to the love letter to the music — is tailored to your unique relationship and your partner's personality.",
  },
  {
    question: "What is a digital anniversary gift?",
    answer:
      "A digital anniversary gift is an online experience you give instead of (or alongside) a physical present. It includes personalized websites, virtual memory books, digital love letters, and interactive celebrations. LoveVerse creates the most premium digital anniversary gifts — experiences your partner will treasure forever.",
  },
  {
    question: "Is the anniversary surprise private and secure?",
    answer:
      "Yes. Your anniversary surprise is protected by a secret URL that only you and your partner know. On Premium and Luxury plans, you can add password protection for an extra layer of security. Your photos and messages are stored with cloud backup and never indexed publicly.",
  },
  {
    question: "How long does it take to build a romantic anniversary surprise?",
    answer:
      "Most couples create their romantic anniversary surprise in 20–30 minutes. The Luxury package includes a dedicated designer who can craft a fully custom experience for you within 24–48 hours.",
  },
  {
    question: "Can I add my own photos and videos?",
    answer:
      "Yes. Starter includes a 50-photo gallery. Premium and Luxury include unlimited photos. Every plan with video support lets you embed heartfelt video messages that play at the perfect moment in the experience.",
  },
  {
    question: "Can I add music to the anniversary surprise?",
    answer:
      "Yes. Every plan includes a beautiful floating music player. Upload your special song or choose from our curated romantic playlists. The music starts at the perfect emotional moment when your partner opens the surprise.",
  },
  {
    question: "What themes are available for the anniversary website?",
    answer:
      "We offer seven hand-crafted themes: Romantic, Minimal, Luxury Gold, Modern, Dark Elegance, Floral, and Elegant. Premium and Luxury plans allow full custom color control, and Luxury includes a dedicated designer for a completely bespoke theme.",
  },
  {
    question: "Can I customize the colors and fonts?",
    answer:
      "Yes. Premium plans include custom colors and premium font selection. You can match the theme to your partner's favorite colors and create a typography pairing that feels exactly right for your love story.",
  },
  {
    question: "How do I share the anniversary surprise with my partner?",
    answer:
      "Once your surprise is ready, you'll receive a secret link. Share it via WhatsApp, SMS, email, Instagram, or any messaging app. The link opens a stunning animated experience on any device — phone, tablet, or desktop.",
  },
  {
    question: "Is the anniversary surprise mobile friendly?",
    answer:
      "Yes. Every anniversary surprise website is meticulously optimized for mobile, tablet, and desktop. Your partner will enjoy the same premium, cinematic experience whether they open it on a phone or a 4K display.",
  },
  {
    question: "Can I include a countdown to the anniversary?",
    answer:
      "Yes. A beautiful animated countdown timer is included in all plans. It counts down to the exact moment of your anniversary, building anticipation before the surprise reveals itself in a burst of celebration.",
  },
  {
    question: "Can I add a memory timeline of our relationship?",
    answer:
      "Yes. Premium and Luxury plans include a cinematic memory timeline that walks through every milestone — from your first meeting to your latest adventure. It's the emotional heart of the experience.",
  },
  {
    question: "Can friends and family leave wishes?",
    answer:
      "Yes. Premium includes guest wishes, and Luxury includes unlimited guest wishes. Friends and family can leave heartfelt messages that appear beautifully on the surprise page — making your partner feel loved by your entire world.",
  },
  {
    question: "What is the video reveal feature?",
    answer:
      "The video reveal is a cinematic placeholder-style moment where your video message plays at the emotional peak of the experience. Luxury includes advanced video reveal placement, letting you control exactly when your message appears.",
  },
  {
    question: "Can I use a custom domain for the anniversary surprise?",
    answer:
      "Yes. The Luxury package includes a custom domain so you can create a truly premium experience like yourlove.loveverse.com or your own domain name.",
  },
  {
    question: "Is this good for long-distance relationships?",
    answer:
      "This is the #1 gift for long-distance couples. Our virtual anniversary surprises close the distance in a way phone calls and texts never can. Your partner feels your presence through the photos, music, and video surprises — no matter how many miles apart you are.",
  },
  {
    question: "What is the best anniversary surprise website?",
    answer:
      "LoveVerse is the best anniversary surprise website because it combines luxury design, emotional storytelling, and deep personalization. Our digital anniversary surprises feel like a premium product — not a template — and couples consistently describe them as the most thoughtful gift they've ever received.",
  },
  {
    question: "How much does a personalized anniversary website cost?",
    answer:
      "Our packages start at ₹999 for Starter, ₹2,499 for Premium, and ₹4,999 for Luxury. Every package includes instant delivery, secure hosting, premium animations, and lifetime access. Given the emotional impact, our customers consistently tell us it's the best money they've ever spent on a gift.",
  },
];

export const stats = [
  { value: "25,000+", label: "Surprises Delivered" },
  { value: "4.9/5", label: "Average Rating" },
  { value: "47", label: "Countries Served" },
  { value: "30 min", label: "Average Build Time" },
];

export const loveReasons = [
  {
    icon: "heart",
    title: "Emotion, Engineered",
    text: "Every animation, every transition, every word placement is designed to trigger one thing: overwhelming love. This isn't a template — it's a cinematic emotional journey.",
  },
  {
    icon: "diamond",
    title: "Luxury, Not Loud",
    text: "Premium design isn't about flash. It's about restraint, elegance, and details you feel but can't name. That's the LoveVerse standard.",
  },
  {
    icon: "clock",
    title: "30 Minutes to Forever",
    text: "Most couples build their surprise in under half an hour. No design skills. No technical knowledge. Just your memories and our craftsmanship.",
  },
  {
    icon: "globe",
    title: "Distance, Defeated",
    text: "4,000 miles apart? No problem. The most powerful love stories are delivered across oceans, time zones, and every barrier geography creates.",
  },
];

export const howItWorks = [
  {
    step: "01",
    title: "Choose Package",
    text: "Select Starter, Premium, or Luxury based on how deep you want to go.",
    emoji: "🎁",
  },
  {
    step: "02",
    title: "Share Memories",
    text: "Upload photos, videos, and the moments that matter most.",
    emoji: "📸",
  },
  {
    step: "03",
    title: "Customize",
    text: "Pick your theme, colors, fonts, and your special song.",
    emoji: "🎨",
  },
  {
    step: "04",
    title: "Preview",
    text: "Experience your surprise exactly as your partner will.",
    emoji: "👀",
  },
  {
    step: "05",
    title: "Delivery",
    text: "Send the secret link at the perfect moment.",
    emoji: "🚀",
  },
  {
    step: "06",
    title: "Celebrate",
    text: "Watch their reaction. Save the tears. Cherish forever.",
    emoji: "🥂",
  },
];

export const trustBadges = [
  "🔒 SSL Secured",
  "⚡ Instant Delivery",
  "💎 Premium Quality",
  "🌍 Global Hosting",
  "♾️ Lifetime Access",
  "💬 24/7 Support",
];