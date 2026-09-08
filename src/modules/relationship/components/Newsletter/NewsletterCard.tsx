interface NewsletterCardProps {
  title?: string;
  description?: string;
}

export function NewsletterCard({
  title = "Get Relationship Tips in Your Inbox",
  description = "Weekly Practical advice to strengthen your relationship.",
}: NewsletterCardProps) {
  return (
    <div className="rounded-xl border border-purple-500/30 bg-purple-500/5 p-6 sm:p-8 mb-8">
      <h2 className="text-2xl font-bold text-white mb-3">{title}</h2>
      <p className="text-slate-300 mb-6">{description}</p>
      <form className="space-y-3">
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full px-4 py-3 rounded-lg border border-slate-700/50 bg-slate-800/30 text-white placeholder-slate-400 focus:outline-none focus:border-purple-500/50 focus:ring-2 focus:ring-purple-500/20 transition-all"
        />
        <button
          type="submit"
          className="w-full px-4 py-3 rounded-lg bg-purple-500 text-white font-semibold hover:bg-purple-600 transition-colors"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
}