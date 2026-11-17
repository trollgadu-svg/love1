import Link from "next/link";
import { AdviceLayout } from "@/modules/relationship/layouts";

export default function RelationshipAdviceNotFound() {
  return (
    <AdviceLayout>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
        <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-rose-500/10 to-purple-500/10 border border-white/10 flex items-center justify-center mb-6">
          <svg className="h-10 w-10 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
          </svg>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">Category Not Found</h1>
        <p className="text-slate-400 mb-8 max-w-md">
          The relationship advice category you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/relationship-advice"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold hover:from-rose-400 hover:to-pink-400 transition-all duration-300"
          >
            Browse All Categories
          </Link>
          <Link
            href="/"
            className="px-6 py-3 rounded-xl border border-white/10 bg-white/5 text-white font-semibold hover:bg-white/10 transition-all duration-300"
          >
            Go Home
          </Link>
        </div>
      </div>
    </AdviceLayout>
  );
}
