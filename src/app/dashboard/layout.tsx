import type { Metadata } from "next";

// Private account dashboard - must not be indexed by search engines
export const metadata: Metadata = {
  robots: {
    index: false,
    follow: true,
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}