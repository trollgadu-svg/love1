const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'src', 'app', 'love-stories', 'data', 'romanticLoveStories.ts');
let content = fs.readFileSync(filePath, 'utf-8');

const storyEnrichments = {
  "the-night-we-danced-under-city-lights": {
    imageAlt: "A city skyline at night with glittering lights, an empty viewpoint overlooking the glowing urban landscape",
    datePublished: "2024-05-10",
    dateModified: "2025-08-15",
    tags: ["city lights romance", "night dance", "romantic love story", "urban romance", "viewpoint date", "impromptu dance", "romantic moments"],
    editorialNote: "This story is an original LoveVerse narrative inspired by romantic relationship experiences. Characters and events may be adapted for storytelling while reflecting authentic romantic moments.",
    themes: ["Romantic Love", "City Lights", "Dance", "Urban Romance", "Spontaneity"],
    emotionalIntensity: 4,
    mood: "Warm, Romantic & Dreamy",
    bestReadWith: "A quiet evening on a rooftop or balcony overlooking city lights",
    readingPlaylist: "Soft jazz or romantic acoustic ballads",
    favoriteQuote: "Love isn't about finding perfection. It's about finding peace inside another person.",
    engagementQuestion: "What is the most romantic spontaneous moment you have ever experienced?",
    storyIntroduction: "This beautiful romantic love story proves that the most unforgettable moments often happen when we least expect them. What begins as a stressful week transforms into a magical night of dancing under city lights, reminding us that true romance lives in spontaneous connections and shared vulnerability. If you believe that love is found in ordinary moments made extraordinary, this heartwarming tale of an impromptu rooftop dance will stay with you. Discover how one couple turned a simple viewpoint into the setting of their most cherished memory, and learn why romance is more about presence than perfection.",
  },
  "the-sunflower-garden-promise": {
    imageAlt: "A vast sunflower field stretching toward the horizon under a golden sunset sky",
    datePublished: "2024-06-20",
    dateModified: "2025-09-25",
    tags: ["sunflower garden", "summer romance", "road trip love", "romantic love story", "nature romance", "promises", "countryside love"],
    editorialNote: "This story is an original LoveVerse narrative inspired by romantic relationship experiences. Characters and events may be adapted for storytelling while reflecting authentic romantic moments.",
    themes: ["Romantic Love", "Sunflower Garden", "Summer Romance", "Promises", "Nature"],
    emotionalIntensity: 5,
    mood: "Serene, Joyful & Nostalgic",
    bestReadWith: "A warm summer afternoon surrounded by flowers or open fields",
    readingPlaylist: "Folk acoustic or uplifting indie music",
    favoriteQuote: "Real romance isn't measured by how much you spend. It's measured by how deeply you remember.",
    engagementQuestion: "What natural setting feels most romantic to you and why?",
    storyIntroduction: "This enchanting romantic love story unfolds in a sunflower field discovered during a spontaneous summer road trip, where a simple promise between two people becomes the foundation of a lifetime together. For anyone who believes in the beauty of slow love, intentional moments, and the magic of nature, this heartwarming tale of a promise made among golden flowers will inspire you. Follow along as a spontaneous road trip leads to a field of sunflowers, a sunset conversation, and a promise that would shape an entire relationship. This story celebrates the extraordinary power of ordinary adventures shared with the right person.",
  },
  "the-bookstore-date-we-never-planned": {
    imageAlt: "A cozy independent bookstore interior with wooden shelves, warm lighting, and a small café corner",
    datePublished: "2024-07-15",
    dateModified: "2025-10-20",
    tags: ["bookstore romance", "rainy day love", "book lover story", "romantic love story", "chance meeting", "slow romance", "literary love"],
    editorialNote: "This story is an original LoveVerse narrative inspired by romantic relationship experiences. Characters and events may be adapted for storytelling while reflecting authentic romantic moments.",
    themes: ["Romantic Love", "Bookstore", "Rainy Romance", "Fate", "Literary Love"],
    emotionalIntensity: 5,
    mood: "Cozy, Whimsical & Heartfelt",
    bestReadWith: "A rainy afternoon in your favorite independent bookstore with a warm cup of coffee",
    readingPlaylist: "Soft instrumental jazz or mellow indie folk",
    favoriteQuote: "Every great story deserves a forever ending.",
    engagementQuestion: "What is your favorite memory of an unexpected encounter that led to something meaningful?",
    storyIntroduction: "This delightful romantic love story begins on a rainy Saturday when a canceled plan leads to an unexpected encounter in a small independent bookstore. What starts as a simple coincidence—two strangers reaching for the same book—blossoms into a beautiful love story built on shared passions and authentic connection. For book lovers and hopeless romantics alike, this heartwarming tale of love discovered between dusty shelves will captivate you. Follow the journey of two strangers whose lives become intertwined through conversations about stories, proving that sometimes the best chapters of our lives are the ones we never planned to write.",
  },
  "the-stargazing-night-that-changed-everything": {
    imageAlt: "A breathtaking night sky filled with stars above a dark countryside hillside, two silhouettes sitting together",
    datePublished: "2024-08-25",
    dateModified: "2025-11-30",
    tags: ["stargazing romance", "night sky love", "countryside romance", "romantic love story", "midnight conversations", "constellation love", "unforgettable night"],
    editorialNote: "This story is an original LoveVerse narrative inspired by romantic relationship experiences. Characters and events may be adapted for storytelling while reflecting authentic romantic moments.",
    themes: ["Romantic Love", "Stargazing", "Night Sky", "Midnight Conversations", "Dreams"],
    emotionalIntensity: 5,
    mood: "Magical, Introspective & Deeply Romantic",
    bestReadWith: "A clear night under the stars with someone you love",
    readingPlaylist: "Ambient space sounds or soft cinematic orchestral music",
    favoriteQuote: "Some people spend their whole lives looking for meaning in the stars. I found mine sitting beside someone who made the universe feel smaller.",
    engagementQuestion: "If you could share one dream under the stars with someone, what would it be about?",
    storyIntroduction: "This mesmerizing romantic love story captures the magic of a spontaneous stargazing night that transforms an ordinary friendship into something far deeper. When a mysterious invitation leads to a drive away from city lights, two people discover that the most profound conversations happen under an open sky. For anyone who has ever looked up at the stars and wondered about love, fate, and the universe, this emotionally rich tale will resonate deeply. Join a journey of midnight revelations, shared dreams, and the breathtaking moment when two souls realize they are written in the same constellation.",
  },
  "the-lighthouse-sunset-love-story": {
    imageAlt: "A historic lighthouse perched on a rugged cliff during a stunning golden sunset over the ocean",
    datePublished: "2024-09-30",
    dateModified: "2026-01-15",
    tags: ["lighthouse romance", "sunset love", "ocean romance", "romantic love story", "coastal love", "destination romance", "cliffside love"],
    editorialNote: "This story is an original LoveVerse narrative inspired by romantic relationship experiences. Characters and events may be adapted for storytelling while reflecting authentic romantic moments.",
    themes: ["Romantic Love", "Lighthouse", "Sunset", "Ocean", "Coastal Romance"],
    emotionalIntensity: 4,
    mood: "Breathtaking, Serene & Romantic",
    bestReadWith: "A sunset view by the ocean or a quiet evening with sea sounds playing",
    readingPlaylist: "Ocean waves ambience or cinematic piano music",
    favoriteQuote: "Some places guide ships home. Others guide hearts toward home.",
    engagementQuestion: "What coastal or lighthouse destination would you choose for a romantic getaway?",
    storyIntroduction: "This breathtaking romantic love story unfolds at a historic lighthouse where the ocean meets the sky, and where two people discover that some connections are as timeless as the tides. For those who dream of coastal romance and sunset declarations of love, this emotionally resonant tale captures the magic of finding your person in the most beautiful setting imaginable. Follow a journey of shared sunsets, ocean conversations, and the unforgettable moment when a lighthouse becomes more than a landmark—it becomes a symbol of forever. Let this story inspire you to find romance in the natural wonders of the world.",
  },
  "the-lake-house-weekend-that-became-forever": {
    imageAlt: "A serene lake house with a wooden dock extending into calm water during golden hour",
    datePublished: "2024-10-20",
    dateModified: "2026-02-28",
    tags: ["lake house romance", "weekend getaway love", "waterfront romance", "romantic love story", "peaceful love", "nature romance", "adventure love"],
    editorialNote: "This story is an original LoveVerse narrative inspired by romantic relationship experiences. Characters and events may be adapted for storytelling while reflecting authentic romantic moments.",
    themes: ["Romantic Love", "Lake House", "Weekend Getaway", "Nature", "Peaceful Romance"],
    emotionalIntensity: 4,
    mood: "Peaceful, Serene & Heartwarming",
    bestReadWith: "A quiet weekend at a lakeside cabin or cottage",
    readingPlaylist: "Soft folk acoustic or nature sound ambience",
    favoriteQuote: "Home isn't always a place. Sometimes it's a person. Sometimes it's the feeling that life is exactly where it should be.",
    engagementQuestion: "What kind of weekend getaway sounds most romantic to you—a lake house, mountain cabin, or beach resort?",
    storyIntroduction: "This heartwarming romantic love story begins with a simple message—'I found something'—that leads to a weekend at a peaceful lake house where love quietly deepens between two friends. For anyone who believes that the best relationships grow from genuine friendship and shared adventures, this touching tale of a lake house weekend will resonate deeply. From paddle boats to sunrise conversations, from campfires to starlit docks, discover how a spontaneous getaway became the turning point in a beautiful love story. This narrative celebrates the power of shared silence, authentic connection, and the moments that quietly become forever.",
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
console.log('\n✅ romanticLoveStories.ts updated successfully!');