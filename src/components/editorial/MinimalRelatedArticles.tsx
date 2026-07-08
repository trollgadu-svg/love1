"use client";

import { SmartImage } from "@/components/ui/SmartImage";
import Link from "next/link";
import { Clock3 } from "lucide-react";

interface RelatedArticle {
  slug: string;
  title: string;
  image: string;
  readingTime: string;
}

interface MinimalRelatedArticlesProps {
  articles: RelatedArticle[];
  title?: string;
}

export default function MinimalRelatedArticles({
  articles,
  title = "More Stories",
}: MinimalRelatedArticlesProps) {
  return (
    <section className="bg-[#FFFDF9] py-20 sm:py-28 lg:py-32 px-6 sm:px-12 lg:px-20">
      <div className="max-w-[1400px] mx-auto">
        {/* HEADER */}
        <div className="mb-12 sm:mb-16">
          <span className="text-[#B76E79] text-[11px] sm:text-[13px] font-bold tracking-[0.2em] uppercase font-[Poppins]">
            Worth Feeling
          </span>
          <h2
            className="text-[#171717] text-[36px] sm:text-[48px] lg:text-[56px] leading-[0.95] tracking-[-0.03em] font-black mt-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {title}
          </h2>
        </div>

        {/* ARTICLES */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
          {articles.slice(0, 3).map((article, index) => (
            <Link
              key={index}
              href={`/love-stories/${article.slug}`}
              className="group block"
            >
              {/* IMAGE */}
              <div className="relative h-[240px] sm:h-[300px] lg:h-[360px] overflow-hidden mb-5">
                <SmartImage
                  src={article.image}
                  alt={article.title}
                  className="object-cover group-hover:scale-105 transition-transform duration-1000"
                  aspectRatio="4/3"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
              </div>

              {/* READING TIME */}
              <div className="flex items-center gap-2 text-[#5A5552] mb-2">
                <Clock3 className="w-3.5 h-3.5" />
                <span className="text-[11px] font-bold tracking-[0.12em] uppercase font-[Poppins]">
                  {article.readingTime}
                </span>
              </div>

              {/* TITLE */}
              <h3
                className="text-[#171717] text-[20px] sm:text-[24px] lg:text-[28px] leading-[1.1] tracking-[-0.02em] font-black mb-3"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {article.title}
              </h3>

              {/* READ MORE */}
              <span className="text-[#B76E79] text-[11px] font-bold tracking-[0.15em] uppercase font-[Poppins] group-hover:translate-x-2 transition-transform duration-500 inline-block">
                Read Story →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}