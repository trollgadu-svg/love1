import Link from "next/link";

interface NewsletterCardProps {
  title?: string;
  description?: string;
}

export function NewsletterCard({
  title = "Questions About Our Guides?",
  description = "Contact the LoveVerse Editorial Team with feedback or a correction.",
}: NewsletterCardProps) {
  return (
    <div className="rounded-xl border border-purple-500/30 bg-purple-500/5 p-6 sm:p-8 mb-8">
      <h2 className="text-2xl font-bold text-white mb-3">{title}</h2>
      <p className="text-slate-300 mb-6">{description}</p>
<Link href="/contact" className="inline-flex min-h-11 items-center px-4 py-3 rounded-lg bg-purple-600 text-white font-semibold hover:bg-purple-500">Contact the Editorial Team</Link>
    </div>
  );
}