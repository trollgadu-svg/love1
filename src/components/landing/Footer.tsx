import { FooterRoute } from "@/modules/home/surprise/HomeChrome";
import { SmartImage } from "@/components/ui/SmartImage";
import Link from "next/link";
import { ArrowRight, Heart, Instagram, Mail } from "lucide-react";
import styles from "./footer.module.css";

const groups = [
  {
    title: "Digital surprises",
    links: [
      ["Birthday surprises", "/birthday-surprise"],
      ["Anniversary surprises", "/anniversary-surprise"],
      ["Love proposal surprises", "/proposal-surprise"],
      ["Explore complete examples", "/#complete-examples"],
      ["Create a surprise page", "/create-surprise-page"],
    ],
  },
  {
    title: "Explore LoveVerse",
    links: [
      ["Relationship advice", "/relationship-advice"],
      ["Love tools", "/love-tools"],
      ["Love letters", "/love-letters"],
      ["Proposal ideas", "/proposal-ideas"],
      ["Love quotes", "/quotes/romantic-love-quotes"],
      ["Love stories", "/love-stories"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About us", "/about"],
      ["Company", "/company"],
      ["Our authors", "/authors/loveverse-editorial-team"],
      ["Editorial policy", "/editorial-policy"],
      ["Contact the team", "/contact"],
      ["Frequently asked questions", "/faq"],
    ],
  },
] as const;

const legalLinks = [
  ["Privacy", "/privacy-policy"],
  ["Terms", "/terms-and-conditions"],
  ["Disclaimer", "/disclaimer"],
  ["Affiliate disclosure", "/affiliate-disclosure"],
  ["Sitemap", "/sitemap"],
] as const;

export default function Footer() {
  return <FooterRoute>
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.invitation}>
          <div><p className={styles.eyebrow}>SMALL GESTURES. MEANINGFUL CONNECTIONS.</p><p className={styles.invitationTitle}>Make their next memory <em>a little more personal.</em></p></div>
          <Link className={styles.createButton} href="/create-surprise-page">Create a surprise <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>

        <div className={styles.main}>
          <div className={styles.brand}>
            <Link href="/" className={styles.brandLink} aria-label="LoveVerse home">
              <SmartImage src="/logo.png" alt="" width={58} height={58} className={styles.logo} />
              <span><strong>LoveVerse</strong><small>Made for meaningful moments</small></span>
            </Link>
            <p>Personalized digital surprises and thoughtful ideas for the people who matter. For every love story worth remembering.</p>
            <a className={styles.email} href="mailto:loveverse.support@gmail.com"><Mail size={15} aria-hidden="true" /><span>loveverse.support@gmail.com</span></a>
            <div className={styles.socials}>
              <a href="https://www.instagram.com/myloveverseofficial/" target="_blank" rel="noopener noreferrer" aria-label="Follow LoveVerse on Instagram"><Instagram size={18} aria-hidden="true" /></a>
              <Link href="/contact" aria-label="Contact LoveVerse"><Mail size={18} aria-hidden="true" /></Link>
              <span>A little inspiration, a lot of heart.</span>
            </div>
          </div>

          {groups.map(group => <nav key={group.title} className={styles.linkGroup} aria-label={`Footer ${group.title.toLowerCase()}`}>
            <h2>{group.title}</h2>
            <ul>{group.links.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
          </nav>)}
        </div>

        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} LoveVerse. Made with <Heart size={11} aria-label="love" /> & a little imagination.</p>
          <nav aria-label="Footer legal and site information"><ul>{legalLinks.map(([label, href]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul></nav>
        </div>
      </div>
    </footer>
  </FooterRoute>;
}
