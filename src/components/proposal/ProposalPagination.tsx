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
  return (
    <div className="mt-24 flex flex-col items-center justify-center gap-4 sm:flex-row">
      {/* PREVIOUS */}
      <Link href={`/proposal-ideas/page/${Math.max(currentPage - 1, 1)}`} className="inline-flex items-center gap-2 rounded-[18px] border border-[#e7dde3] bg-white/80 px-4 py-3 text-sm font-bold text-[#24131d] sm:px-6 sm:py-4">
        <ChevronLeft size={16} />

        Previous
      </Link>

      {/* PAGES */}
      {[1, 2, 3].map((page) => (
        <Link key={page} href={`/proposal-ideas/page/${page}`} className={`h-[52px] w-[52px] sm:h-[58px] sm:w-[58px] flex items-center justify-center rounded-[18px] text-lg font-black ${currentPage === page ? "bg-gradient-to-r from-[#6b1d3a] via-[#8c2548] to-[#b4536f] text-white" : "border border-[#e7dde3] bg-white/80 text-[#24131d]"}`}>
          {page}
        </Link>
      ))}

      {/* NEXT */}
      <Link href={`/proposal-ideas/page/${Math.min(currentPage + 1, 3)}`} className="inline-flex items-center gap-2 rounded-[18px] border border-[#e7dde3] bg-white/80 px-4 py-3 text-sm font-bold text-[#24131d] sm:px-6 sm:py-4">
        Next

        <ChevronRight size={16} />
      </Link>
    </div>
  );
}