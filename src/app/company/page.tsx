export { default } from "../about/page";

import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "About LoveVerse | Our Story, Editorial Standards & Values",
  description: "Learn about LoveVerse — who we are, why we exist, who creates our content, and the editorial standards behind our guides, tools, and romantic content.",
  alternates: {
    canonical: "https://www.myloveverse.com/company",
  },

    openGraph: {
      title: "About LoveVerse | Our Story, Editorial Standards & Values",
      description: "Learn about LoveVerse — who we are, why we exist, who creates our content, and the editorial standards behind our guides, tools, and romantic content.",
      url: "https://www.myloveverse.com/company",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/loveverse-og.jpg",
          width: 1200,
          height: 630,
          alt: "About LoveVerse | Our Story, Editorial Standards & Values",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "About LoveVerse | Our Story, Editorial Standards & Values",
      description: "Learn about LoveVerse — who we are, why we exist, who creates our content, and the editorial standards behind our guides, tools, and romantic content.",
      images: ["/og/loveverse-og.jpg"],
    },
  };
