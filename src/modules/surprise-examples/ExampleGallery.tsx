import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Heart, Play } from "lucide-react";
import { exampleHref, surpriseExamples } from "./data";
import styles from "./examples.module.css";

export default function ExampleGallery({ variant = "studio" }: { variant?: "studio" | "home" }) {
  return <section id="complete-examples" className={`${styles.gallery} ${variant === "home" ? styles.galleryHome : ""}`} aria-labelledby="complete-examples-title">
    <div className={styles.galleryInner}>
      <div className={styles.galleryHeading}><div><p className={styles.eyebrow}>THE FULL EXPERIENCE, BEFORE YOU CHOOSE</p><h2 id="complete-examples-title">Open it.<br /><em>Feel what they could feel.</em></h2></div><p>Three complete examples. Three entirely different moods. Follow every chapter, open the surprises and find the one that feels like your person.</p></div>
      <div className={styles.galleryGrid}>{surpriseExamples.map((example, index) => <article key={example.slug} className={styles.galleryCard}>
        <Link href={exampleHref(example.slug)} className={styles.galleryImage} aria-label={`Open complete ${example.category.toLowerCase()} example`}><Image src={example.image} alt={example.alt} width={720} height={480} sizes="(max-width: 720px) 90vw, 33vw" unoptimized /><span className={styles.category}>0{index + 1} / {example.category}</span><span className={styles.play}><Play size={18} aria-hidden="true" /> Explore the full page</span></Link>
        <div className={styles.cardBody}><p className={styles.mood}>{example.mood}</p><h3><Link href={exampleHref(example.slug)}>{example.name}</Link></h3><p>{example.description}</p><ul>{example.features.map(feature => <li key={feature}><Check size={14} aria-hidden="true" />{feature}</li>)}</ul><Link href={exampleHref(example.slug)} className={styles.cardLink}>Step inside this surprise <ArrowRight size={17} aria-hidden="true" /></Link></div>
      </article>)}</div>
      <p className={styles.galleryNote}><Heart size={15} aria-hidden="true" /> Fictional stories with original AI-generated example photos. Your version uses your own words and permitted photos; features and final scope are agreed before ordering.</p>
    </div>
  </section>;
}
