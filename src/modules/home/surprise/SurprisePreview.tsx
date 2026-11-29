"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Heart, Mail, Music2, Sparkles, X } from "lucide-react";
import { occasions } from "./data";
import { exampleHref, surpriseExamples } from "@/modules/surprise-examples/data";
import styles from "./surprise-home.module.css";

export default function SurprisePreview() {
  const [selected, setSelected] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const occasion = occasions[selected];
  const fullExample = exampleHref(surpriseExamples.find(example => example.occasion === occasion.id)!.slug);
  useEffect(() => { if (revealed) closeButton.current?.focus({ preventScroll: true }); }, [revealed]);
  function closeLetter() { setRevealed(false); opener.current?.focus({ preventScroll: true }); }

  return <div id="preview" className={styles.previewWrap}>
    <div className={styles.previewTabs} role="group" aria-label="Choose a sample surprise">
      {occasions.map((item, index) => <button key={item.id} type="button" aria-pressed={selected === index} aria-controls="surprise-sample" onClick={() => { setSelected(index); setRevealed(false); }}>{item.name}</button>)}
    </div>
    <div className={styles.browser}>
      <div className={styles.browserBar}><span aria-hidden="true"><i /><i /><i /></span><span>A little world, made for them</span><Heart size={13} aria-hidden="true" /></div>
      <div id="surprise-sample" className={`${styles.sample} ${styles[occasion.color]}`}>
        <div className={styles.sampleTop}><span>LOVEVERSE / JUST FOR YOU</span><Sparkles size={16} aria-hidden="true" /></div>
        <p className={styles.sampleNote}>{occasion.previewNote}</p>
        <h2>{occasion.previewTitle}</h2>
        <div className={styles.polaroid}><Image src={occasion.image} alt={occasion.alt} width={480} height={300} sizes="(max-width: 600px) 75vw, 360px" loading="eager" fetchPriority={selected === 0 ? "high" : "auto"} className={styles.previewPhoto} /><span>the little moments are the big ones ♡</span></div>
        <div className={styles.sampleActions}>
          <span><Music2 size={13} aria-hidden="true" /> Your song goes here</span>
          <button ref={opener} type="button" onClick={() => setRevealed(true)} aria-expanded={revealed} aria-controls="sample-letter" tabIndex={revealed ? -1 : 0} aria-hidden={revealed}><Mail size={15} aria-hidden="true" />Open your little surprise</button>
        </div>
        {revealed && <div id="sample-letter" className={styles.reveal} role="region" aria-label="Sample personal letter" onKeyDown={event => { if (event.key === "Escape") closeLetter(); }}><button ref={closeButton} type="button" aria-label="Close the letter" className={styles.revealClose} onClick={closeLetter}><X size={18} aria-hidden="true" /></button><Heart size={22} aria-hidden="true" /><p>{occasion.letter}</p><Link href={fullExample}>Explore this experience <ArrowRight size={15} aria-hidden="true" /></Link></div>}
      </div>
    </div>
    <div className={styles.previewCaption}><span><span className={styles.liveDot} /> INTERACTIVE SAMPLE</span><Link href={fullExample}><span>Open the complete example</span><ArrowRight size={14} aria-hidden="true" /></Link></div>
  </div>;
}
