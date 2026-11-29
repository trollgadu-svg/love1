"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CakeSlice, Check, ChevronRight, Film, Gift, Heart, Mail, RotateCcw, Sparkles } from "lucide-react";
import { occasionStories, type StoryOccasion } from "./occasion-data";
import { exampleHref } from "./data";
import { surprisePrices } from "@/lib/surprise-enquiry";
import { SurpriseUsdPrice } from "@/components/surprise/SurprisePriceNote";
import styles from "./occasion-experience.module.css";

const photoPath = (name: string) => `/images/surprise-examples/${name}.webp`;
const promises = ["To make time for us, even on the busy days.", "To keep finding little adventures in ordinary places.", "To listen, to learn, and to choose you with care."];

export default function OccasionExperience({ occasion }: { occasion: StoryOccasion }) {
  const story = occasionStories[occasion];
  const [step, setStep] = useState(0);
  const [memory, setMemory] = useState(0);
  const [letterOpen, setLetterOpen] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [answer, setAnswer] = useState("");
  const [promise, setPromise] = useState<number | null>(null);
  const [proposalType, setProposalType] = useState<"marriage" | "date">("marriage");
  const [name, setName] = useState("");
  const [videoError, setVideoError] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const letter = useRef<HTMLElement>(null);
  const question = useRef<HTMLParagraphElement>(null);
  const interacted = useRef(false);
  const recipient = name.trim() || story.recipient;
  const steps = ["Invitation", "Memories", "Our film", "The letter", story.finalLabel];
  const enquiry = `/contact?${new URLSearchParams({ occasion, template: story.slug, source: `${occasion}-surprise` })}#surprise-enquiry`;
  const demoAnchor = occasion === "birthday" ? "demo" : occasion === "anniversary" ? "live-experience" : "experiences";

  useEffect(() => {
    if (interacted.current) title.current?.focus({ preventScroll: true });
  }, [step]);
  useEffect(() => { if (letterOpen) letter.current?.focus({ preventScroll: true }); }, [letterOpen]);
  useEffect(() => { if (revealed && occasion === "proposal") question.current?.focus({ preventScroll: true }); }, [revealed, occasion]);

  function goTo(next: number) { interacted.current = true; setStep(next); }
  function reset() { setMemory(0); setLetterOpen(false); setRevealed(false); setAnswer(""); setPromise(null); goTo(0); }

  return <section className={`${styles.experience} ${styles[occasion]}`} aria-labelledby="occasion-heading">
    <div className={styles.intro}>
      <p className={styles.eyebrow}><Sparkles size={15} aria-hidden="true" /> THE LOVEVERSE SURPRISE STUDIO</p>
      <h1 id="occasion-heading">{story.title}<em>{story.headline}</em></h1>
      <p className={styles.description}>{story.description}</p>
      <div className={styles.introActions}>
        <Link className={styles.primary} href={enquiry}>Make their surprise <ArrowRight size={17} aria-hidden="true" /></Link>
        <a className={styles.textLink} href={`#${demoAnchor}`}>Try the live example <ChevronRight size={17} aria-hidden="true" /></a>
      </div>
      <p className={styles.price}>Made personal, from <strong>₹{surprisePrices.Essential}</strong> <SurpriseUsdPrice plan="Essential" /></p>
      <ul className={styles.perks}><li><Check size={14} aria-hidden="true" /> Your photos & words</li><li><Check size={14} aria-hidden="true" /> Preview before sharing</li><li><Check size={14} aria-hidden="true" /> Phone friendly</li></ul>
      <div className={styles.personalize}>
        <label htmlFor={`${occasion}-demo-name`}>Imagine it with their name</label>
        <div><input id={`${occasion}-demo-name`} value={name} onChange={event => setName(event.target.value)} placeholder={story.recipient} maxLength={32} autoComplete="off" /><span>Preview only · stays on this page</span></div>
      </div>
      {occasion === "proposal" && <fieldset className={styles.proposalTypes}><legend>What would you like to ask?</legend><div>{(["marriage", "date"] as const).map(type => <button type="button" key={type} aria-pressed={proposalType === type} onClick={() => { setProposalType(type); setRevealed(false); setAnswer(""); }}>{type === "marriage" ? "A marriage proposal" : "A first date"}</button>)}</div></fieldset>}
      <p className={styles.handwritten}>{occasion === "birthday" ? "A link they'll open with the biggest smile." : occasion === "anniversary" ? "For the life you've made, and the life still to come." : "A little courage. A lot of heart. Your own words."}</p>
    </div>

    <div id={demoAnchor} className={styles.demo}>
      <div className={styles.demoTop}><span><span className={styles.liveDot} /> WORKING EXAMPLE</span><button type="button" onClick={reset}><RotateCcw size={13} aria-hidden="true" /> Restart</button></div>
      <nav className={styles.steps} aria-label={`${occasion} surprise chapters`}>{steps.map((label, index) => <button type="button" key={label} onClick={() => goTo(index)} aria-current={step === index ? "step" : undefined} aria-controls={`${occasion}-scene`}><span>{step > index ? <Check size={12} aria-hidden="true" /> : `0${index + 1}`}</span><small>{label}</small></button>)}</nav>
      <div id={`${occasion}-scene`} className={`${styles.scene} ${step === 0 ? styles.invitation : ""}`}>
        {step === 0 ? <>
          <Image className={styles.coverPhoto} src={photoPath(story.image)} alt={story.alt} width={1440} height={960} sizes="(max-width: 900px) 100vw, 55vw" preload unoptimized />
          <div className={styles.coverShade} />
          <div className={styles.inviteContent}><p className={styles.sceneEyebrow}>{story.edition} / FOR {recipient}</p><div className={styles.seal} aria-hidden="true">{occasion === "birthday" ? <Gift size={26} strokeWidth={1} /> : <Heart size={26} strokeWidth={1} />}</div><h2 ref={title} tabIndex={-1}>{story.invitation}</h2><p>{story.opening}</p><button type="button" className={styles.primary} onClick={() => goTo(1)}>Open your surprise <Mail size={17} aria-hidden="true" /></button><span className={styles.from}>a little world made for you, by {story.sender}</span></div>
        </> : <div className={styles.chapter} key={step}>
          <p className={styles.sceneEyebrow}>FOR {recipient} / CHAPTER 0{step + 1}</p>
          {step === 1 && <>
            <h2 ref={title} tabIndex={-1}>{occasion === "anniversary" ? "The little things. Our whole story." : occasion === "proposal" ? "The moments that led me to you." : "My favorite memories have you in them."}</h2>
            <figure className={styles.memoryPhoto}><Image src={photoPath(story.memories[memory].detail ? story.detailImage : story.image)} alt={story.memories[memory].detail ? story.detailAlt : story.alt} width={1440} height={960} sizes="(max-width: 900px) 95vw, 50vw" unoptimized /><figcaption>{story.memories[memory].caption}</figcaption></figure>
            <div className={styles.memoryText} aria-live="polite"><h3>{story.memories[memory].title}</h3><p>{story.memories[memory].text}</p></div>
            <div className={styles.memoryNav} role="group" aria-label="Choose a photo memory">{story.memories.map((item, index) => <button type="button" key={item.title} onClick={() => setMemory(index)} aria-pressed={memory === index}>Memory 0{index + 1}</button>)}</div>
          </>}
          {step === 2 && <>
            <Film className={styles.chapterIcon} size={24} aria-hidden="true" /><h2 ref={title} tabIndex={-1}>{story.filmTitle}</h2>
            <div className={styles.filmFrame}><video controls playsInline preload="none" poster={photoPath(story.image)} aria-label={`${story.title} sample memory film`} onError={() => setVideoError(true)}><source src={`/videos/surprise-examples/${occasion}.mp4`} type="video/mp4" /><track kind="captions" src={`/videos/surprise-examples/${occasion}.vtt`} srcLang="en" label="English" default />Your browser cannot play this video. Read the film below.</video></div>
            {videoError && <p role="status">The film could not load. You can still read the story below and continue your surprise.</p>}
            <p className={styles.filmNote}>12-second silent sample film · Press play to watch</p><details className={styles.transcript}><summary>Read the film</summary><p>{story.filmTranscript}</p></details>
            <p className={styles.smallNote}>This example is a film made from our original generated photos. Your own photos or a personal video message can make this chapter yours; confirm video support with your package.</p>
          </>}
          {step === 3 && <>
            <h2 ref={title} tabIndex={-1}>{story.letterTitle}</h2>
            {!letterOpen ? <div className={styles.envelope}><Mail size={46} strokeWidth={1} aria-hidden="true" /><span>To {recipient}, with love.</span><button type="button" className={styles.primary} onClick={() => setLetterOpen(true)}>Unfold the letter <Heart size={16} aria-hidden="true" /></button></div> : <article ref={letter} tabIndex={-1} className={styles.letter} aria-label="Personal sample letter"><p>Dear {recipient},</p>{story.letter.map(paragraph => <p key={paragraph}>{paragraph}</p>)}<p className={styles.signature}>{story.signature},<br />{story.sender}</p><button type="button" className={styles.textLink} onClick={() => setLetterOpen(false)}>Fold the letter</button></article>}
          </>}
          {step === 4 && <>
            <h2 ref={title} tabIndex={-1}>{story.finale}</h2>
            {occasion === "birthday" && <div className={styles.finale}>
              <div className={`${styles.candle} ${revealed ? styles.candleOut : ""}`} aria-hidden="true"><span className={styles.flame} /><span className={styles.wick} /><span className={styles.wax} /><CakeSlice size={72} strokeWidth={1} /></div>
              <p className={styles.birthdayGreeting}>Happy birthday, {recipient}.</p><p>Think of something beautiful. This wish is just for you.</p>
              <button type="button" className={styles.primary} onClick={() => setRevealed(!revealed)}>{revealed ? "Light the candle again" : "Make my wish"} <Sparkles size={16} aria-hidden="true" /></button><p role="status" className={styles.result}>{revealed ? "Your wish is safe with you. Here's to a beautiful year ahead. ♡" : ""}</p>
              {revealed && <div className={styles.confetti} aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <i key={i} style={{ left: `${5 + i * 7}%`, animationDelay: `${i % 4 * .15}s` }} />)}</div>}
            </div>}
            {occasion === "anniversary" && <div className={styles.finale}><Heart size={38} strokeWidth={1} className={styles.chapterIcon} aria-hidden="true" /><p>Some promises are made in big moments. These are for the little ones. Open each note.</p><div className={styles.promiseNotes}>{promises.map((text, index) => <button type="button" key={text} aria-expanded={promise === index} onClick={() => setPromise(promise === index ? null : index)}><span>Promise 0{index + 1} <Heart size={14} aria-hidden="true" /></span>{promise === index ? text : "A little promise for our next chapter"}</button>)}</div><p className={styles.signature}>Happy anniversary, {recipient}. Still you. Always.</p></div>}
            {occasion === "proposal" && <div className={styles.finale}>{!revealed ? <><div className={styles.questionSeal} aria-hidden="true"><Heart size={44} strokeWidth={1} /></div><p>No rush. No audience. A question from my heart to yours.</p><button type="button" className={styles.primary} onClick={() => setRevealed(true)}>Reveal the question <Heart size={16} aria-hidden="true" /></button></> : <div className={styles.questionReveal}><Image src={photoPath(proposalType === "marriage" ? story.detailImage : story.image)} alt={proposalType === "marriage" ? story.detailAlt : story.alt} width={1440} height={960} sizes="(max-width: 900px) 90vw, 45vw" unoptimized /><p ref={question} tabIndex={-1} className={styles.question}>{recipient},<br />{proposalType === "marriage" ? "will you marry me?" : "would you go on a date with me?"}</p><div className={styles.answerButtons}><button type="button" className={styles.primary} onClick={() => setAnswer("yes")}>I'd love to <Heart size={15} aria-hidden="true" /></button><button type="button" className={styles.secondary} onClick={() => setAnswer("talk")}>Let's talk</button></div><p role="status" className={styles.result}>{answer === "yes" ? "A beautiful beginning. Take the next step together, in your own words. ♡" : answer === "talk" ? "There's room for an honest conversation. Take all the time you need." : ""}</p><p className={styles.smallNote}>Demo only. No response is saved or sent.</p></div>}</div>}
          </>}
        </div>}
      </div>
      <div className={styles.chapterFooter}>{step > 0 ? <><button type="button" className={styles.back} onClick={() => goTo(step - 1)}><ArrowLeft size={15} aria-hidden="true" /> Back</button>{step < 4 ? <button type="button" className={styles.continue} onClick={() => goTo(step + 1)}>{step === 3 ? story.next : `Next: ${steps[step + 1].toLowerCase()}`} <ArrowRight size={15} aria-hidden="true" /></button> : <Link className={styles.continue} href={enquiry}>Make one for your person <ArrowRight size={15} aria-hidden="true" /></Link>}</> : <span>Tap the invitation, or explore any chapter above.</span>}</div>
      <div className={styles.demoBottom}><span>Fictional sample · Original generated photos</span><Link href={exampleHref(story.slug)}>Explore the full-page design <ArrowRight size={13} aria-hidden="true" /></Link></div>
    </div>
    <div id={occasion === "anniversary" ? "experiences" : undefined} className={styles.journey}><p className={styles.eyebrow}>ONE LINK. A WHOLE LITTLE JOURNEY.</p><div>{["A personal invitation", "Your favorite photos", "A film to feel", "Words from the heart", story.finalLabel].map((label, index) => <button key={label} type="button" onClick={() => { goTo(index); document.getElementById(demoAnchor)?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); }}><span>0{index + 1}</span>{label}<ChevronRight size={15} aria-hidden="true" /></button>)}</div><p>Your final design, media, reveal and hosting are confirmed with your package. These examples show what the experience can feel like.</p></div>
  </section>;
}
