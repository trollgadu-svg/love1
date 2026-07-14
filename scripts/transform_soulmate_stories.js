const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'src', 'app', 'love-stories', 'data', 'soulmateStories.ts');
let content = fs.readFileSync(filePath, 'utf-8');

const storyEnrichments = {
  "the-girl-who-felt-like-home": {
    imageAlt: "A cozy coffee shop interior with warm lighting, a woman sitting by the window reading a novel on a rainy evening",
    datePublished: "2024-04-10",
    dateModified: "2025-07-20",
    tags: ["soulmate story", "coffee shop romance", "finding home", "emotional connection", "peaceful love", "destiny", "soul recognition"],
    editorialNote: "This story is an original LoveVerse narrative inspired by soulmate connection experiences. Characters and events may be adapted for storytelling while reflecting authentic romantic moments.",
    themes: ["Soulmate", "Coffee Shop", "Emotional Healing", "Home", "Peace"],
    emotionalIntensity: 5,
    mood: "Calm, Deeply Emotional & Heartfelt",
    bestReadWith: "A quiet rainy evening with a warm cup of tea and soft music",
    readingPlaylist: "Soft piano or acoustic instrumental",
    favoriteQuote: "Home is not always a place. Sometimes... it's a soul.",
    engagementQuestion: "Have you ever met someone who felt familiar from the very first moment? What was that experience like?",
    storyIntroduction: "This deeply emotional soulmate story captures what it truly feels like to meet someone your soul recognizes before your mind understands why. Beginning in a small coffee shop on a rainy evening, this narrative explores the quiet, peaceful connection that defines true soulmate bonds—not dramatic fireworks, but a profound sense of coming home. If you have ever wondered what it feels like to find your person, this heartwarming tale of healing, recognition, and unconditional peace will resonate deeply. Discover why real soulmate connections feel less like finding someone new and more like meeting a part of yourself you didn't know was missing.",
  },
  "the-letter-she-wrote-before-we-met": {
    imageAlt: "A worn leather notebook open to a handwritten page describing the perfect partner, resting on a wooden table",
    datePublished: "2024-05-25",
    dateModified: "2025-08-30",
    tags: ["soulmate story", "destiny", "letter before meeting", "wedding meeting", "fate", "soul recognition", "unexpected love"],
    editorialNote: "This story is an original LoveVerse narrative inspired by soulmate connection experiences. Characters and events may be adapted for storytelling while reflecting authentic romantic moments.",
    themes: ["Soulmate", "Destiny", "Letters", "Wedding", "Fate"],
    emotionalIntensity: 5,
    mood: "Magical, Emotional & Deeply Romantic",
    bestReadWith: "A quiet evening with a journal and your favorite pen nearby",
    readingPlaylist: "Cinematic orchestral or soft piano ballads",
    favoriteQuote: "Soulmates are simply two souls who spend years searching for the same feeling. And when they finally find each other... it feels like coming home.",
    engagementQuestion: "Have you ever had a moment where you realized someone was exactly what you had been searching for without knowing it?",
    storyIntroduction: "This extraordinary soulmate story begins with a letter written years before two people ever met—a letter describing the exact person one heart was searching for. When a chance encounter at a friend's wedding brings two strangers together, they slowly discover that their connection was written long before they ever crossed paths. For anyone who believes in destiny, timing, and the beautiful mystery of how souls find each other, this emotionally rich narrative will captivate you. Follow an incredible journey of a notebook, a wedding, and the profound realization that some connections are simply meant to be.",
  },
  "the-bench-by-the-river-where-we-found-each-other": {
    imageAlt: "A peaceful riverside scene with a wooden bench beneath a large tree, golden sunset reflecting on calm water",
    datePublished: "2024-07-01",
    dateModified: "2025-10-10",
    tags: ["soulmate story", "river romance", "sketchbook love", "healing connection", "timing and destiny", "soul recognition", "finding peace"],
    editorialNote: "This story is an original LoveVerse narrative inspired by soulmate connection experiences. Characters and events may be adapted for storytelling while reflecting authentic romantic moments.",
    themes: ["Soulmate", "River", "Art", "Healing", "Timing", "Peace"],
    emotionalIntensity: 5,
    mood: "Serene, Bittersweet & Deeply Hopeful",
    bestReadWith: "A peaceful afternoon beside a river or lake with a sketchbook",
    readingPlaylist: "Ambient nature sounds or soft folk music",
    favoriteQuote: "Soulmates aren't found. They're recognized.",
    engagementQuestion: "What place in nature feels most peaceful to you, and why would it be meaningful for a soulmate connection?",
    storyIntroduction: "This beautifully serene soulmate story unfolds beside a quiet river where two strangers—both recovering from difficult seasons of life—discover that some connections arrive exactly when they are needed most. Through a dropped sketchbook page, a shared bench, and countless conversations, this narrative explores the gentle power of timing, healing, and soul recognition. For anyone who believes that love often arrives when we stop searching, this heartwarming tale of two souls finding each other during a season of letting go will inspire you. Discover why the most profound connections often begin in the simplest moments.",
  },
  "the-map-of-places-we-never-planned": {
    imageAlt: "A hand-drawn travel map notebook filled with marked destinations, notes, and memories from shared adventures",
    datePublished: "2024-08-15",
    dateModified: "2025-11-20",
    tags: ["soulmate story", "travel romance", "destiny", "adventure love", "finding home", "map of memories", "soul recognition"],
    editorialNote: "This story is an original LoveVerse narrative inspired by soulmate connection experiences. Characters and events may be adapted for storytelling while reflecting authentic romantic moments.",
    themes: ["Soulmate", "Travel", "Adventure", "Maps", "Finding Home", "Destiny"],
    emotionalIntensity: 4,
    mood: "Adventurous, Reflective & Heartwarming",
    bestReadWith: "A cozy evening planning your next adventure or looking through travel photos",
    readingPlaylist: "Indie folk or ambient travel playlists",
    favoriteQuote: "Sometimes the greatest journey of your life isn't the one you take across countries. It's the one that leads you to the person your heart has been searching for all along.",
    engagementQuestion: "If your relationship were a map, what would be the most important destinations marked on it?",
    storyIntroduction: "This adventurous soulmate story follows two travelers who meet at a photography workshop and discover that the most important destination isn't a place—it's a person. Through hand-drawn maps, spontaneous road trips, and years of shared adventures, this narrative explores how soulmate connections transform ordinary journeys into extraordinary memories. For wanderers, dreamers, and anyone who believes that home is found in another person, this heartwarming tale celebrates the beautiful truth that the best destinations are the ones we never planned. Follow a journey across maps, mountains, and the winding road to finding your forever person.",
  },
  "the-voice-note-i-never-deleted": {
    imageAlt: "A smartphone screen displaying a voice note recording, soft warm lighting suggesting a late-night conversation",
    datePublished: "2024-09-20",
    dateModified: "2026-01-05",
    tags: ["soulmate story", "voice note romance", "modern love", "digital connection", "emotional healing", "unexpected love", "soul recognition"],
    editorialNote: "This story is an original LoveVerse narrative inspired by soulmate connection experiences. Characters and events may be adapted for storytelling while reflecting authentic romantic moments.",
    themes: ["Soulmate", "Voice Notes", "Modern Love", "Digital Connection", "Healing"],
    emotionalIntensity: 5,
    mood: "Warm, Romantic & Emotionally Powerful",
    bestReadWith: "A cozy evening with headphones and your favorite playlist",
    readingPlaylist: "Soft acoustic or indie romantic playlists",
    favoriteQuote: "Maybe soulmates aren't found through grand miracles. Maybe they're recognized through thousands of tiny moments. Shared laughter. Quiet support. Unexpected comfort.",
    engagementQuestion: "What is the smallest gesture someone has made that meant the most to you?",
    storyIntroduction: "This modern soulmate story proves that love can find us in the most unexpected ways—even through a simple voice note in a group chat. What begins as a casual connection between two strangers slowly deepens into a profound bond that neither of them anticipated. For anyone who believes that soulmate connections transcend how we meet, this emotionally powerful narrative celebrates the beauty of finding your person in the digital age. From saved voice notes to life-changing revelations, discover how the smallest moments can lead to the most extraordinary love stories. A testament to the power of presence, kindness, and the courage to let someone truly see you.",
  },
};

for (const [slug, enrichment] of Object.entries(storyEnrichments)) {
  const {
    imageAlt,
    datePublished,
    dateModified,
    tags,
    editorialNote,
    themes,
    emotionalIntensity,
    mood,
    bestReadWith,
    readingPlaylist,
    favoriteQuote,
    engagementQuestion,
    storyIntroduction,
  } = enrichment;

  const fieldsBlock = `
    imageAlt:
      ${JSON.stringify(imageAlt)},

    datePublished: ${JSON.stringify(datePublished)},
    dateModified: ${JSON.stringify(dateModified)},
    tags: ${JSON.stringify(tags, null, 2).replace(/\n/g, '\n    ')},

    editorialNote: ${JSON.stringify(editorialNote)},

    themes: ${JSON.stringify(themes, null, 2).replace(/\n/g, '\n    ')},

    emotionalIntensity: ${emotionalIntensity},
    mood: ${JSON.stringify(mood)},

    bestReadWith: ${JSON.stringify(bestReadWith)},

    readingPlaylist: ${JSON.stringify(readingPlaylist)},

    favoriteQuote: ${JSON.stringify(favoriteQuote)},

    engagementQuestion: ${JSON.stringify(engagementQuestion)},

    storyIntroduction:
      ${JSON.stringify(storyIntroduction)},
`;

  const storyStartMatch = content.match(new RegExp(`slug:\\s*${JSON.stringify(slug)}[\\s\\S]*?featured:\\s*true,`));
  
  if (storyStartMatch) {
    const fullMatch = storyStartMatch[0];
    const insertAfterStr = /(featured:\s*true,?)/.exec(fullMatch);
    
    if (insertAfterStr) {
      const insertAfter = insertAfterStr[1];
      const idx = content.indexOf(fullMatch);
      const afterFeatured = content.indexOf(insertAfter, idx);
      const endOfFeatured = afterFeatured + insertAfter.length;
      
      content = content.slice(0, endOfFeatured) + fieldsBlock + content.slice(endOfFeatured);
      console.log(`✓ Added fields for: ${slug}`);
    } else {
      console.log(`✗ Could not find 'featured: true' for: ${slug}`);
    }
  } else {
    console.log(`✗ Could not find story: ${slug}`);
  }
}

fs.writeFileSync(filePath, content, 'utf-8');
console.log('\n✅ soulmateStories.ts updated successfully!');