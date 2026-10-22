
import GiftDecisionNotes from "@/components/gifts/GiftDecisionNotes";
import type { Metadata } from 'next';
import Link from 'next/link';
import { SmartImage } from '@/components/ui/SmartImage';
import { GiftFinderBanner } from '@/components/gifts/GiftFinderBanner';

const pageUrl = 'https://www.myloveverse.com/gifts/gifts-for-girlfriend';
const heroImage = 'https://res.cloudinary.com/dsxxjksi2/image/upload/v1781025835/pexels-pecapslight-7413284_vnqbus.jpg';

export const metadata: Metadata = {
  title: 'Best Gifts for Girlfriend: 101 Romantic & Unique Ideas (2026)',
  description: 'Looking for the best gift for your girlfriend? Explore 101 romantic, unique, personalized and thoughtful gift ideas for birthdays, anniversaries, long-distance relationships and every special moment.',
  alternates: { canonical: pageUrl },
  openGraph: {
    title: 'Best Gifts for Girlfriend: 101 Romantic & Unique Ideas (2026)',
    description: 'Explore 101 romantic, unique, personalized and thoughtful gift ideas for birthdays, anniversaries, long-distance relationships and every special moment.',
    url: pageUrl,
    images: [{
      url: heroImage,
      width: 1200,
      height: 630,
      alt: 'Best gifts for girlfriend guide by LoveVerse',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Best Gifts for Girlfriend: 101 Romantic & Unique Ideas (2026)',
    description: 'Explore 101 romantic, unique, personalized and thoughtful gift ideas for every special moment.',
  },
};

const tw = {
  section: 'py-16 px-4 sm:px-6 lg:px-8',
  inner: 'max-w-6xl mx-auto',
  subtitle: 'text-sm uppercase tracking-[0.35em] text-[#C9A96E]/90 mb-4',
  h2: 'text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[#111111]',
  card: 'rounded-[16px] bg-white border border-[#111111]/5 p-5 shadow-sm',
};

type Gift = {
  name: string;
  description: string;
  bestFor: string;
};

type GiftSection = {
  id: string;
  title: string;
  intro: string;
  gifts: Gift[];
};

const GIFT_SECTIONS: GiftSection[] = [
  {
    id: 'romantic',
    title: 'Romantic Gifts for Girlfriend',
    intro: 'Romantic gifts for girlfriend should feel personal, warm, and tied to the story you share. These ideas work well for anniversaries, Valentine moments, proposals, and quiet surprises.',
    gifts: [
      { name: 'Love Letter Collection', description: 'Write a set of heartfelt letters she can open across the year.', bestFor: 'A sentimental girlfriend who keeps meaningful words.' },
      { name: 'Memory Scrapbook', description: 'Build a photo-led timeline with captions, ticket stubs, and tiny notes.', bestFor: 'Anniversaries and long relationships.' },
      { name: 'Couple Star Map', description: 'Print the night sky from the date you met, first said love, or began dating.', bestFor: 'A romantic keepsake for her wall.' },
      { name: 'Preserved Rose Dome', description: 'A long-lasting rose display that feels classic without needing much space.', bestFor: 'Valentine gifts and desk decor.' },
      { name: 'Candlelight Dinner Kit', description: 'Pair candles, a menu, music, and a handwritten invitation for a private dinner.', bestFor: 'Quality-time partners.' },
      { name: 'First-Date Recreation Plan', description: 'Recreate your first date with the same food, playlist, or location details.', bestFor: 'Milestone anniversaries.' },
      { name: 'Promise Ring', description: 'Choose a simple ring that marks commitment without making the moment too heavy.', bestFor: 'Serious relationships.' },
      { name: 'Romantic Picnic Basket', description: 'Pack her favorite snacks, flowers, a soft blanket, and a small keepsake.', bestFor: 'Outdoor dates and simple surprises.' },
      { name: 'Couple Playlist Plaque', description: 'Turn your song into a display piece with a photo and a short message.', bestFor: 'Music-loving girlfriends.' },
      { name: 'Date Night Coupon Book', description: 'Create redeemable coupons for dinners, movie nights, walks, and small favors.', bestFor: 'Fun, ongoing romance.' },
      { name: 'Moon Phase Print', description: 'Show the moon from a meaningful night in your relationship.', bestFor: 'Dreamy bedroom or gallery-wall decor.' },
      { name: 'Message-in-a-Bottle Note', description: 'Place a short love note in a glass bottle for a sweet, old-school surprise.', bestFor: 'A cute romantic gesture.' },
      { name: 'Silk Robe and Letter', description: 'Make a practical luxury gift feel intimate with a note tucked into the pocket.', bestFor: 'Birthdays or self-care evenings.' },
      { name: 'Couples Spa Evening', description: 'Create a calm night with bath salts, oils, tea, and a no-phone rule.', bestFor: 'A girlfriend who needs rest.' },
      { name: 'Sunset Getaway Plan', description: 'Plan a nearby sunset drive, dinner, or one-night stay instead of a complex trip.', bestFor: 'Romance without overplanning.' },
      { name: 'Love Jar of 52 Notes', description: 'Fill a jar with weekly notes, compliments, memories, and tiny future plans.', bestFor: 'A low-cost gift with high meaning.' },
      { name: 'Framed Promise Print', description: 'Frame a short promise, shared quote, or private phrase in a clean design.', bestFor: 'Minimalist romantic decor.' },
    ],
  },
  {
    id: 'personalized',
    title: 'Personalized Gifts for Girlfriend',
    intro: 'Personalized gifts for girlfriend are strongest when the customization adds meaning instead of just adding her name. Use dates, places, photos, initials, handwriting, and shared memories carefully.',
    gifts: [
      { name: 'Engraved Name Necklace', description: 'A daily-wear necklace with her name, initials, or a tiny date engraving.', bestFor: 'Jewelry lovers.' },
      { name: 'Birthstone Bracelet', description: 'A bracelet using her birthstone or both of your birthstones together.', bestFor: 'Personal but wearable style.' },
      { name: 'Custom Portrait Illustration', description: 'Commission or create an illustration from a favorite couple photo.', bestFor: 'A creative keepsake.' },
      { name: 'Personalized Photo Book', description: 'Design a polished book around trips, dates, and ordinary moments she loves.', bestFor: 'A girlfriend who values memories.' },
      { name: 'Coordinates Bracelet', description: 'Engrave coordinates from where you met, proposed, or shared a turning point.', bestFor: 'Subtle, meaningful jewelry.' },
      { name: 'Initial Tote Bag', description: 'Choose a structured tote with her initials for an everyday personal touch.', bestFor: 'College, work, or travel.' },
      { name: 'Custom Perfume Label', description: 'Add a private label or message to a fragrance you already know she likes.', bestFor: 'A polished romantic present.' },
      { name: 'Embroidered Sweatshirt', description: 'Use initials, a tiny date, or a private phrase instead of a loud design.', bestFor: 'Cozy, low-key style.' },
      { name: 'Monogram Jewelry Box', description: 'Give her a tidy place to keep rings, earrings, and daily pieces.', bestFor: 'A practical personalized gift.' },
      { name: 'Custom Phone Case', description: 'Use a tasteful photo, initials, or illustration she would actually carry.', bestFor: 'Everyday use.' },
      { name: 'Name-Engraved Pen', description: 'A clean pen with her name or initials for study, journaling, or work.', bestFor: 'A writer, student, or professional.' },
      { name: 'Custom Map of First Trip', description: 'Frame a map of your first trip or a place you both want to revisit.', bestFor: 'Travel-loving couples.' },
      { name: 'Personalized Makeup Pouch', description: 'A compact pouch with initials and enough structure for daily essentials.', bestFor: 'Beauty and travel routines.' },
      { name: 'Engraved Compact Mirror', description: 'A small mirror with a line only the two of you understand.', bestFor: 'A useful keepsake.' },
      { name: 'Custom Calendar of Dates', description: 'Mark important dates, planned dates, and photo memories across the year.', bestFor: 'A gift that lasts all year.' },
      { name: 'Personalized Recipe Book', description: 'Collect recipes you have cooked together or want to try on date nights.', bestFor: 'Foodies and home cooks.' },
      { name: 'Custom Soundwave Print', description: 'Turn a voice note, proposal line, or your song into simple wall art.', bestFor: 'Modern personalized decor.' },
    ],
  },
  {
    id: 'unique',
    title: 'Unique Gift Ideas for Girlfriend',
    intro: 'Unique gifts for girlfriend should still feel realistic and useful. The best unusual gifts give her a new memory, a new skill, or a surprising object that fits her actual interests.',
    gifts: [
      { name: 'Pottery Class Voucher', description: 'Book a pottery session you can attend together or gift as her solo creative time.', bestFor: 'Creative girlfriends.' },
      { name: 'Indoor Herb Garden Kit', description: 'A small grow kit for basil, mint, rosemary, or herbs she cooks with.', bestFor: 'Home cooks and plant lovers.' },
      { name: 'Mystery Date Envelope Set', description: 'Prepare sealed envelopes for different moods: cozy, fancy, adventurous, or lazy.', bestFor: 'Couples who like surprises.' },
      { name: 'Hand Casting Kit', description: 'Make a sculpture of your hands together as a keepsake.', bestFor: 'Anniversary memories.' },
      { name: 'Stargazing Night Kit', description: 'Pack a blanket, warm drinks, snacks, and a sky map for a quiet night outside.', bestFor: 'Romantic minimalists.' },
      { name: 'Flower Subscription', description: 'Send fresh flowers monthly or seasonally instead of a one-day bouquet.', bestFor: 'A girlfriend who loves fresh spaces.' },
      { name: 'Language Class Experience', description: 'Start a language connected to a dream trip or cultural interest.', bestFor: 'Curious, travel-minded partners.' },
      { name: 'Boutique Staycation', description: 'Book a local hotel or homestay so the gift feels like travel without flights.', bestFor: 'Busy couples.' },
      { name: 'Film Camera Starter Kit', description: 'Give a simple film camera, rolls, and a promise to develop the photos together.', bestFor: 'A vintage-photo lover.' },
      { name: 'Art Workshop Pass', description: 'Choose painting, resin art, perfume making, or another hands-on workshop.', bestFor: 'A girlfriend who enjoys experiences.' },
      { name: 'Adventure Zipline Day', description: 'Book a safe adventure activity if she genuinely likes thrill-based dates.', bestFor: 'An adventurous girlfriend.' },
      { name: 'Custom Puzzle From Photo', description: 'Turn a favorite picture into a puzzle for a slow, cozy date night.', bestFor: 'Home dates and rainy weekends.' },
      { name: 'Scent Discovery Set', description: 'Let her try several scents before choosing one full-size fragrance.', bestFor: 'A perfume lover.' },
      { name: 'Vinyl Record of Her Favorite Album', description: 'Choose an album she already loves and present it with a small note.', bestFor: 'Music fans and collectors.' },
      { name: 'Charm Bar Visit', description: 'Take her to build a bracelet or necklace with charms she chooses herself.', bestFor: 'Interactive jewelry gifts.' },
      { name: 'Tea Tasting Ceremony', description: 'Create or book a tea tasting with small bites and calm presentation.', bestFor: 'A gentle, sensory date.' },
      { name: 'Story-Based Treasure Hunt', description: 'Hide clues tied to real memories and end with the main gift.', bestFor: 'A playful surprise.' },
    ],
  },
  {
    id: 'cute-thoughtful',
    title: 'Cute and Thoughtful Gifts for Girlfriend',
    intro: 'Cute gifts for girlfriend work best when they are small but specific. Thoughtful gifts prove you noticed her routines, comforts, favorite flavors, and tiny wishes.',
    gifts: [
      { name: 'Care Package Box', description: 'Fill a box with snacks, skincare, notes, tea, socks, and one personal keepsake.', bestFor: 'Comfort and encouragement.' },
      { name: 'Mini Polaroid Album', description: 'Print small photos and write one-line captions beside each memory.', bestFor: 'A sweet handmade feel.' },
      { name: 'Cozy Blanket', description: 'Choose a soft blanket in her favorite color or texture.', bestFor: 'A homebody girlfriend.' },
      { name: 'Favorite Snack Hamper', description: 'Collect the exact snacks, chocolates, and drinks she actually reaches for.', bestFor: 'A cute low-pressure gift.' },
      { name: 'Open When Letters', description: 'Write letters for moments like missing you, bad days, exams, or big wins.', bestFor: 'Emotional support.' },
      { name: 'Handmade Bracelet', description: 'Make or choose a simple bracelet with colors or beads that mean something.', bestFor: 'A handmade romantic touch.' },
      { name: 'Tiny Desk Plant', description: 'Pick a hardy plant with a small note about growing together.', bestFor: 'Desk, dorm, or work spaces.' },
      { name: 'Matching Mugs', description: 'Choose mugs that match without feeling too loud or childish.', bestFor: 'Morning routines together.' },
      { name: 'Plush Slipper Set', description: 'Give soft slippers she can use at home every day.', bestFor: 'Comfort-first girlfriends.' },
      { name: 'Breakfast-in-Bed Tray', description: 'Pair a tray with one planned breakfast instead of giving the object alone.', bestFor: 'Weekend romance.' },
      { name: 'Pocket Photo Keychain', description: 'A small keychain with a photo or tiny message she can carry.', bestFor: 'Everyday sentimental value.' },
      { name: 'Bedside Book and Bookmark', description: 'Choose a book she would enjoy and add a handwritten bookmark.', bestFor: 'Readers and quiet evenings.' },
      { name: 'Self-Care Basket', description: 'Combine bath products, tea, candles, and a note encouraging her to rest.', bestFor: 'Stressful weeks.' },
      { name: 'Cozy Movie Night Box', description: 'Pack popcorn, candy, a blanket, and a movie pick for the two of you.', bestFor: 'Simple date nights.' },
      { name: 'Voice Note QR Card', description: 'Link a private voice message from a printed card or small frame.', bestFor: 'A modern sweet surprise.' },
      { name: 'Handwritten Recipe Cards', description: 'Write recipes for her favorite meals or the dishes you want to make together.', bestFor: 'A personal kitchen keepsake.' },
      { name: 'Daily Affirmation Cards', description: 'Create short cards with compliments, reminders, and encouraging notes.', bestFor: 'A girlfriend who loves words.' },
    ],
  },
  {
    id: 'simple-affordable',
    title: 'Simple and Affordable Gifts for Girlfriend',
    intro: 'A simple gift for girlfriend can still feel special when the choice is specific. Keep the budget clear, add a note, and make the presentation feel considered.',
    gifts: [
      { name: 'Single Rose with Letter', description: 'One fresh flower plus a specific letter can feel more meaningful than a generic bouquet.', bestFor: 'Under Rs 500 gestures.' },
      { name: 'Homemade Dessert Box', description: 'Bake or assemble her favorite dessert and package it neatly.', bestFor: 'Food-loving girlfriends.' },
      { name: 'Printed Photo Frame', description: 'Print one great photo instead of leaving it buried on a phone.', bestFor: 'Simple keepsake gifts.' },
      { name: 'DIY Memory Jar', description: 'Write memories, compliments, and date ideas on small folded notes.', bestFor: 'Low-budget romance.' },
      { name: 'Favorite Coffee Date', description: 'Plan a small cafe date and pay attention to the drink she actually likes.', bestFor: 'Everyday connection.' },
      { name: 'Simple Silver Earrings', description: 'A clean pair of earrings can be affordable and easy to wear often.', bestFor: 'Minimal jewelry style.' },
      { name: 'Scented Candle', description: 'Pick a scent that matches her room, season, or favorite mood.', bestFor: 'Home comfort.' },
      { name: 'Handmade Bookmark', description: 'Make a sturdy bookmark with a quote, photo, or tiny inside joke.', bestFor: 'Readers.' },
      { name: 'Couple Keychain', description: 'Choose a small matching keychain with a subtle design.', bestFor: 'Cute everyday reminders.' },
      { name: 'Nail Polish Set', description: 'Choose shades she already wears or mentioned wanting to try.', bestFor: 'Beauty on a budget.' },
      { name: 'Lip Balm Trio', description: 'A set of quality lip balms or tints can be practical and sweet.', bestFor: 'Useful small gifts.' },
      { name: 'Journal with First Page Note', description: 'Write the first page yourself, then leave the rest for her thoughts.', bestFor: 'Writers and students.' },
      { name: 'Cute Hair Accessories', description: 'Pick clips, scrunchies, or pins in colors that match her wardrobe.', bestFor: 'A small daily-use gift.' },
      { name: 'Budget-Friendly Bracelet', description: 'Choose a simple bracelet and add a note about why it reminded you of her.', bestFor: 'Thoughtful affordability.' },
      { name: 'Room Decor Fairy Lights', description: 'Give warm lights for her room, study corner, or photo wall.', bestFor: 'Cozy spaces.' },
      { name: 'Homemade Playlist Card', description: 'Create a playlist and write why each song made the list.', bestFor: 'Music-centered romance.' },
      { name: 'Small Perfume Roller', description: 'Choose a travel-size scent she can keep in her bag.', bestFor: 'Affordable everyday luxury.' },
    ],
  },
  {
    id: 'long-distance',
    title: 'Long-Distance Gifts for Girlfriend',
    intro: 'Long-distance gifts for girlfriend should reduce the feeling of distance. Focus on comfort, rituals, scheduled surprises, and reminders she can use when you are apart.',
    gifts: [
      { name: 'Countdown Calendar', description: 'Mark the days until your next visit with notes or tiny prompts.', bestFor: 'Couples waiting for a reunion.' },
      { name: 'Matching Touch Bracelets', description: 'A connected bracelet can send a small signal when you are thinking of her.', bestFor: 'Tech-friendly long-distance couples.' },
      { name: 'Long-Distance Care Box', description: 'Mail snacks, letters, skincare, photos, and something useful for her week.', bestFor: 'Comfort from far away.' },
      { name: 'Dual Time Zone Watch', description: 'Use a watch or clock setup showing both of your time zones.', bestFor: 'International couples.' },
      { name: 'Custom Video Message', description: 'Record a thoughtful video she can replay when she misses you.', bestFor: 'Personal reassurance.' },
      { name: 'Scheduled Flower Delivery', description: 'Send flowers on a day when she does not expect them.', bestFor: 'Romantic surprise delivery.' },
      { name: 'Shared Journal by Mail', description: 'Write in one journal and mail it back and forth between visits.', bestFor: 'Couples who enjoy slow rituals.' },
      { name: 'Online Date Night Kit', description: 'Prepare snacks, a movie link, questions, and a small activity for the same night.', bestFor: 'Planned virtual dates.' },
      { name: 'Custom Map Connecting Cities', description: 'Frame a map that visually connects both of your locations.', bestFor: 'Distance as part of the story.' },
      { name: 'Pillowcase with Message', description: 'Add a short line she can keep near her when sleeping.', bestFor: 'Comforting bedtime gifts.' },
      { name: 'Digital Photo Frame', description: 'Load it with favorite photos and update it when possible.', bestFor: 'Frequent memory reminders.' },
      { name: 'Surprise Visit Tickets', description: 'When schedules and budgets allow, a planned visit can be the whole gift.', bestFor: 'Major occasions.' },
      { name: 'Voice Recording Keepsake', description: 'Record a goodnight message, poem, or promise in a small keepsake format.', bestFor: 'A personal audio gift.' },
      { name: 'Letters for Each Month Apart', description: 'Prepare dated letters for every month until you meet again.', bestFor: 'Long stretches apart.' },
      { name: 'Matching Hoodies', description: 'Choose comfortable hoodies that feel connected without being too flashy.', bestFor: 'Cozy matching style.' },
      { name: 'Long-Distance Lamp', description: 'A paired lamp can create a simple nightly ritual across distance.', bestFor: 'Couples who like symbolic tech.' },
    ],
  },
];

const ALL_GIFTS = GIFT_SECTIONS.flatMap(section => section.gifts.map(gift => ({ ...gift, category: section.title })));

const GIFT_SECTIONS_WITH_STARTS = GIFT_SECTIONS.map((section, index) => ({
  section,
  startIndex: GIFT_SECTIONS
    .slice(0, index)
    .reduce((total, current) => total + current.gifts.length, 1),
}));

const TOP_FIVE = [
  ALL_GIFTS[0],
  ALL_GIFTS[1],
  ALL_GIFTS[3],
  ALL_GIFTS[17],
  ALL_GIFTS[5],
];

const BUDGETS = [
  { label: 'Under Rs 500', href: '/gifts/under-500', advice: 'Single rose with letter, DIY memory jar, handmade bookmark, playlist card, or printed photo frame.' },
  { label: 'Under Rs 2,000', href: '/gifts/under-2000', advice: 'Care package box, scented candle, small perfume roller, simple earrings, or cozy movie night box.' },
  { label: 'Under Rs 5,000', href: '/gifts/under-5000', advice: 'Personalized jewelry, custom portrait, photo book, flower subscription, or pottery class voucher.' },
  { label: 'Luxury Gifts', href: '/gifts/luxury-romantic-gifts', advice: 'Engraved fine jewelry, boutique staycation, couples spa evening, romantic getaway, or premium fragrance.' },
];

const OCCASIONS = [
  { occasion: 'Birthday', href: '/gifts/birthday-gifts', pick: 'Personalized jewelry, self-care basket, photo book, or an experience built around her interests.' },
  { occasion: 'Anniversary', href: '/gifts/anniversary-gifts', pick: 'Memory scrapbook, star map, first-date recreation, promise ring, or custom map of your first trip.' },
  { occasion: "Valentine's Day", href: '/gifts/valentines-day-gifts', pick: 'Preserved rose dome, love letter collection, candlelight dinner kit, or romantic picnic basket.' },
  { occasion: 'Christmas', href: '/gifts/christmas-gifts', pick: 'Cozy blanket, fragrance, jewelry box, care package, or a polished gift set with a personal note.' },
  { occasion: 'Just Because', href: '/gifts', pick: 'Favorite coffee date, homemade dessert box, single rose, daily affirmation cards, or a tiny desk plant.' },
];

const PERSONALITIES = [
  { type: 'Romantic', gift: 'Love letters, preserved roses, star maps, promise rings, and candlelit experiences.', why: 'She values emotional meaning and presentation.' },
  { type: 'Adventurer', gift: 'Staycations, zipline days, pottery classes, travel maps, and surprise date envelopes.', why: 'She enjoys stories she can live, not just things she can store.' },
  { type: 'Fashion Lover', gift: 'Name necklaces, silk robes, tote bags, earrings, perfume rollers, and charm jewelry.', why: 'She appreciates gifts that match her style and routine.' },
  { type: 'Homebody', gift: 'Cozy blankets, spa baskets, candles, movie night boxes, slippers, and bedside books.', why: 'She likes comfort, calm, and thoughtful everyday details.' },
  { type: 'Foodie', gift: 'Recipe books, dessert boxes, cafe dates, tea tastings, cooking kits, and picnic baskets.', why: 'Food gifts become shared rituals.' },
  { type: 'Sentimental', gift: 'Photo books, memory jars, open-when letters, scrapbooks, framed promises, and voice notes.', why: 'She treasures visible proof that you remember the small things.' },
];

const MISTAKES = [
  { mistake: 'Buying generic gifts', fix: 'Start with her real interests, daily routine, favorite colors, and saved wish-list clues.' },
  { mistake: 'Ignoring her taste', fix: 'Do not choose jewelry, perfume, clothing, or decor in a style she never wears or uses.' },
  { mistake: 'Overspending without thought', fix: 'A specific Rs 500 gift can feel stronger than an expensive present with no personal meaning.' },
  { mistake: 'Last-minute shopping', fix: 'Give yourself time for delivery, personalization, wrapping, and a calm reveal.' },
];

const CHECKLIST = [
  'Set a budget before shopping.',
  'Match the gift to her personality.',
  'Choose something appropriate for the occasion.',
  'Add personalization only when it improves the gift.',
  'Ask whether she will use it, keep it, or experience it.',
  'Include emotional meaning through a note, memory, or reveal.',
  'Check delivery timing for custom and long-distance gifts.',
];

const FAQS = [
  { q: 'What is the best gift for a girlfriend?', a: 'The best gift for a girlfriend is personal to her: something that fits her personality, your shared memories, her interests, and the occasion. Personalized jewelry, a photo book, a romantic experience, or a thoughtful letter can all work well.' },
  { q: 'What are romantic gifts for a girlfriend?', a: 'Romantic gifts include love letters, star maps, preserved roses, candlelight dinner kits, promise rings, memory scrapbooks, and date experiences that feel connected to your relationship.' },
  { q: 'What is a simple gift for a girlfriend?', a: 'A simple gift can be a handwritten letter, one rose, a printed photo frame, a homemade dessert box, a playlist card, or a small piece of jewelry presented with care.' },
  { q: 'What is a unique gift for a girlfriend?', a: 'Unique gifts include pottery classes, hand casting kits, mystery date envelopes, custom puzzles, tea tastings, film camera kits, or a treasure hunt based on your real memories.' },
  { q: 'What is a personalized gift for a girlfriend?', a: 'A personalized gift uses names, initials, dates, locations, photos, handwriting, or voice notes to make the gift specific to her and your relationship.' },
  { q: 'What is a good birthday gift for a girlfriend?', a: 'A good birthday gift for a girlfriend should celebrate who she is. Try personalized jewelry, a self-care basket, a custom photo book, a boutique staycation, or an experience based on her hobbies.' },
  { q: 'What is a good anniversary gift for a girlfriend?', a: 'Good anniversary gifts include a memory scrapbook, couple star map, first-date recreation, custom map, promise ring, or romantic getaway because they connect directly to your relationship story.' },
  { q: 'What is a good gift for a long-distance girlfriend?', a: 'Good long-distance gifts include open-when letters, scheduled flower delivery, a care box, matching hoodies, digital photo frames, countdown calendars, or planned visit tickets when possible.' },
];

const RELATED = [
  { label: 'Gifts For Boyfriend', href: '/gifts/gifts-for-boyfriend' },
  { label: 'Gifts For Husband', href: '/gifts/gifts-for-husband' },
  { label: 'Personalized Romantic Gifts', href: '/gifts/personalized-romantic-gifts' },
  { label: 'Long-Distance Gifts', href: '/gifts/long-distance-gifts' },
  { label: 'Soulmate Gifts', href: '/gifts/soulmate-gifts' },
  { label: 'Proposal Gifts', href: '/gifts/proposal-gifts' },
  { label: 'Anniversary Gifts', href: '/gifts/anniversary-gifts' },
  { label: 'Birthday Gifts', href: '/gifts/birthday-gifts' },
  { label: 'Experience Gifts For Couples', href: '/gifts/experience-gifts-for-couples' },
  { label: 'Romantic Surprise Box Ideas', href: '/gifts/romantic-surprise-box-ideas' },
  { label: 'Luxury Romantic Gifts', href: '/gifts/luxury-romantic-gifts' },
  { label: 'Gifts Under Rs 500', href: '/gifts/under-500' },
  { label: 'Gifts Under Rs 2,000', href: '/gifts/under-2000' },
  { label: 'Gifts Under Rs 5,000', href: '/gifts/under-5000' },
];

const TOC_ITEMS = [
  { label: 'Best Picks', href: '#best-gifts' },
  { label: 'Romantic', href: '#romantic' },
  { label: 'Personalized', href: '#personalized' },
  { label: 'Unique', href: '#unique' },
  { label: 'Thoughtful', href: '#cute-thoughtful' },
  { label: 'Affordable', href: '#simple-affordable' },
  { label: 'Long Distance', href: '#long-distance' },
  { label: 'Budget', href: '#budget' },
  { label: 'Occasion', href: '#occasion' },
  { label: 'FAQs', href: '#faqs' },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': pageUrl,
      name: 'Best Gifts for Girlfriend: 101 Romantic & Unique Ideas (2026)',
      description: metadata.description,
      url: pageUrl,
      breadcrumb: {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myloveverse.com/' },
          { '@type': 'ListItem', position: 2, name: 'Gifts', item: 'https://www.myloveverse.com/gifts' },
          { '@type': 'ListItem', position: 3, name: 'Gifts for Girlfriend', item: pageUrl },
        ],
      },
    },
    {
      '@type': 'Article',
      headline: 'Best Gifts for Girlfriend: 101 Romantic & Unique Ideas (2026)',
      description: metadata.description,
      datePublished: '2026-06-01',
      dateModified: '2026-09-13',
      author: { '@type': 'Organization', name: 'LoveVerse Editorial Team' },
      publisher: {
        '@type': 'Organization',
        name: 'LoveVerse',
        logo: { '@type': 'ImageObject', url: 'https://www.myloveverse.com/logo.png' },
      },
      mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map(faq => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: { '@type': 'Answer', text: faq.a },
      })),
    },
    {
      '@type': 'ItemList',
      name: '101 Gifts for Girlfriend',
      numberOfItems: ALL_GIFTS.length,
      itemListElement: ALL_GIFTS.map((gift, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: gift.name,
        description: gift.description,
      })),
    },
    {
      '@type': 'Organization',
      name: 'LoveVerse',
      url: 'https://www.myloveverse.com',
      logo: 'https://www.myloveverse.com/logo.png',
    },
  ],
};

function GiftSectionBlock({ section, startIndex }: { section: GiftSection; startIndex: number }) {
  return (
    <section id={section.id} className={`${tw.section} bg-white scroll-mt-24`} aria-labelledby={`${section.id}-heading`}>
      <div className={tw.inner}>
        <p className={tw.subtitle}>LOVEVERSE GIFT GUIDE</p>
        <h2 id={`${section.id}-heading`} className={tw.h2}>{section.title}</h2>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#111111]/70">{section.intro}</p>
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {section.gifts.map((gift, index) => (
            <article key={gift.name} className={tw.card}>
              <div className="mb-3 flex items-center justify-between gap-4">
                <span className="text-xs font-bold text-[#C9A96E]">#{startIndex + index}</span>
                <span className="rounded-full bg-[#F8F5EF] px-3 py-1 text-[11px] font-semibold text-[#111111]/55">{gift.bestFor}</span>
              </div>
              <h3 className="text-base font-semibold text-[#111111]">{gift.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#111111]/65">{gift.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function GiftsForGirlfriendPage() {
  return (
    <main className="min-h-screen bg-[#F8F5EF]">
      <nav className="relative z-10 bg-[#111111] px-4 py-3 text-sm text-white/70" aria-label="Breadcrumb">
        <ol className="mx-auto flex max-w-6xl flex-wrap items-center gap-2">
          <li><Link href="/" className="hover:text-[#C9A96E]">Home</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href="/gifts" className="hover:text-[#C9A96E]">Gifts</Link></li>
          <li aria-hidden="true">/</li>
          <li className="text-white" aria-current="page">Gifts for Girlfriend</li>
        </ol>
      </nav>

      <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden px-6 py-16" aria-label="Hero">
        <div className="absolute inset-0">
          <SmartImage src={heroImage} alt="Romantic gifts for girlfriend including jewelry and keepsakes" fill className="object-cover" priority variant="hero" />
          <div className="absolute inset-0 bg-black/65" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />
        </div>
        <div className="relative mx-auto max-w-6xl text-center">
          <span className="text-sm uppercase tracking-[0.45em] text-[#C9A96E]">LOVEVERSE GIFT GUIDE</span>
          <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-[-0.02em] text-white sm:text-5xl lg:text-6xl">
            Best Gifts for Your Girlfriend
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-white/82 sm:text-lg">
            Choosing the best gift for your girlfriend starts with knowing what would make her feel seen. Think about her personality, your relationship stage, the occasion, and the budget that feels comfortable. A new girlfriend may appreciate something sweet and low-pressure, while a long-term partner may treasure a custom keepsake or shared experience. Notice what she uses daily, what she saves online, what she mentions casually, and what kind of romance she enjoys. The right gift does not need to be the most expensive option; it should connect to her interests, your memories, and the moment you are celebrating.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <a href="#best-gifts" className="rounded-full bg-[#C9A96E] px-5 py-2.5 text-sm font-semibold text-[#111111] transition hover:bg-white">Explore 101 Ideas</a>
            <a href="#budget" className="rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20">Shop by Budget</a>
            <a href="#long-distance" className="rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20">Long Distance</a>
          </div>
        </div>
      </section>

      <nav className="sticky top-0 z-50 border-b border-[#111111]/5 bg-white/95 px-4 py-2.5 shadow-sm backdrop-blur-md" aria-label="Page sections">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-4 gap-y-1 text-xs sm:text-sm">
          {TOC_ITEMS.map(item => (
            <a key={item.href} href={item.href} className="whitespace-nowrap font-medium text-[#111111]/60 transition-colors hover:text-[#C9A96E]">{item.label}</a>
          ))}
        </div>
      </nav>

      <section id="answer" className={`${tw.section} bg-white scroll-mt-24`} aria-labelledby="answer-heading">
        <div className={tw.inner}>
          <p className={tw.subtitle}>LOVEVERSE QUICK ANSWER</p>
          <h2 id="answer-heading" className={tw.h2}>What Is the Best Gift for Your Girlfriend?</h2>
          <div className="mt-5 rounded-[20px] border-l-4 border-[#C9A96E] bg-[#F8F5EF] p-5 sm:p-6">
            <p className="text-base leading-relaxed text-[#111111]/80 sm:text-lg">
              <strong className="text-[#111111]">The best gift for your girlfriend reflects her personality, shared memories, interests, and the occasion.</strong>{' '}
              If she is sentimental, choose a love letter collection, memory scrapbook, or personalized jewelry. If she prefers experiences, plan a class, staycation, picnic, or getaway. If you need a simple gift, pair something affordable with a specific handwritten note.
            </p>
          </div>
        </div>
      </section>

      <section id="best-gifts" className={`${tw.section} bg-[#F8F5EF] scroll-mt-24`} aria-labelledby="best-gifts-heading">
        <div className={tw.inner}>
          <p className={tw.subtitle}>LOVEVERSE TOP PICKS</p>
          <h2 id="best-gifts-heading" className={tw.h2}>Best Gifts for Girlfriend</h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#111111]/70">
            Start with these top 5 gift ideas, then scan the full 101-item list by romance, personalization, uniqueness, thoughtful value, affordability, and long-distance needs.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-5">
            {TOP_FIVE.map((gift, index) => (
              <article key={gift.name} className="rounded-[16px] border border-[#111111]/5 bg-white p-4 shadow-sm">
                <span className="text-xs font-bold text-[#C9A96E]">Top {index + 1}</span>
                <h3 className="mt-2 text-sm font-semibold text-[#111111]">{gift.name}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[#111111]/60">{gift.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {GIFT_SECTIONS_WITH_STARTS.map(({ section, startIndex }) => (
        <GiftSectionBlock key={section.id} section={section} startIndex={startIndex} />
      ))}

      <section id="budget" className={`${tw.section} bg-[#F8F5EF] scroll-mt-24`} aria-labelledby="budget-heading">
        <div className={tw.inner}>
          <p className={tw.subtitle}>LOVEVERSE BUDGET GUIDE</p>
          <h2 id="budget-heading" className={tw.h2}>Gifts for Girlfriend by Budget</h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#111111]/70">
            The right budget depends on your relationship stage and occasion. Use the price range as a filter, then choose the most personal idea inside it.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {BUDGETS.map(row => (
              <Link key={row.href} href={row.href} className="block rounded-[16px] border border-[#111111]/5 bg-white p-5 transition hover:border-[#C9A96E]/30 hover:shadow-md">
                <h3 className="text-base font-semibold text-[#111111]">{row.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#111111]/65">{row.advice}</p>
                <span className="mt-4 inline-block text-xs font-semibold text-[#C9A96E]">Browse guide</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="occasion" className={`${tw.section} bg-white scroll-mt-24`} aria-labelledby="occasion-heading">
        <div className={tw.inner}>
          <p className={tw.subtitle}>LOVEVERSE OCCASIONS</p>
          <h2 id="occasion-heading" className={tw.h2}>Gifts for Girlfriend by Occasion</h2>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full border-collapse text-sm" aria-label="Gifts for girlfriend by occasion">
              <thead>
                <tr className="border-b-2 border-[#C9A96E]/30">
                  <th className="p-3 text-left font-semibold text-[#111111]">Occasion</th>
                  <th className="p-3 text-left font-semibold text-[#111111]">Best direction</th>
                  <th className="p-3 text-right font-semibold text-[#111111]">Guide</th>
                </tr>
              </thead>
              <tbody>
                {OCCASIONS.map((row, index) => (
                  <tr key={row.occasion} className={`border-b border-[#111111]/5 ${index % 2 === 0 ? 'bg-[#F8F5EF]' : 'bg-white'}`}>
                    <td className="p-3 font-medium text-[#111111]">{row.occasion}</td>
                    <td className="p-3 text-[#111111]/70">{row.pick}</td>
                    <td className="p-3 text-right"><Link href={row.href} className="text-xs font-semibold text-[#C9A96E] hover:underline">Read</Link></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section id="personality" className={`${tw.section} bg-[#F8F5EF] scroll-mt-24`} aria-labelledby="personality-heading">
        <div className={tw.inner}>
          <p className={tw.subtitle}>LOVEVERSE PERSONALITY</p>
          <h2 id="personality-heading" className={tw.h2}>Gifts for Different Girlfriend Personalities</h2>
          <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {PERSONALITIES.map(item => (
              <article key={item.type} className={tw.card}>
                <h3 className="text-base font-semibold text-[#111111]">{item.type}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#111111]/70">{item.gift}</p>
                <p className="mt-3 text-xs font-medium text-[#111111]/55">{item.why}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="advice" className={`${tw.section} bg-[#111111] text-white scroll-mt-24`} aria-labelledby="advice-heading">
        <div className={tw.inner}>
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[#C9A96E]/90">LOVEVERSE PRACTICAL ADVICE</p>
          <h2 id="advice-heading" className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">How to Choose the Right Gift for Your Girlfriend</h2>
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-[16px] border border-white/10 bg-white/[0.04] p-5">
              <h3 className="text-lg font-semibold text-[#C9A96E]">A practical way to decide</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                Write down the occasion, budget, her current routine, and the type of affection she responds to most. Then choose one gift that fits her personality and add one personal layer: a note, memory, date plan, photo, engraving, or careful reveal. This keeps the gift useful without losing emotional meaning.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/70">
                For broader inspiration, compare ideas from our <Link href="/gifts/personalized-romantic-gifts" className="font-semibold text-[#C9A96E] hover:underline">personalized romantic gifts</Link>, <Link href="/gifts/long-distance-gifts" className="font-semibold text-[#C9A96E] hover:underline">long-distance gifts</Link>, and <Link href="/gifts/anniversary-gifts" className="font-semibold text-[#C9A96E] hover:underline">anniversary gifts</Link> guides.
              </p>
            </div>
            <div id="mistakes" className="rounded-[16px] border border-white/10 bg-white/[0.04] p-5 scroll-mt-24">
              <h2 className="text-2xl font-bold tracking-[-0.02em] text-white">Gift-Giving Mistakes to Avoid</h2>
              <div className="mt-5 space-y-3">
                {MISTAKES.map(item => (
                  <div key={item.mistake} className="rounded-[12px] border border-white/10 bg-white/5 p-3">
                    <h3 className="text-sm font-semibold text-white">{item.mistake}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/60">{item.fix}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="checklist" className={`${tw.section} bg-white scroll-mt-24`} aria-labelledby="checklist-heading">
        <div className="mx-auto max-w-3xl">
          <p className={tw.subtitle}>LOVEVERSE CHECKLIST</p>
          <h2 id="checklist-heading" className={tw.h2}>Girlfriend Gift Checklist</h2>
          <div className="mt-6 rounded-[20px] border border-[#111111]/5 bg-[#F8F5EF] p-5 sm:p-6">
            <ul className="space-y-3 text-sm text-[#111111]/80">
              {CHECKLIST.map(item => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 border-[#C9A96E]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C9A96E]" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="faqs" className={`${tw.section} bg-[#F8F5EF] scroll-mt-24`} aria-labelledby="faqs-heading">
        <div className="mx-auto max-w-3xl">
          <p className={tw.subtitle}>LOVEVERSE FAQ</p>
          <h2 id="faqs-heading" className={tw.h2}>Frequently Asked Questions</h2>
          <div className="mt-8 divide-y divide-[#111111]/10 rounded-[16px] bg-white px-5">
            {FAQS.map(faq => (
              <details key={faq.q} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-[#111111]">
                  {faq.q}
                  <span className="ml-4 text-lg text-[#C9A96E] transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-2 pr-8 text-sm leading-relaxed text-[#111111]/70">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <GiftFinderBanner heading="Still Not Sure What to Get Her?" description="Answer 5 quick questions and our LoveVerse Gift Finder will match you with the perfect gift for your girlfriend based on her personality, your budget, and the occasion." />

      <section className={`${tw.section} bg-[#F8F5EF]`} aria-labelledby="related-heading">
        <div className={tw.inner}>
          <p className={tw.subtitle}>LOVEVERSE GUIDES</p>
          <h2 id="related-heading" className={tw.h2}>Related Gift Guides</h2>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {RELATED.map(guide => (
              <Link key={guide.href} href={guide.href} className="rounded-[16px] border border-[#111111]/5 bg-white p-4 text-center transition hover:border-[#C9A96E]/30 hover:shadow-md">
                <span className="text-sm font-medium text-[#111111]">{guide.label}</span>
                <span className="mt-1 block text-xs font-semibold text-[#C9A96E]">Read guide</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#111111] px-4 py-16 text-center text-white sm:px-6 lg:px-8" aria-label="Final call to action">
        <div className="mx-auto max-w-xl">
          <h2 className="text-2xl font-bold sm:text-3xl">Ready to Find the Perfect Gift?</h2>
          <p className="mt-3 text-sm leading-relaxed text-white/60">Use the checklist, avoid common mistakes, and choose a gift that makes her feel truly seen.</p>
          <Link href="/gifts" className="mt-6 inline-block rounded-full bg-[#C9A96E] px-8 py-3.5 font-semibold text-[#111111] shadow-xl transition-transform duration-300 hover:scale-105">
            Explore All Gift Categories
          </Link>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <GiftDecisionNotes category="gifts-for-girlfriend" /></main>
  );
}
