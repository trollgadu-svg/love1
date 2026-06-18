"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface Destination {
  name: string;
  slug: string;
  image: string;
  description: string;
}

// Map proposal categories to available romantic destinations
const categoryDestinations: Record<string, Destination[]> = {
  "Beach Proposal": [
    { name: "Maldives", slug: "maldives-honeymoon-guide", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800", description: "Private beaches, luxury resorts, sunset villas and ocean views." },
    { name: "Bali", slug: "bali-for-couples", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800", description: "Clifftop proposals and romantic sunset dinners." },
    { name: "Santorini", slug: "santorini-romance-guide", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800", description: "Whitewashed cliffs, caldera views and golden hour magic." },
    { name: "Goa", slug: "goa-romance-guide", image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f5?q=80&w=800", description: "Secluded coves, coastal luxury and tropical charm." },
    { name: "Mauritius", slug: "mauritius-romance-guide", image: "https://images.unsplash.com/photo-1546026423-cc4642628d2b?q=80&w=800", description: "Crystal lagoons, overwater suites and island bliss." },
    { name: "Andaman Islands", slug: "andaman-islands-for-couples", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800", description: "White sand shores, coral reefs and secluded escapes." },
  ],
  "Luxury Proposal": [
    { name: "Paris", slug: "paris-for-couples", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800", description: "The city of love with iconic landmarks and luxury romance." },
    { name: "Venice", slug: "venice-for-couples", image: "https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?q=80&w=800", description: "Gondola rides, canal-side dining and historic palazzos." },
    { name: "Santorini", slug: "santorini-romance-guide", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800", description: "Cliffside sunsets and whitewashed luxury." },
    { name: "Maldives", slug: "maldives-honeymoon-guide", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800", description: "Overwater villas and private island seclusion." },
    { name: "Lake Como", slug: "top-romantic-lake-como-getaway-for-couples", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800", description: "Elegant lakeside villas and Italian grandeur." },
    { name: "Amalfi Coast", slug: "amalfi-coast-for-couples", image: "https://images.unsplash.com/photo-1534105615253-0afc5846d0bb?q=80&w=800", description: "Dramatic coastlines and Mediterranean romance." },
  ],
  "Travel Proposal": [
    { name: "Paris", slug: "paris-for-couples", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800", description: "Timeless romance at every corner." },
    { name: "Santorini", slug: "santorini-romance-guide", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800", description: "Iconic sunset proposals with caldera views." },
    { name: "Maldives", slug: "maldives-honeymoon-guide", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800", description: "Ultimate luxury destination proposals." },
    { name: "Bali", slug: "bali-for-couples", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800", description: "Tropical villas and spiritual romance." },
    { name: "Venice", slug: "venice-for-couples", image: "https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?q=80&w=800", description: "Canal-side proposals in the floating city." },
    { name: "Kashmir", slug: "kashmir-for-couples", image: "https://images.unsplash.com/photo-1596733430284-7432b5476e0c?q=80&w=800", description: "Houseboat evenings and alpine meadows." },
  ],
  "Adventure Proposal": [
    { name: "Kashmir", slug: "kashmir-for-couples", image: "https://images.unsplash.com/photo-1596733430284-7432b5476e0c?q=80&w=800", description: "Mountain landscapes and daring alpine proposals." },
    { name: "Bora Bora", slug: "bora-bora-for-couples", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800", description: "Overwater adventures and tropical exploration." },
    { name: "Munnar", slug: "munnar-romance-guide", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800", description: "Mist-filled tea gardens and hilltop romance." },
    { name: "Andaman Islands", slug: "andaman-islands-for-couples", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800", description: "Crystal waters and untouched island adventure." },
    { name: "Ooty", slug: "ooty-romance-guide", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800", description: "Nilgiri hills and charming railway escapes." },
    { name: "Lake Como", slug: "top-romantic-lake-como-getaway-for-couples", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800", description: "Adventure meets luxury in Northern Italy." },
  ],
  "Home Proposal": [
    { name: "Udaipur", slug: "udaipur-romance-guide", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=800", description: "Palace-like intimacy and heritage romance." },
    { name: "Kyoto", slug: "kyoto-romance-guide", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800", description: "Tranquil gardens and serene home-style proposals." },
    { name: "Munnar", slug: "munnar-romance-guide", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800", description: "Cozy hill station charm and peaceful settings." },
    { name: "Prague", slug: "prague-romance-guide", image: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?q=80&w=800", description: "Fairytale architecture and intimate atmosphere." },
    { name: "Ooty", slug: "ooty-romance-guide", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800", description: "Quiet hill retreats and garden proposals." },
  ],
  "Romantic Proposal": [
    { name: "Paris", slug: "paris-for-couples", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800", description: "The eternal city of love and romance." },
    { name: "Venice", slug: "venice-for-couples", image: "https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?q=80&w=800", description: "Gondola proposals in the floating city." },
    { name: "Santorini", slug: "santorini-romance-guide", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800", description: "Cliffside sunsets and Aegean romance." },
    { name: "Udaipur", slug: "udaipur-romance-guide", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=800", description: "Palace hotels and lake-side romantic moments." },
    { name: "Kashmir", slug: "kashmir-for-couples", image: "https://images.unsplash.com/photo-1596733430284-7432b5476e0c?q=80&w=800", description: "Paradise on earth for romantic proposals." },
    { name: "Mauritius", slug: "mauritius-romance-guide", image: "https://images.unsplash.com/photo-1546026423-cc4642628d2b?q=80&w=800", description: "Tropical island romance and luxury resorts." },
  ],
  "Surprise Proposal": [
    { name: "Paris", slug: "paris-for-couples", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800", description: "Surprise proposals against iconic backdrops." },
    { name: "Prague", slug: "prague-romance-guide", image: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?q=80&w=800", description: "Fairytale settings for unforgettable surprises." },
    { name: "Kyoto", slug: "kyoto-romance-guide", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800", description: "Serene gardens and quiet surprise moments." },
    { name: "Bali", slug: "bali-for-couples", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800", description: "Tropical surprise setups and villa romance." },
  ],
  "Dinner Proposal": [
    { name: "Paris", slug: "paris-for-couples", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800", description: "Candlelit dinners with Eiffel Tower views." },
    { name: "Venice", slug: "venice-for-couples", image: "https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?q=80&w=800", description: "Canal-side dining under the stars." },
    { name: "Udaipur", slug: "udaipur-romance-guide", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=800", description: "Palace rooftop dinners with lake views." },
    { name: "Santorini", slug: "santorini-romance-guide", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800", description: "Sunset dining overlooking the caldera." },
    { name: "Amalfi Coast", slug: "amalfi-coast-for-couples", image: "https://images.unsplash.com/photo-1534105615253-0afc5846d0bb?q=80&w=800", description: "Coastal dinner spots with Mediterranean charm." },
  ],
  "Night Proposal": [
    { name: "Paris", slug: "paris-for-couples", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800", description: "City of lights at its most magical." },
    { name: "Udaipur", slug: "udaipur-romance-guide", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=800", description: "Night proposals by illuminated palaces and lakes." },
    { name: "Prague", slug: "prague-romance-guide", image: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?q=80&w=800", description: "Starlit proposals in the golden city." },
    { name: "Venice", slug: "venice-for-couples", image: "https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?q=80&w=800", description: "Night gondola rides under moonlit bridges." },
    { name: "Kashmir", slug: "kashmir-for-couples", image: "https://images.unsplash.com/photo-1596733430284-7432b5476e0c?q=80&w=800", description: "Starlit houseboat proposals on Dal Lake." },
  ],
  "Outdoor Proposal": [
    { name: "Kashmir", slug: "kashmir-for-couples", image: "https://images.unsplash.com/photo-1596733430284-7432b5476e0c?q=80&w=800", description: "Alpine meadows and mountain backdrops." },
    { name: "Munnar", slug: "munnar-romance-guide", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800", description: "Tea garden proposals amidst misty hills." },
    { name: "Bali", slug: "bali-for-couples", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800", description: "Tropical outdoor settings with waterfalls." },
    { name: "Ooty", slug: "ooty-romance-guide", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800", description: "Scenic hill station outdoor romance." },
    { name: "Lake Como", slug: "top-romantic-lake-como-getaway-for-couples", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800", description: "Lakeside proposals with alpine grandeur." },
    { name: "Andaman Islands", slug: "andaman-islands-for-couples", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800", description: "Beach proposals in untouched island settings." },
  ],
  "Nature Proposal": [
    { name: "Munnar", slug: "munnar-romance-guide", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800", description: "Nature-filled proposals in tea plantations." },
    { name: "Kashmir", slug: "kashmir-for-couples", image: "https://images.unsplash.com/photo-1596733430284-7432b5476e0c?q=80&w=800", description: "Nature at its finest with Himalayan views." },
    { name: "Ooty", slug: "ooty-romance-guide", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800", description: "Botanical gardens and natural hill beauty." },
    { name: "Bora Bora", slug: "bora-bora-for-couples", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800", description: "Tropical nature at its most pristine." },
    { name: "Andaman Islands", slug: "andaman-islands-for-couples", image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800", description: "Untouched beaches and natural island beauty." },
  ],
  "Winter Proposal": [
    { name: "Kashmir", slug: "kashmir-for-couples", image: "https://images.unsplash.com/photo-1596733430284-7432b5476e0c?q=80&w=800", description: "Snow-covered landscapes and winter wonderland proposals." },
    { name: "Munnar", slug: "munnar-romance-guide", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800", description: "Misty winter mornings in tea country." },
    { name: "Ooty", slug: "ooty-romance-guide", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800", description: "Cozy winter retreats in the Nilgiris." },
    { name: "Prague", slug: "prague-romance-guide", image: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?q=80&w=800", description: "Magical winter proposals in a fairytale city." },
    { name: "Lake Como", slug: "top-romantic-lake-como-getaway-for-couples", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800", description: "Winter elegance on the Italian lakes." },
  ],
  "Lake Proposal": [
    { name: "Lake Como", slug: "top-romantic-lake-como-getaway-for-couples", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800", description: "The ultimate lakeside proposal destination." },
    { name: "Kashmir", slug: "kashmir-for-couples", image: "https://images.unsplash.com/photo-1596733430284-7432b5476e0c?q=80&w=800", description: "Dal Lake houseboat proposals at sunset." },
    { name: "Udaipur", slug: "udaipur-romance-guide", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=800", description: "Lake Pichola proposals with palace views." },
    { name: "Ooty", slug: "ooty-romance-guide", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800", description: "Lake and hill station romantic escapes." },
    { name: "Munnar", slug: "munnar-romance-guide", image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800", description: "Lakeside moments amidst tea plantations." },
  ],
  "Balcony Proposal": [
    { name: "Paris", slug: "paris-for-couples", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800", description: "Balcony views of the Eiffel Tower." },
    { name: "Venice", slug: "venice-for-couples", image: "https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?q=80&w=800", description: "Balcony proposals overlooking Venetian canals." },
    { name: "Udaipur", slug: "udaipur-romance-guide", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=800", description: "Palace balcony views over Lake Pichola." },
    { name: "Santorini", slug: "santorini-romance-guide", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800", description: "Balcony sunset views over the caldera." },
    { name: "Amalfi Coast", slug: "amalfi-coast-for-couples", image: "https://images.unsplash.com/photo-1534105615253-0afc5846d0bb?q=80&w=800", description: "Coastal balcony views with Mediterranean charm." },
  ],
  "Cinema Proposal": [
    { name: "Paris", slug: "paris-for-couples", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800", description: "Cinematic backdrops at every corner." },
    { name: "Venice", slug: "venice-for-couples", image: "https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?q=80&w=800", description: "Film-worthy gondola and canal proposals." },
    { name: "Santorini", slug: "santorini-romance-guide", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800", description: "Iconic sunset moments made for cinema." },
    { name: "Udaipur", slug: "udaipur-romance-guide", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=800", description: "Bollywood-worthy palace proposal settings." },
    { name: "Kashmir", slug: "kashmir-for-couples", image: "https://images.unsplash.com/photo-1596733430284-7432b5476e0c?q=80&w=800", description: "Dramatic landscapes made for cinema romance." },
  ],
  "Modern Proposal": [
    { name: "Paris", slug: "paris-for-couples", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800", description: "Modern romance meets timeless elegance." },
    { name: "Prague", slug: "prague-romance-guide", image: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?q=80&w=800", description: "Modern fairytale proposals in Eastern Europe." },
    { name: "Bali", slug: "bali-for-couples", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800", description: "Contemporary luxury meets tropical beauty." },
    { name: "Kyoto", slug: "kyoto-romance-guide", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800", description: "Modern minimalism and ancient traditions." },
    { name: "Maldives", slug: "maldives-honeymoon-guide", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800", description: "Ultra-modern overwater luxury proposals." },
  ],
  "Concert Proposal": [
    { name: "Paris", slug: "paris-for-couples", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800", description: "Live music and romantic energy." },
    { name: "Prague", slug: "prague-romance-guide", image: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?q=80&w=800", description: "Concert proposals in historic venues." },
    { name: "Venice", slug: "venice-for-couples", image: "https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?q=80&w=800", description: "Music-filled evenings on the canals." },
    { name: "Amalfi Coast", slug: "amalfi-coast-for-couples", image: "https://images.unsplash.com/photo-1534105615253-0afc5846d0bb?q=80&w=800", description: "Open-air concerts under the stars." },
  ],
  "Viral Proposal": [
    { name: "Paris", slug: "paris-for-couples", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800", description: "Viral-worthy Eiffel Tower moments." },
    { name: "Santorini", slug: "santorini-romance-guide", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800", description: "Instagram-famous sunset proposals." },
    { name: "Bali", slug: "bali-for-couples", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800", description: "Tropical viral proposal destinations." },
    { name: "Maldives", slug: "maldives-honeymoon-guide", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800", description: "Overwater villas made for social media." },
    { name: "Udaipur", slug: "udaipur-romance-guide", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=800", description: "Palace proposals that go viral." },
  ],
  "Cafe Proposal": [
    { name: "Paris", slug: "paris-for-couples", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800", description: "Charming café proposals in Montmartre." },
    { name: "Prague", slug: "prague-romance-guide", image: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?q=80&w=800", description: "Cozy café settings in the old town." },
    { name: "Kyoto", slug: "kyoto-romance-guide", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800", description: "Traditional tea houses and café romance." },
    { name: "Venice", slug: "venice-for-couples", image: "https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?q=80&w=800", description: "Canal-side café proposals in Italy." },
  ],
  "Memory Proposal": [
    { name: "Paris", slug: "paris-for-couples", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800", description: "Create lasting memories in the city of love." },
    { name: "Kyoto", slug: "kyoto-romance-guide", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800", description: "Mindful proposals in tranquil Japanese settings." },
    { name: "Udaipur", slug: "udaipur-romance-guide", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=800", description: "Unforgettable palace and lake proposals." },
    { name: "Kashmir", slug: "kashmir-for-couples", image: "https://images.unsplash.com/photo-1596733430284-7432b5476e0c?q=80&w=800", description: "Memory-making moments in paradise." },
    { name: "Mauritius", slug: "mauritius-romance-guide", image: "https://images.unsplash.com/photo-1546026423-cc4642628d2b?q=80&w=800", description: "Tropical memories that last a lifetime." },
  ],
  "Creative Proposal": [
    { name: "Paris", slug: "paris-for-couples", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800", description: "Endless creative possibilities in Paris." },
    { name: "Prague", slug: "prague-romance-guide", image: "https://images.unsplash.com/photo-1519677100203-a0e668c92439?q=80&w=800", description: "Creative fairytale backdrops everywhere." },
    { name: "Bali", slug: "bali-for-couples", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800", description: "Unique creative setups in tropical paradise." },
    { name: "Kyoto", slug: "kyoto-romance-guide", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800", description: "Artistic and cultural proposal inspiration." },
    { name: "Santorini", slug: "santorini-romance-guide", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800", description: "Creative cliffside proposal concepts." },
  ],
};

// Fallback destinations for unlisted categories
const fallbackDestinations: Destination[] = [
  { name: "Paris", slug: "paris-for-couples", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800", description: "The eternal city of love and romance." },
  { name: "Santorini", slug: "santorini-romance-guide", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800", description: "Cliffside sunsets and Aegean romance." },
  { name: "Venice", slug: "venice-for-couples", image: "https://images.unsplash.com/photo-1522093007474-d86e9bf7ba6f?q=80&w=800", description: "Canal-side elegance and floating romance." },
  { name: "Bali", slug: "bali-for-couples", image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800", description: "Tropical villas and spiritual romance." },
  { name: "Maldives", slug: "maldives-honeymoon-guide", image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800", description: "Overwater villas and private island seclusion." },
  { name: "Udaipur", slug: "udaipur-romance-guide", image: "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=800", description: "Palace hotels and lake-side romantic moments." },
];

interface ProposalDestinationsProps {
  category: string;
}

export default function ProposalDestinations({ category }: ProposalDestinationsProps) {
  // Normalize the category to match keys
  const normalizedCategory = Object.keys(categoryDestinations).find(
    (key) => category.toLowerCase().includes(key.toLowerCase().replace(" proposal", "")) ||
             key.toLowerCase().includes(category.toLowerCase())
  );

  const destinations = normalizedCategory
    ? categoryDestinations[normalizedCategory]
    : fallbackDestinations;

  // Take first 6 destinations
  const showDestinations = destinations.slice(0, 6);

  return (
    <section className="mt-32">
      <div className="border-t border-[#171717]/10 pt-16">
        <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-[#B76E79]/60">
          Romantic Destinations
        </p>
        <h2 className="font-['Playfair_Display'] mt-4 text-[28px] sm:text-[36px] font-bold leading-[1.05] tracking-[-0.02em] text-[#171717]">
          Best Romantic Destinations
          <span className="block italic text-[#B76E79] text-[22px] sm:text-[28px] mt-2">For This Proposal</span>
        </h2>
      </div>

      <div className="mt-12 space-y-0 divide-y divide-[#171717]/5">
        {showDestinations.map((dest) => (
          <Link
            key={dest.slug}
            href={`/travel/romantic-destinations/${dest.slug}`}
            className="group flex items-center gap-6 py-6 sm:py-8 transition-colors duration-300 hover:bg-[#F6EEE7]/30 -mx-4 sm:-mx-6 px-4 sm:px-6"
          >
            {/* IMAGE */}
            <div className="w-[80px] h-[80px] sm:w-[100px] sm:h-[100px] shrink-0 overflow-hidden bg-[#F6EEE7]">
              <Image
                src={dest.image}
                alt={dest.name}
                width={100}
                height={100}
                className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
              />
            </div>

            {/* CONTENT */}
            <div className="flex-1 min-w-0">
              <h3 className="font-['Playfair_Display'] text-[20px] sm:text-[24px] font-bold text-[#171717] transition-colors duration-300 group-hover:text-[#B76E79]">
                {dest.name}
              </h3>
              <p className="mt-1 text-[14px] leading-[1.7] text-[#4a4a4a]/60 line-clamp-1">
                {dest.description}
              </p>
            </div>

            {/* ARROW */}
            <div className="shrink-0 text-[#171717]/20 transition-colors duration-300 group-hover:text-[#B76E79]">
              <ArrowRight size={18} />
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-8">
        <Link
          href="/travel/romantic-destinations"
          className="inline-flex items-center gap-3 border-b border-[#171717]/20 pb-1 text-[12px] font-semibold uppercase tracking-[0.25em] text-[#171717]/50 transition-colors duration-300 hover:text-[#B76E79] hover:border-[#B76E79]"
        >
          View All Romantic Destinations
          <ArrowRight size={12} />
        </Link>
      </div>
    </section>
  );
}