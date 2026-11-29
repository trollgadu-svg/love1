import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check, ChevronDown, Globe2, Heart, Images, Mail, MessageCircle, MousePointer2, Play, Smartphone, Sparkles } from "lucide-react";
import { packages } from "@/modules/create-surprise/data/pricing";
import { surpriseEnquiryHref, surprisePrices } from "@/lib/surprise-enquiry";
import SurprisePriceNote, { SurpriseUsdPrice } from "@/components/surprise/SurprisePriceNote";
import { homepageFaqs, occasions } from "./data";
import SurprisePreview from "./SurprisePreview";
import ExampleGallery from "@/modules/surprise-examples/ExampleGallery";
import CustomerStories from "./CustomerStories";
import styles from "./surprise-home.module.css";

const steps = [
  { icon: MousePointer2, title: "Pick their kind of magic", text: "Start with a birthday, anniversary or proposal. Explore the demos and find a style that feels like them." },
  { icon: Images, title: "Make it unmistakably yours", text: "Tell us your date, time zone and idea. Agree on your package, then share your words and permitted photos." },
  { icon: Heart, title: "Review. Reveal. Remember.", text: "Review the finished page with the team. When it’s ready, share the link at a moment that’s just right." },
];

export default function DigitalSurpriseHome() {
  return <div className={styles.page}>
    <section className={`${styles.container} ${styles.hero}`} aria-labelledby="home-title">
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow}><span className={styles.tinyStar}>✳</span> THE PERSONAL SURPRISE STUDIO</p>
        <h1 id="home-title">Digital surprises.<br /><em>Real butterflies.</em></h1>
        <p className={styles.heroDescription}>Your photos. Your words. Their favorite moment. Create a personalized birthday, anniversary or love proposal surprise website that feels like <em>only you</em> could have made it.</p>
        <div className={styles.heroButtons}><Link href="#experiences" className={styles.primary}>Find their surprise <ArrowRight size={18} aria-hidden="true" /></Link><Link href="#complete-examples" className={styles.previewLink}><span><Play size={13} fill="currentColor" aria-hidden="true" /></span>See complete examples</Link></div>
        <div className={styles.heroPrice}>A little something special, from <strong>₹{surprisePrices.Essential}</strong><SurpriseUsdPrice plan="Essential" /></div>
        <div className={styles.heroChecks}><span><Check size={14} aria-hidden="true" /> Made personal</span><span><Check size={14} aria-hidden="true" /> Preview before sharing</span><span><Check size={14} aria-hidden="true" /> Mobile friendly</span></div>
      </div>
      <SurprisePreview />
    </section>

    <div className={styles.ribbon}><span>A little more thoughtful.</span><Sparkles size={17} aria-hidden="true" /><span>A lot more personal.</span><Sparkles size={17} aria-hidden="true" /><span>All in one little link.</span></div>

    <section id="experiences" className={`${styles.container} ${styles.section}`} aria-labelledby="experiences-title">
      <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>CHOOSE THE OCCASION</p><h2 id="experiences-title">Big feelings.<br /><em>Beautiful little surprises.</em></h2></div><p>A birthday wish they can open. A story you can revisit. A question they’ll always remember. Start with your moment.</p></div>
      <div className={styles.occasionGrid}>{occasions.map((occasion, index) => <article key={occasion.id} className={styles.occasionCard}>
        <Link href={occasion.href} className={`${styles.occasionVisual} ${styles[occasion.color]}`} aria-label={`Explore ${occasion.name.toLowerCase()} surprise websites`}>
          <span className={styles.cardIndex}>0{index + 1} / THE {occasion.name.toUpperCase()} EDIT</span>
          <div className={styles.miniPage}><span className={styles.miniEyebrow}>{occasion.previewNote}</span><span className={styles.miniTitle}>{occasion.previewTitle}</span><Image src={occasion.image} alt={occasion.alt} width={430} height={270} sizes="(max-width: 720px) 85vw, 360px" /><span className={styles.miniBottom}><Heart size={12} aria-hidden="true" /> a page full of you</span></div>
          <span className={styles.visualArrow}><ArrowRight size={20} aria-hidden="true" /></span>
        </Link>
        <div className={styles.occasionCopy}><p className={styles.eyebrow}>{occasion.eyebrow}</p><h3><Link href={occasion.href}>{occasion.title}</Link></h3><p>{occasion.description}</p><Link href={occasion.href} className={styles.textLink}>Explore {occasion.name.toLowerCase()} surprises <ArrowRight size={16} aria-hidden="true" /></Link></div>
      </article>)}</div>
      <Link href="/create-surprise-page" className={styles.allExperiences}>Something a little different in mind? Explore all digital surprise experiences <ArrowRight size={16} aria-hidden="true" /></Link>
    </section>

    <ExampleGallery variant="home" />

    <section className={styles.storySection} aria-labelledby="story-title"><div className={`${styles.container} ${styles.storyGrid}`}>
      <div className={styles.storyArt} aria-label="Example elements of a personalized digital gift"><span className={styles.artNote}>the things only you know</span><div className={styles.memoryPhoto}><Image src="/images/surprise-home/birthday-art.webp" alt="Original LoveVerse birthday illustration with a cake and a personal letter" width={280} height={330} sizes="(max-width: 720px) 55vw, 270px" /><span>our kind of perfect ♡</span></div><div className={styles.paperLetter}><Mail size={20} aria-hidden="true" /><p>“If I could give you one thing, it would be the way I see you.”</p><span>YOUR WORDS, BEAUTIFULLY FRAMED</span></div><div className={styles.memoryTag}><Heart size={15} aria-hidden="true" /> A memory worth opening.</div></div>
      <div className={styles.storyCopy}><p className={styles.eyebrow}>MORE THAN A HAPPY BIRTHDAY TEXT</p><h2 id="story-title">It’s a website.<br /><em>It feels like a gift.</em></h2><p>A personalized digital surprise brings the little things together: the photo that makes you both laugh, the story behind your song, the words you’ve been meaning to say.</p><p>Choose the experience that fits. Add a birthday letter, an anniversary memory timeline or a thoughtful proposal reveal, with features matched to your package.</p><div className={styles.featureList}><span><Images size={18} aria-hidden="true" /> Your photos & shared memories</span><span><Mail size={18} aria-hidden="true" /> A message in your own words</span><span><Smartphone size={18} aria-hidden="true" /> One link, ready for their phone</span></div><Link href="/create-surprise-page#lab" className={styles.textLink}>Take a closer look at the demos <ArrowRight size={16} aria-hidden="true" /></Link></div>
    </div></section>

    <CustomerStories />

    <section id="how-it-works" className={`${styles.container} ${styles.section}`} aria-labelledby="process-title"><div className={styles.centerHeading}><p className={styles.eyebrow}>FROM “I HAVE AN IDEA” TO “OPEN THIS”</p><h2 id="process-title">You bring the memories.<br /><em>We help make the moment.</em></h2></div><div className={styles.steps}>{steps.map((step, index) => <article key={step.title}><div className={styles.stepTop}><span>0{index + 1}</span><step.icon size={23} strokeWidth={1.4} aria-hidden="true" /></div><h3>{step.title}</h3><p>{step.text}</p></article>)}</div><p className={styles.processNote}>No design skills needed. Delivery, hosting and revisions are agreed with you before ordering.</p></section>

    <section id="pricing" className={styles.pricingSection} aria-labelledby="pricing-title"><div className={styles.container}><div className={styles.centerHeading}><p className={styles.eyebrow}>THOUGHTFUL DOESN’T HAVE TO MEAN EXPENSIVE</p><h2 id="pricing-title">Small price.<br /><em>Very big feelings.</em></h2><p>Three ways to make it personal. Choose a starting point; we’ll confirm the details with you.</p></div><div className={styles.priceGrid}>{packages.slice(0, 3).map((plan, index) => <article key={plan.name} className={`${styles.priceCard} ${index === 1 ? styles.featuredPlan : ""}`}>
      {index === 1 && <span className={styles.planBadge}><Sparkles size={13} aria-hidden="true" /> A LITTLE EXTRA MAGIC</span>}<span className={styles.planNumber}>0{index + 1}</span><h3>{plan.name}</h3><p className={styles.planDescription}>{index === 0 ? "A personal page, beautifully simple." : index === 1 ? "A fuller story, with your song and memories." : "A cinematic reveal with a personal finish."}</p><div className={styles.price}>{plan.price}<span>one-time package</span></div><SurpriseUsdPrice plan={plan.name} /><ul>{plan.features.slice(0, 6).map(feature => <li key={feature}><Check size={15} aria-hidden="true" />{feature}</li>)}</ul><Link href={surpriseEnquiryHref("other", plan.name, "home")} className={index === 1 ? styles.primary : styles.outline}>Enquire about {plan.name} <ArrowRight size={16} aria-hidden="true" /></Link>
    </article>)}</div><SurprisePriceNote /><p className={styles.customQuote}>A completely custom idea? <Link href={surpriseEnquiryHref("other", "Custom", "home")}>Tell us what you’re imagining <ArrowRight size={15} aria-hidden="true" /></Link></p></div></section>

    <section className={`${styles.container} ${styles.worldSection}`} aria-labelledby="world-title"><div className={styles.worldIcon}><Globe2 size={35} strokeWidth={1.25} aria-hidden="true" /></div><div><p className={styles.eyebrow}>DIFFERENT TIME ZONES. SAME BUTTERFLIES.</p><h2 id="world-title">From India to the USA.<br /><em>Or just across the room.</em></h2><p>Plan an online birthday surprise, an anniversary gift or a long-distance love proposal around their local time. Include the recipient’s time zone and reveal date in your enquiry so we can confirm what’s possible.</p></div><Link href={surpriseEnquiryHref("other", "", "home")} className={styles.outline}>Let’s plan their moment <ArrowRight size={17} aria-hidden="true" /></Link></section>

    <section id="surprise-faq" className={`${styles.container} ${styles.faqSection}`} aria-labelledby="faq-title"><div><p className={styles.eyebrow}>THE LITTLE DETAILS</p><h2 id="faq-title">A few things<br /><em>you might be wondering.</em></h2><p>Something else on your mind?<br /><Link href="/contact" className={styles.textLink}>Talk to a real person <MessageCircle size={16} aria-hidden="true" /></Link></p></div><div className={styles.faqList}>{homepageFaqs.map(faq => <details key={faq.question}><summary>{faq.question}<ChevronDown size={18} aria-hidden="true" /></summary><p>{faq.answer}</p></details>)}</div></section>

    <section className={styles.finalSection} aria-labelledby="final-title"><div className={styles.container}><Heart size={31} strokeWidth={1.2} aria-hidden="true" /><p className={styles.eyebrow}>SOMEONE’S FAVORITE MOMENT STARTS WITH YOU</p><h2 id="final-title">Make them feel<br /><em>a little more loved.</em></h2><p>A birthday. An anniversary. A question that changes everything.<br />Let’s make a digital surprise that feels like your story.</p><Link href={surpriseEnquiryHref("other", "", "home")} className={styles.lightButton}>Plan my surprise <ArrowRight size={18} aria-hidden="true" /></Link><Link href="#experiences" className={styles.finalSecondary}>I’d like to explore first <ArrowDown size={14} aria-hidden="true" /></Link></div></section>
  </div>;
}
