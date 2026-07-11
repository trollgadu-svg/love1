import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  name: string;
  href?: string;
}

interface BreadcrumbNavProps {
  items: BreadcrumbItem[];
}

export default function BreadcrumbNav({ items }: BreadcrumbNavProps) {
  return (
    <nav aria-label="Breadcrumb" className="px-6 sm:px-12 lg:px-20 pt-8 bg-[#FFFDF9]">
      <div className="max-w-[1400px] mx-auto">
        <ol className="flex flex-wrap items-center gap-1.5 text-[13px] font-[Poppins]">
          <li>
            <Link
              href="/"
              className="text-[#5A5552] hover:text-[#B76E79] transition-colors duration-300 flex items-center gap-1"
              aria-label="Home"
            >
              <Home className="w-3.5 h-3.5" />
            </Link>
          </li>
          {items.map((item, index) => (
            <li key={index} className="flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 text-[#5A5552]/40" />
              {item.href ? (
                <Link
                  href={item.href}
                  className="text-[#5A5552] hover:text-[#B76E79] transition-colors duration-300"
                >
                  {item.name}
                </Link>
              ) : (
                <span className="text-[#B76E79] font-semibold" aria-current="page">
                  {item.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}