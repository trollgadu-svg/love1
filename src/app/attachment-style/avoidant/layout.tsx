import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://myloveverse.com/attachment-style/avoidant",
  },
};

export default function CanonicalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
