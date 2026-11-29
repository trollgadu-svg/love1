import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { exampleHref, getSurpriseExample, surpriseExamples } from "@/modules/surprise-examples/data";
import CompleteSurpriseExample from "@/modules/surprise-examples/CompleteSurpriseExample";

type Props = { params: Promise<{ template: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return surpriseExamples.map(example => ({ template: example.slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const example = getSurpriseExample((await params).template);
  if (!example) notFound();
  const title = `${example.name} — ${example.category} Example | LoveVerse`;
  return { title, description: example.description, robots: { index: false, follow: true }, alternates: { canonical: exampleHref(example.slug) }, openGraph: { title, description: example.description, images: [{ url: example.image, width: 1440, height: 960 }], type: "website" }, twitter: { card: "summary_large_image", title, description: example.description, images: [example.image] } };
}
export default async function ExamplePage({ params }: Props) {
  const example = getSurpriseExample((await params).template);
  if (!example) notFound();
  return <CompleteSurpriseExample example={example} />;
}
