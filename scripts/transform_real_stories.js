const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'src', 'app', 'love-stories', 'data', 'realLoveStories.ts');
let content = fs.readFileSync(filePath, 'utf-8');

// Define the enrichment data for each story by slug
const storyEnrichments = {
  "the-train-station-that-changed-my-life": {
    imageAlt: "A crowded rainy train station platform with passengers waiting, a woman holding a coffee cup near platform number four",
    datePublished: "2024-06-15",
    dateModified: "2025-09-10",
    tags: ["train station love", "destiny story", "rainy day romance", "real love story", "fate", "unexpected meeting", "authentic romance"],
    editorialNote: "This story is an original LoveVerse narrative inspired by real relationship experiences. Characters and events may be adapted for storytelling while reflecting authentic romantic moments.",
    themes: ["Real Love", "Destiny", "Train Station", "Rainy Romance", "New Beginnings"],
    emotionalIntensity: 4,
    mood: "Warm, Nostalgic & Hopeful",
    bestReadWith: "A quiet rainy evening with a warm cup of tea",
    readingPlaylist: "Soft jazz or acoustic rain sounds",
    favoriteQuote: "Home is not always a place. Sometimes... it's a person.",
    engagementQuestion: "Have you ever met someone unexpectedly who changed your life? What happened?",
    storyIntroduction: "This beautiful real love story proves that destiny often arrives when we least expect it. What starts as a rainy evening at a crowded train station becomes an unforgettable connection between two strangers. If you believe in fate, serendipity, or simply the magic of unexpected meetings, this heartwarming tale of love found in ordinary moments will remind you that sometimes the most important journeys begin with a delayed train. Read on for an emotional real love story that celebrates the beauty of chance encounters and the power of authentic connection.",
  },
  "the-library-note-that-found-me": {
    imageAlt: "A cozy public library interior with wooden shelves, a person reading a book at a table near a window",
    datePublished: "2024-07-20",
    dateModified: "2025-10-05",
    tags: ["library romance", "love letters", "hidden notes", "book love story", "real love story", "fate and destiny", "slow burn romance"],
    editorialNote: "This story is an original LoveVerse narrative inspired by real relationship experiences. Characters and events may be adapted for storytelling while reflecting authentic romantic moments.",
    themes: ["Real Love", "Library", "Letters", "Fate", "Slow Romance", "Books"],
    emotionalIntensity: 5,
    mood: "Whimsical, Heartfelt & Nostalgic",
    bestReadWith: "A cozy corner in your favorite library or bookstore",
    readingPlaylist: "Soft indie folk or classical piano",
    favoriteQuote: "Sometimes love doesn't arrive through grand gestures. Sometimes it begins with a forgotten message, a dusty book, and a stranger brave enough to write back.",
    engagementQuestion: "What is the most unexpected way you have ever connected with someone?",
    storyIntroduction: "This enchanting real love story begins with a forgotten note hidden inside an old library book, sparking an anonymous correspondence that changes two lives forever. For anyone who believes in the magic of words and the power of unexpected connections, this heartwarming tale of love discovered between dusty shelves will inspire you. Follow along as two strangers share their deepest thoughts through handwritten letters, slowly building a bond that transcends the pages they write on. If you love stories about fate, friendship, and the gentle unfolding of true love, this narrative will capture your heart.",
  },
  "the-photograph-that-waited-twenty-years": {
    imageAlt: "A dusty attic with old cardboard boxes, a faded vintage photograph held in someone's hands showing a young woman by a lake",
    datePublished: "2024-08-10",
    dateModified: "2025-11-15",
    tags: ["first love reunion", "lost love", "vintage photograph", "real love story", "second chances", "destiny", "nostalgic love"],
    editorialNote: "This story is an original LoveVerse narrative inspired by real relationship experiences. Characters and events may be adapted for storytelling while reflecting authentic romantic moments.",
    themes: ["Real Love", "Second Chances", "Nostalgia", "First Love", "Reunion", "Destiny"],
    emotionalIntensity: 5,
    mood: "Bittersweet, Nostalgic & Deeply Emotional",
    bestReadWith: "A quiet afternoon leafing through old photographs",
    readingPlaylist: "Melancholic piano or soft orchestral ballads",
    favoriteQuote: "Sometimes the greatest regrets are not the things we did. They are the things we never found the courage to do.",
    engagementQuestion: "If you could go back and tell your first love one thing, what would it be?",
    storyIntroduction: "This deeply moving real love story spans twenty years, two lives, and a photograph that never faded from memory. When a chance discovery in a dusty attic reawakens a love story from the past, it proves that some connections are too powerful to be forgotten by time. Perfect for anyone who believes in second chances, this emotional tale of lost love and unexpected reunion will resonate deeply. Follow this incredible journey of a first love interrupted by life, preserved by memory, and finally given the ending it always deserved. A truly unforgettable real love story about patience, destiny, and the courage to try again.",
  },
  "the-wrong-number-that-became-my-forever": {
    imageAlt: "A person holding a smartphone with text messages on screen, sitting alone in a dimly lit apartment at night",
    datePublished: "2024-09-05",
    dateModified: "2026-01-20",
    tags: ["wrong number love", "text message romance", "modern love story", "real love story", "unexpected connection", "long distance romance", "destiny"],
    editorialNote: "This story is an original LoveVerse narrative inspired by real relationship experiences. Characters and events may be adapted for storytelling while reflecting authentic romantic moments.",
    themes: ["Real Love", "Modern Romance", "Destiny", "Long Distance", "Unexpected Love"],
    emotionalIntensity: 4,
    mood: "Heartwarming, Playful & Inspiring",
    bestReadWith: "A cozy evening with your phone on silent, ready to disconnect",
    readingPlaylist: "Acoustic love songs or contemporary indie",
    favoriteQuote: "Sometimes the greatest love stories begin exactly where nobody was looking.",
    engagementQuestion: "Have you ever connected with someone in an unexpected way? What happened?",
    storyIntroduction: "This incredible real love story began with a simple mistake—a text message sent to the wrong number. What followed was an unexpected friendship that blossomed across hundreds of miles and countless late-night conversations. For anyone who believes that love can find us in the most unlikely ways, this heartwarming tale of modern romance proves that destiny does not always follow a straight path. From a wrong number to a forever love, this story celebrates the beautiful unpredictability of life and the connections that change everything. If you need proof that magic still exists in the digital age, this real love story will restore your faith.",
  },
  "the-seat-27a-love-story": {
    imageAlt: "An airplane window view of golden sunrise above clouds, silhouette of a passenger sleeping in the adjacent seat",
    datePublished: "2024-10-01",
    dateModified: "2026-02-10",
    tags: ["airplane romance", "travel love story", "stranger on a flight", "real love story", "destination love", "chance meeting", "journey romance"],
    editorialNote: "This story is an original LoveVerse narrative inspired by real relationship experiences. Characters and events may be adapted for storytelling while reflecting authentic romantic moments.",
    themes: ["Real Love", "Travel", "Airplane Romance", "Chance Meeting", "Adventure"],
    emotionalIntensity: 4,
    mood: "Romantic, Adventurous & Breathtaking",
    bestReadWith: "A window seat on your next flight or a cozy travel-themed café",
    readingPlaylist: "Ambient travel playlists or indie folk",
    favoriteQuote: "Sometimes life delays your journey for a reason. Sometimes the destination you planned isn't nearly as important as the person you meet along the way.",
    engagementQuestion: "What is the most meaningful conversation you have ever had with a stranger while traveling?",
    storyIntroduction: "This breathtaking real love story began on a delayed flight where two strangers found themselves seated beside each other at 30,000 feet. What started as casual conversation during unexpected turbulence transformed into a connection that would span years, cities, and countless adventures. For anyone who loves travel romance or believes that the best stories begin when plans go wrong, this narrative will captivate you. From a middle seat on a crowded plane to a lifetime of memories, this is a real love story about how the most important destinations are sometimes the ones we never planned to visit.",
  },
  "the-coffee-shop-promise": {
    imageAlt: "A cozy coffee shop interior with warm lighting, wooden tables, rain visible through the window, a notebook on the table",
    datePublished: "2024-11-12",
    dateModified: "2026-03-01",
    tags: ["coffee shop romance", "promise story", "real love story", "healing love", "second chances", "emotional journey", "authentic connection"],
    editorialNote: "This story is an original LoveVerse narrative inspired by real relationship experiences. Characters and events may be adapted for storytelling while reflecting authentic romantic moments.",
    themes: ["Real Love", "Coffee Shop", "Healing", "Promises", "New Beginnings", "Emotional Growth"],
    emotionalIntensity: 5,
    mood: "Emotional, Healing & Deeply Hopeful",
    bestReadWith: "A quiet morning at your favorite coffee shop with a journal nearby",
    readingPlaylist: "Soft folk acoustic or mellow indie",
    favoriteQuote: "Sometimes love doesn't arrive dramatically. Sometimes it sits down beside you in a small coffee shop, asks if you're okay, and quietly changes your entire future.",
    engagementQuestion: "What small promise has someone made to you that changed your life?",
    storyIntroduction: "This powerful real love story proves that sometimes the most transformative connections begin during our lowest moments. When a stranger in a coffee shop asks a simple question—'Are you okay?'—it sparks a friendship that would heal, inspire, and ultimately change two lives forever. For anyone who has ever felt lost or wondered if things would get better, this emotional story of hope, promise, and rediscovery will resonate deeply. Follow along as two people build something beautiful from the ashes of difficult seasons, proving that real love often arrives when we least expect it and need it most.",
  },
  "the-lost-wallet-that-found-love": {
    imageAlt: "A busy city street scene with pedestrians, a person holding out a brown leather wallet to return it to its owner",
    datePublished: "2024-12-01",
    dateModified: "2026-04-15",
    tags: ["lost and found love", "city romance", "honesty story", "real love story", "chance encounter", "everyday romance", "destiny"],
    editorialNote: "This story is an original LoveVerse narrative inspired by real relationship experiences. Characters and events may be adapted for storytelling while reflecting authentic romantic moments.",
    themes: ["Real Love", "City Romance", "Honesty", "Fate", "Everyday Magic"],
    emotionalIntensity: 4,
    mood: "Lighthearted, Romantic & Uplifting",
    bestReadWith: "A sunny afternoon at a sidewalk café in your favorite city",
    readingPlaylist: "Upbeat indie pop or feel-good acoustic",
    favoriteQuote: "Sometimes life hides extraordinary gifts inside ordinary accidents. Sometimes losing something leads to finding something far greater.",
    engagementQuestion: "What small act of kindness has led to an unexpected connection in your life?",
    storyIntroduction: "This delightful real love story proves that sometimes the worst days lead to the best beginnings. When a stressful day gets even worse with a lost wallet, an unexpected act of honesty from a stranger sets off a chain of events that neither of them could have predicted. For anyone who believes in serendipity or simply loves a heartwarming tale of how small moments can change everything, this story will charm you. From a busy city street to a lifetime together, this real love story celebrates the beautiful truth that sometimes what we lose is exactly what leads us to what we needed most.",
  },
};

// For each story in the file, we need to add the missing fields.
// The strategy: find each story object by its slug, and inject the new fields
// between `featured: true,` (or the last field before `sections:`)

// Process each story enrichment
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

  // Build the fields block to insert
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

  // Find the slug line and then find the `featured:` line after it
  // Then insert the new fields after the `featured: true,` line
  const slugRegex = new RegExp(`slug:\\s*${JSON.stringify(slug)}`);
  
  // Find the story block: from slug to sections:
  const storyStartMatch = content.match(new RegExp(`${slugRegex.source}[\\s\\S]*?featured:\\s*true,`));
  
  if (storyStartMatch) {
    const matchStr = storyStartMatch[0];
    const fullMatch = storyStartMatch[0];
    const insertAfterStr = /(featured:\s*true,?)/.exec(fullMatch);
    
    if (insertAfterStr) {
      const insertAfter = insertAfterStr[1];
      // Replace just the first occurrence after this slug
      const idx = content.indexOf(matchStr);
      const afterFeatured = content.indexOf(insertAfter, idx);
      const endOfFeatured = afterFeatured + insertAfter.length;
      
      // Insert after featured line
      content = content.slice(0, endOfFeatured) + fieldsBlock + content.slice(endOfFeatured);
      console.log(`✓ Added fields for: ${slug}`);
    } else {
      console.log(`✗ Could not find 'featured: true' for: ${slug}`);
    }
  } else {
    console.log(`✗ Could not find story: ${slug}`);
  }
}

// Write the updated file
fs.writeFileSync(filePath, content, 'utf-8');
console.log('\n✅ File updated successfully!');