import type { Metadata } from "next";

// Dynamic love-calculator share-result pages - no independent SEO value
export const metadata: Metadata = {
  robots: {
    index: false,
    follow: true,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}