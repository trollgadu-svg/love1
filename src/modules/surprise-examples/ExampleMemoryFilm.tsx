import { occasionStories, type StoryOccasion } from "./occasion-data";
import styles from "./memory-film.module.css";

export default function ExampleMemoryFilm({ occasion }: { occasion: StoryOccasion }) {
  const story = occasionStories[occasion];
  return <section className={`${styles.section} ${styles[occasion]}`} aria-labelledby={`${occasion}-film-heading`}>
    <p className={styles.eyebrow}>A FEW MOMENTS, KEPT IN MOTION</p>
    <h2 id={`${occasion}-film-heading`}>{story.filmTitle}</h2>
    <video controls playsInline preload="none" poster={`/images/surprise-examples/${story.image}.webp`} aria-label={`${occasion} memory film`}>
      <source src={`/videos/surprise-examples/${occasion}.mp4`} type="video/mp4" />
      <track kind="captions" src={`/videos/surprise-examples/${occasion}.vtt`} srcLang="en" label="English" default />
      Your browser cannot play this film. Read the story below.
    </video>
    <p className={styles.note}>12-second silent film · Original generated sample photos</p>
    <details><summary>Read the film</summary><p>{story.filmTranscript}</p></details>
  </section>;
}
