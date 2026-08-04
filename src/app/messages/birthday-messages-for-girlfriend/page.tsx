import type { Metadata } from "next";
import PageComponent, { generateMetadata as generateCollectionMetadata } from "./[page]/page";

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await generateCollectionMetadata({ params: Promise.resolve({ page: "1" }) });
  const canonicalUrl = "https://www.myloveverse.com/messages/birthday-messages-for-girlfriend";

  return {
    ...metadata,
    alternates: {
      ...(metadata.alternates ?? {}),
      canonical: canonicalUrl,
    },
    openGraph: metadata.openGraph ? { ...metadata.openGraph, url: canonicalUrl } : metadata.openGraph,
  };
}

export default function Page() {
  return <PageComponent params={Promise.resolve({ page: "1" })} />;
}
