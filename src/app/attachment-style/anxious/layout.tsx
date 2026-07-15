import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://myloveverse.com/attachment-style/anxious",
  },
};

export default function CanonicalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
