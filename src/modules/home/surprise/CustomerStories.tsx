import { Heart, MessageCircle } from "lucide-react";
import styles from "./surprise-home.module.css";

// Owner-provided customer outcomes, Nov 18, 2026. Paraphrases, not verbatim reviews.
const stories = [
  { name: "Anvash", recipient: "A surprise for his girlfriend", text: "Anvash shared that the digital surprise he created impressed his girlfriend." },
  { name: "Amani", recipient: "A surprise for her husband", text: "Amani shared that her husband was impressed by the personal surprise she created for him." },
  { name: "Mahesh", recipient: "A proposal for his crush", text: "Mahesh shared that his proposal surprise made an impression on the person he wanted to ask." },
];
export default function CustomerStories() {
  return <section className={`${styles.container} ${styles.customerStories}`} aria-labelledby="customer-stories-title"><div className={styles.centerHeading}><p className={styles.eyebrow}>LITTLE LINKS. PERSONAL MOMENTS.</p><h2 id="customer-stories-title">Made for someone.<br /><em>Remembered by someone.</em></h2><p>Customer experiences shared with LoveVerse, summarized in our own words.</p></div><div className={styles.customerGrid}>{stories.map(story => <article key={story.name}><MessageCircle size={24} strokeWidth={1.3} aria-hidden="true" /><p>{story.text}</p><div><span className={styles.customerInitial} aria-hidden="true">{story.name[0]}</span><div><h3>{story.name}</h3><span>{story.recipient}</span></div><Heart size={18} aria-hidden="true" /></div></article>)}</div></section>;
}
