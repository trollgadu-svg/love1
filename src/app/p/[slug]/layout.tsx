import type { Metadata } from "next";

// User-generated public proposal pages (dynamic share URLs) - no independent SEO value
export const metadata: Metadata = {
  robots: {
    index: false,
    follow: true,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}