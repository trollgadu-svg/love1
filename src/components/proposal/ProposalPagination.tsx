"use client";

import Link from "next/link";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function ProposalPagination({
  currentPage,
}: {
  currentPage: number;
}) {
  const getPaginationUrl = (page: number): string => {
    return page === 1 ? `/proposal-ideas` : `/proposal-ideas/${page}`;
  };

  const maxPage = 3;
  const hasPrevious = currentPage > 1;
  const hasNext = currentPage < maxPage;

  return (
    <div className="mt-24 flex flex-col items-center justify-center gap-4 sm:flex-row">
      {/* PREVIOUS */}
      {hasPrevious ? (
        <Link
          href={getPaginationUrl(currentPage - 1)}
          rel="prev"
          className="inline-flex items-center gap-2 rounded-[18px] border border-[#e7dde3] bg-white/80 px-4 py-3 text-sm font-bold text-[#24131d] sm:px-6 sm:py-4 hover:border-[#b4536f] hover:bg-[#b4536f]/5 transition-colors"
        >
          <ChevronLeft size={16} />
          Previous
        </Link>
      ) : (
        <span
          aria-disabled="true"
          className="inline-flex items-center gap-2 rounded-[18px] border border-[#e7dde3] bg-gray-50 px-4 py-3 text-sm font-bold text-gray-400 sm:px-6 sm:py-4 pointer-events-none opacity-50"
        >
          <ChevronLeft size={16} />
          Previous
        </span>
      )}

      {/* PAGES */}
      {[1, 2, 3].map((page) => (
        <Link
          key={page}
          href={getPaginationUrl(page)}
          rel={page === currentPage + 1 ? "next" : page === currentPage - 1 ? "prev" : undefined}
          className={`h-[52px] w-[52px] sm:h-[58px] sm:w-[58px] flex items-center justify-center rounded-[18px] text-lg font-black transition-all ${
            currentPage === page
              ? "bg-gradient-to-r from-[#6b1d3a] via-[#8c2548] to-[#b4536f] text-white"
              : "border border-[#e7dde3] bg-white/80 text-[#24131d] hover:border-[#b4536f] hover:bg-[#b4536f]/5"
          }`}
        >
          {page}
        </Link>
      ))}

      {/* NEXT */}
      {hasNext ? (
        <Link
          href={getPaginationUrl(currentPage + 1)}
          rel="next"
          className="inline-flex items-center gap-2 rounded-[18px] border border-[#e7dde3] bg-white/80 px-4 py-3 text-sm font-bold text-[#24131d] sm:px-6 sm:py-4 hover:border-[#b4536f] hover:bg-[#b4536f]/5 transition-colors"
        >
          Next
          <ChevronRight size={16} />
        </Link>
      ) : (
        <span
          aria-disabled="true"
          className="inline-flex items-center gap-2 rounded-[18px] border border-[#e7dde3] bg-gray-50 px-4 py-3 text-sm font-bold text-gray-400 sm:px-6 sm:py-4 pointer-events-none opacity-50"
        >
          Next
          <ChevronRight size={16} />
        </span>
      )}
    </div>
  );
}