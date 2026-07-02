import Link from "next/link";
import type { Article, Author } from "@/modules/relationship/types";

interface SidebarProps {
  popularArticles: Article[];
  categorySlug: string;
  categoryName: string;
  author?: Author;
}

export function Sidebar({ popularArticles, categorySlug, categoryName, author }: SidebarProps) {
  return (
    <aside className="hidden lg:block w-80 flex-shrink-0" aria-label="Sidebar">
      <div className="sticky top-24 space-y-6">
        {/* Author Card */}
        {author && (
          <div className="rounded-xl border border-white/5 bg-white/[0.02] p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Written By</h3>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-purple-400 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                {author.name.charAt(0)}
              </div>
              <div>
                <p className="text-white text-sm font-medium">{author.name}</p>
                {author.title && <p className="text-xs text-white/40">{author.title}</p>}
              </div>
            </div>
            <p className="text-xs text-white/40 line-clamp-3">{author.bio}</p>
          </div>
        )}

        {/* Popular Articles */}
        {popularArticles.length > 0 && (
          <div className="rounded-xl border border-white/5 bg-white/[0.02] p-5">
            <h3 className="text-sm font-semibold text-white mb-3">Popular Guides</h3>
            <ul className="space-y-3">
              {popularArticles.slice(0, 4).map((article, i) => (
                <li key={article.id}>
                  <Link
                    href={`/relationship-advice/${article.category.slug}/${article.slug}`}
                    className="flex items-start gap-3 group"
                  >
                    <span className="text-xs text-rose-400/60 font-bold mt-0.5 w-4 flex-shrink-0">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-xs text-white/50 group-hover:text-white transition-colors line-clamp-2">
                      {article.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Related Categories */}
        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-5">
          <h3 className="text-sm font-semibold text-white mb-3">Categories</h3>
          <div className="flex flex-wrap gap-2">
            {["red-flags", "green-flags", "communication", "trust", "dating-tips", "breakups"].map((s) => (
              <Link
                key={s}
                href={`/relationship-advice/${s}`}
                className="px-3 py-1.5 rounded-full border border-white/5 bg-white/[0.03] text-xs text-white/40 hover:text-white hover:border-rose-500/30 transition-all"
              >
                {s.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
              </Link>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="rounded-xl border border-white/5 bg-gradient-to-br from-rose-500/[0.03] to-purple-500/[0.03] p-5">
          <h3 className="text-sm font-semibold text-white mb-2">Get Weekly Tips</h3>
          <p className="text-xs text-white/40 mb-3">Expert {categoryName.toLowerCase()} advice in your inbox.</p>
          <form action="#" className="flex flex-col gap-2">
            <input
              type="email"
              placeholder="your@email.com"
              className="px-3 py-2 rounded-lg border border-white/10 bg-white/[0.03] text-white text-xs placeholder-white/30 focus:outline-none focus:border-rose-500/50 transition-all"
            />
            <button
              type="submit"
              className="px-3 py-2 rounded-lg bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs font-semibold hover:from-rose-400 hover:to-pink-400 transition-all"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* AI Advisor */}
        <Link
          href="/love-letter-generator"
          className="block rounded-xl border border-purple-500/20 bg-gradient-to-br from-purple-500/10 to-blue-500/10 p-5 hover:from-purple-500/20 hover:to-blue-500/20 transition-all"
        >
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-4 h-4 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09Z" />
            </svg>
            <h3 className="text-sm font-semibold text-white">AI Advisor</h3>
          </div>
          <p className="text-xs text-white/40">Ask anything about {categoryName.toLowerCase()}</p>
        </Link>
      </div>
    </aside>
  );
}