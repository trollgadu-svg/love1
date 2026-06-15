import Link from "next/link";
import Image from "next/image";

interface CompareLink {
  href: string;
  label: string;
  image?: string;
}

interface PeopleAlsoCompareProps {
  links: CompareLink[];
}

export default function PeopleAlsoCompare({ links }: PeopleAlsoCompareProps) {
  return (
    <section className="mt-20">
      <div className="mb-8 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Explore More</p>
        <h2 className="mt-2 text-3xl font-black">People Also Compare</h2>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="group relative overflow-hidden rounded-4xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
          >
            {link.image && (
              <div className="relative h-40 overflow-hidden">
                <Image
                  src={link.image}
                  alt={link.label}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
            )}
            <div className="p-5">
              <p className="text-lg font-bold text-slate-900 group-hover:text-[#D4AF37] transition-colors">
                {link.label}
              </p>
              <p className="mt-1 text-sm text-slate-500">View comparison →</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}