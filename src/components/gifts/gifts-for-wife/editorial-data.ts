export interface GiftPick {
  title: string;
  intent: string;
  description: string;
  budget: string;
  personal: string;
}

export const giftPicks: GiftPick[] = [
  { title: 'Personalized Jewelry', intent: 'Sentimental', description: 'Choose a necklace, bracelet, ring, or pendant with an initial, date, name, or symbol that means something to both of you.', budget: 'India: ₹2,000–₹25,000 | USA: $50–$500', personal: 'Tie the engraving to a private memory rather than a generic phrase.' },
  { title: 'Personalized Memory Book', intent: 'Memories', description: 'Build a professionally designed book around photographs, milestones, memories, and short messages from your life together.', budget: 'India: ₹1,500–₹8,000 | USA: $40–$180', personal: 'Add the small everyday moments that a timeline usually misses.' },
  { title: 'Luxury Handbag', intent: 'Fashion', description: 'A quality handbag chosen around her everyday style can feel more thoughtful than simply buying the most expensive option.', budget: 'India: ₹8,000+ | USA: $150+', personal: 'Notice the colors, size, and shapes she already reaches for.' },
  { title: 'Elegant Watch', intent: 'Timeless and practical', description: 'A refined everyday watch can become a long-term keepsake when its design suits the way she dresses and lives.', budget: 'India: ₹5,000+ | USA: $100+', personal: 'Choose a face and strap she can genuinely wear often.' },
  { title: 'Signature Fragrance', intent: 'Beauty', description: 'Select a premium fragrance around scents she already enjoys instead of choosing blindly from a beautiful bottle.', budget: 'India: ₹2,500–₹15,000 | USA: $60–$250', personal: 'Use her current perfume notes as your starting point.' },
  { title: 'Personalized Photo Book', intent: 'Photographs', description: 'Curate trips, milestones, celebrations, and ordinary photographs into a polished record of your shared life.', budget: 'India: ₹1,500–₹7,000 | USA: $35–$150', personal: 'Write a short caption for the image only the two of you understand.' },
  { title: 'Custom Portrait', intent: 'Art', description: 'Commission a portrait based on a meaningful photograph, using an artistic style that fits her and your home.', budget: 'India: ₹2,000–₹12,000 | USA: $50–$250', personal: 'Pick the photograph for the feeling it carries, not just its composition.' },
  { title: 'Premium Self-Care Gift Set', intent: 'Wellness', description: 'Collect skincare, bath, beauty, or wellness products she genuinely enjoys into a considered moment of rest.', budget: 'India: ₹1,500–₹10,000 | USA: $40–$180', personal: 'Include products she has already mentioned or finished before.' },
  { title: 'Romantic Dinner Experience', intent: 'Dining', description: 'Plan a dinner at a beautiful restaurant or private setting where the evening feels intentionally different from a normal date.', budget: 'India: ₹2,000+ | USA: $75+', personal: 'Reserve around her favorite cuisine and remove the logistics from her evening.' },
  { title: 'Weekend Getaway', intent: 'Travel', description: 'Design a short romantic trip around relaxation, good food, scenery, and uninterrupted time together.', budget: 'India: ₹15,000+ | USA: $500+', personal: 'Build the itinerary around the kind of rest she actually prefers.' },
  { title: 'Personalized Travel Keepsake', intent: 'Travel and personalization', description: 'A passport holder, travel case, destination print, luggage accessory, or memory piece can connect a gift to a meaningful trip.', budget: 'India: ₹1,500–₹8,000 | USA: $35–$180', personal: 'Use a destination, date, or coordinate that has a story behind it.' },
  { title: 'Luxury Spa Experience', intent: 'Relaxation', description: 'Choose a premium spa treatment or wellness experience around relaxation rather than adding another physical item.', budget: 'India: ₹3,000+ | USA: $100+', personal: 'Book the appointment and protect the time so it feels like a real gift.' },
  { title: 'Custom Home Keepsake', intent: 'Home', description: 'A tasteful personalized piece can connect to a shared memory without turning into generic personalized decor.', budget: 'India: ₹1,500–₹10,000 | USA: $40–$200', personal: 'Keep the design quiet and let the meaning do the work.' },
  { title: 'Handwritten Letter With a Keepsake', intent: 'Emotional', description: 'Pair a sincere handwritten letter with one carefully chosen small keepsake that she can keep close.', budget: 'India: ₹300–₹3,000 | USA: $10–$60', personal: 'Name one specific way she has changed your life.' },
  { title: 'Planned Surprise Day', intent: 'Experience', description: 'Plan breakfast, an activity, her favorite meal, a meaningful stop, and an evening surprise around her.', budget: 'India: ₹1,000+ | USA: $50+', personal: 'Take care of every detail so she gets to simply enjoy the day.' },
];

export const faqItems = [
  { question: 'What is a good gift for my wife?', answer: 'A good gift reflects something she enjoys, a memory you share, or a detail that makes the choice feel specifically made for her. Personalized jewelry, a planned experience, and a handwritten letter are strong starting points.' },
  { question: 'What are the best gifts for wife?', answer: 'The best choices depend on her style and the occasion. This guide focuses on 15 distinct options across sentimental, practical, luxury, beauty, travel, and experience gifts rather than repeating the same product in different forms.' },
  { question: 'What is a romantic gift for my wife?', answer: 'A romantic gift creates a meaningful moment. Consider a dinner planned around her favorite food, a handwritten letter with a keepsake, a memory book, or a surprise day where every detail is arranged for her.' },
  { question: 'What are unique gifts for wife?', answer: 'A custom portrait, personalized travel keepsake, planned surprise day, or custom home keepsake can feel unique because it is connected to her story rather than chosen from a generic gift list.' },
  { question: 'What are meaningful gifts for wife?', answer: 'Meaningful gifts usually show that you noticed something specific: a shared milestone, a preference she has mentioned, or an ordinary memory that matters to both of you.' },
  { question: 'What should I get my wife if she has everything?', answer: 'Choose an experience, personalize something ordinary, recreate a meaningful memory, or give her a completely planned day. Time and attention can be more memorable than another object.' },
  { question: 'What is a good affordable gift for my wife?', answer: 'A handwritten letter with a small keepsake, a carefully planned date, or a personalized photo gift can be affordable while still feeling intentional.' },
  { question: 'What can I give my wife at the last minute?', answer: 'Book a dinner or spa experience, create a planned day, or pair a digital photo book order with a handwritten letter. The personal detail matters more than the delivery speed.' },
];

export const relatedGuides = [
  { title: 'Personalized Romantic Gifts', href: '/gifts/personalized-romantic-gifts', description: 'Explore keepsakes and custom details for a more personal celebration.' },
  { title: 'Luxury Romantic Gifts', href: '/gifts/luxury-romantic-gifts', description: 'Find elevated ideas for milestone occasions and memorable surprises.' },
  { title: 'Birthday Gifts', href: '/gifts/birthday-gifts', description: 'Choose a birthday gift around her personality, interests, and wishes.' },
  { title: 'Anniversary Gifts', href: '/gifts/anniversary-gifts', description: 'Mark your shared history with meaningful anniversary ideas.' },
  { title: 'Experience Gifts for Couples', href: '/gifts/experience-gifts-for-couples', description: 'Plan time together instead of adding another object to the shelf.' },
];
