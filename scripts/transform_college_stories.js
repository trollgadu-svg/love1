const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'src', 'app', 'love-stories', 'data', 'collegeLoveStories.ts');
let content = fs.readFileSync(filePath, 'utf-8');

const storyEnrichments = {
  "the-college-days-that-changed-us": {
    imageAlt: "A quiet college library interior with wooden tables, students studying, late afternoon sunlight streaming through windows",
    datePublished: "2024-03-15",
    dateModified: "2025-06-20",
    tags: ["college love story", "library romance", "campus love", "student romance", "first love", "nostalgic college memories", "young love"],
    editorialNote: "This story is an original LoveVerse narrative inspired by college relationship experiences. Characters and events may be adapted for storytelling while reflecting authentic romantic moments.",
    themes: ["College Love", "Library", "Campus Romance", "Nostalgia", "Young Love"],
    emotionalIntensity: 4,
    mood: "Nostalgic, Warm & Heartfelt",
    bestReadWith: "A quiet afternoon flipping through old college photographs",
    readingPlaylist: "Soft acoustic or nostalgic indie music",
    favoriteQuote: "College love is one of the purest forms of love. Because before life hardens us, we love honestly.",
    engagementQuestion: "What college memory still makes you smile today?",
    storyIntroduction: "This heartwarming college love story captures the beauty of finding connection during the most transformative years of life. Set against the backdrop of campus life, library study sessions, and rainy evening walks, this narrative explores how love born in college carries a unique purity that stays with us forever. For anyone who remembers the magic of young love, the nervousness of first conversations, and the warmth of sharing ordinary college days with someone special, this nostalgic tale will transport you back to those unforgettable years. Discover how a simple library invitation grew into one of life's most cherished chapters.",
    featured: false,
  },
  "the-girl-from-the-last-bench": {
    imageAlt: "A college classroom with wooden benches, late afternoon sunlight, an empty seat on the last bench near the window",
    datePublished: "2024-04-05",
    dateModified: "2025-07-15",
    tags: ["college love story", "classroom romance", "last bench love", "campus festival", "graduation love", "student romance", "nostalgic memories"],
    editorialNote: "This story is an original LoveVerse narrative inspired by college relationship experiences. Characters and events may be adapted for storytelling while reflecting authentic romantic moments.",
    themes: ["College Love", "Classroom", "Last Bench", "Campus Festival", "Friendship"],
    emotionalIntensity: 4,
    mood: "Nostalgic, Romantic & Bittersweet",
    bestReadWith: "A quiet evening looking through old college yearbooks",
    readingPlaylist: "Indie folk or soft acoustic playlists",
    favoriteQuote: "College is about people. The friendships that shape us. The experiences that change us. And sometimes, if we're lucky, the person who quietly walks into our life.",
    engagementQuestion: "Is there someone from your college days who left a lasting impression on you?",
    storyIntroduction: "This charming college love story proves that sometimes the most meaningful connections begin in the most unexpected places—like the last bench of a crowded classroom. What starts as a random seating arrangement during a new semester slowly blossoms into a beautiful friendship and something far deeper. For anyone who remembers the magic of college friendships, festival nights, rainy campus evenings, and the bittersweet feeling of graduation day, this heartfelt narrative will resonate deeply. Follow along as two students discover that the best parts of college life are not found in lectures or exams, but in the people we meet along the way.",
    featured: false,
  },
  "the-notes-she-never-knew-i-kept": {
    imageAlt: "A neatly organized notebook with colorful highlights, handwritten notes, and margin comments on a study desk",
    datePublished: "2024-05-20",
    dateModified: "2025-08-25",
    tags: ["college love story", "borrowed notes", "handwriting romance", "library study", "campus love", "student romance", "college friendship"],
    editorialNote: "This story is an original LoveVerse narrative inspired by college relationship experiences. Characters and events may be adapted for storytelling while reflecting authentic romantic moments.",
    themes: ["College Love", "Notes", "Library", "Study Sessions", "Friendship"],
    emotionalIntensity: 4,
    mood: "Warm, Nostalgic & Sweet",
    bestReadWith: "A cozy study nook with your old college notebooks nearby",
    readingPlaylist: "Soft piano or lo-fi study music",
    favoriteQuote: "Sometimes the most beautiful love stories don't start with grand gestures. Sometimes they begin with a notebook, a conversation, and a person kind enough to say yes.",
    engagementQuestion: "What small college moment turned into a memory you still treasure?",
    storyIntroduction: "This endearing college love story begins with something as simple as borrowing class notes—and gradually becomes one of the most meaningful relationships of a lifetime. For anyone who remembers the excitement of late-night study sessions, the comfort of shared academic struggles, and the quiet moments that slowly transform friendship into love, this heartwarming tale will feel deeply familiar. Follow the journey of two students whose connection grows through handwritten notes, campus walks, and the beautiful realization that love often arrives in the most unexpected ways—even through a request for lecture notes.",
    featured: true,
  },
  "the-train-to-college-and-her": {
    imageAlt: "A crowded morning train with passengers, window view of countryside passing by, a student holding a navy-blue backpack",
    datePublished: "2024-06-10",
    dateModified: "2025-09-05",
    tags: ["college love story", "train romance", "daily commute love", "campus romance", "young love", "nostalgic college memories", "student journey"],
    editorialNote: "This story is an original LoveVerse narrative inspired by college relationship experiences. Characters and events may be adapted for storytelling while reflecting authentic romantic moments.",
    themes: ["College Love", "Train Journey", "Daily Commute", "Campus Life", "Growing Up"],
    emotionalIntensity: 5,
    mood: "Nostalgic, Romantic & Emotional",
    bestReadWith: "A train journey with a window seat and your favorite playlist",
    readingPlaylist: "Soft indie or acoustic travel playlists",
    favoriteQuote: "Some journeys end. But some journeys stay with us forever.",
    engagementQuestion: "What daily routine unexpectedly became one of your most cherished memories?",
    storyIntroduction: "This deeply nostalgic college love story follows four years of daily train journeys that transformed a mundane commute into an unforgettable love story. For anyone who has ever found connection in unexpected places—a familiar face on a crowded platform, a shared seat by the window, conversations measured by passing stations—this heartwarming tale will resonate profoundly. From the first awkward hello to the final journey home after graduation, discover how a train became the backdrop for one of life's most beautiful chapters. A story about timing, patience, and the people who make ordinary journeys extraordinary.",
    featured: true,
  },
  "the-project-partner-i-never-forgot": {
    imageAlt: "An engineering lab with equipment, two students working together on a project late in the evening",
    datePublished: "2024-07-15",
    dateModified: "2025-10-10",
    tags: ["college love story", "project partner", "engineering love", "lab romance", "campus love", "student romance", "graduation memories"],
    editorialNote: "This story is an original LoveVerse narrative inspired by college relationship experiences. Characters and events may be adapted for storytelling while reflecting authentic romantic moments.",
    themes: ["College Love", "Project Partner", "Engineering", "Lab Work", "Teamwork"],
    emotionalIntensity: 4,
    mood: "Heartwarming, Nostalgic & Inspiring",
    bestReadWith: "A quiet evening reminiscing about your own college projects",
    readingPlaylist: "Acoustic indie or ambient study music",
    favoriteQuote: "Sometimes the most valuable thing we gain in college isn't a degree. It's a person who makes those years unforgettable.",
    engagementQuestion: "Has a classmate or project partner ever become an important part of your life?",
    storyIntroduction: "This heartwarming college love story proves that sometimes the best relationships begin with academic obligations. When two students are randomly paired for a final-year engineering project, neither expects the collaboration to become the most meaningful experience of their college years. For anyone who remembers late nights in the lab, the thrill of shared achievements, and the gradual realization that friendship has deepened into something more, this narrative will strike a familiar chord. Discover how deadlines, presentations, and technical challenges can lay the foundation for a connection that lasts far beyond graduation.",
    featured: true,
  },
  "the-canteen-table-by-the-window": {
    imageAlt: "A busy college canteen with students seated at tables, a specific table near a large window overlooking a basketball court",
    datePublished: "2024-08-20",
    dateModified: "2025-11-15",
    tags: ["college love story", "canteen romance", "campus life", "student love", "friendship to love", "nostalgic memories", "college friendship"],
    editorialNote: "This story is an original LoveVerse narrative inspired by college relationship experiences. Characters and events may be adapted for storytelling while reflecting authentic romantic moments.",
    themes: ["College Love", "Canteen", "Campus Life", "Friendship", "Growing Up"],
    emotionalIntensity: 4,
    mood: "Warm, Nostalgic & Bittersweet",
    bestReadWith: "A cup of coffee at your old college canteen or a nearby café",
    readingPlaylist: "Lo-fi beats or soft acoustic music",
    favoriteQuote: "Some places become special because of architecture. Some because of history. And some because they quietly hold pieces of our hearts.",
    engagementQuestion: "Was there a special spot on your campus where you created your favorite memories?",
    storyIntroduction: "This beautifully nostalgic college love story centers around one ordinary table in a busy campus canteen—a table that becomes the witness to a friendship, a love story, and a lifetime of memories. For anyone who has a special place on their college campus where life happened, conversations flowed, and connections deepened, this heartwarming tale will feel like coming home. From monsoon afternoons to cultural festivals, from shared meals to life-changing conversations, follow the journey of two people whose love grew naturally between coffee cups and cafeteria chaos. Sometimes the most profound chapters of our lives begin with an empty chair and a stranger's smile.",
    featured: true,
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

  // Match featured: true OR featured: false since some stories have either
  const storyStartMatch = content.match(new RegExp(`slug:\\s*${JSON.stringify(slug)}[\\s\\S]*?featured:\\s*(true|false),`));
  
  if (storyStartMatch) {
    const fullMatch = storyStartMatch[0];
    const insertAfterStr = /(featured:\s*(true|false),?)/.exec(fullMatch);
    
    if (insertAfterStr) {
      const insertAfter = insertAfterStr[1];
      const idx = content.indexOf(fullMatch);
      const afterFeatured = content.indexOf(insertAfter, idx);
      const endOfFeatured = afterFeatured + insertAfter.length;
      
      content = content.slice(0, endOfFeatured) + fieldsBlock + content.slice(endOfFeatured);
      console.log(`✓ Added fields for: ${slug}`);
    } else {
      console.log(`✗ Could not find 'featured:' for: ${slug}`);
    }
  } else {
    console.log(`✗ Could not find story: ${slug}`);
  }
}

fs.writeFileSync(filePath, content, 'utf-8');
console.log('\n✅ collegeLoveStories.ts updated successfully!');