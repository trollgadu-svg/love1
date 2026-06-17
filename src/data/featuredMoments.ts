export interface FeaturedMoment {
  id: number;
  type: "Proposal" | "Anniversary" | "Birthday";
  title: string;
  couple: string;
  description: string;
  featured: boolean;
  coverImage: string;
  gallery: string[];
  videos: string[];
  date: string;
}

export const featuredMoments: FeaturedMoment[] = [
  {
    id: 1,
    type: "Proposal",
    title: "She Said Yes Under The Stars",
    couple: "Sai ❤️ Deepu",
    description:
      "A magical rooftop proposal surrounded by lights, flowers and unforgettable memories.",
    featured: true,
    coverImage: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781416973/WhatsApp_Image_2026-06-14_at_11.29.47_AM_ajjfzn.jpg",
    gallery: [
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781416973/WhatsApp_Image_2026-06-14_at_11.29.47_AM_ajjfzn.jpg",
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781416973/WhatsApp_Image_2026-06-14_at_11.29.48_AM_nxrncq.jpg",
      "https://res.cloudinary.com/dsxxjksi2/image/upload/v1781416973/WhatsApp_Image_2026-06-14_at_11.29.49_AM_zjqjtk.jpg",
    ],
    videos: ["https://res.cloudinary.com/dsxxjksi2/video/upload/v1779089806/Screen_Recording_2026-01-29_142917_quki20.mp4"],
    date: "Today",
  },
  {
    id: 2,
    type: "Anniversary",
    title: "Five Beautiful Years Together",
    couple: "Rahul ❤️ Priya",
    description:
      "A luxury candlelight celebration with family and friends.",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&q=80",
    gallery: [],
    videos: [],
    date: "Today",
  },
  {
    id: 3,
    type: "Birthday",
    title: "The Surprise She Never Expected",
    couple: "Karthik ❤️ Ananya",
    description:
      "A birthday celebration filled with love, memories and joy.",
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1464349153735-7db50ed83c84?w=800&q=80",
    gallery: [],
    videos: [],
    date: "Today",
  },
];