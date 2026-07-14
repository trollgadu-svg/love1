/**
 * LoveVerse OG Image Generator
 * Generates premium 1200x630 Open Graph images for all pages
 * Luxury dark navy brand with fuchsia/pink/gold gradients
 */

const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const OUTPUT_DIR = path.join(__dirname, '..', 'public', 'og');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const IMAGES = [
  // === Core Pages ===
  { filename: 'loveverse-og.jpg', title: 'LoveVerse', subtitle: 'Where Love Stories Begin', colors: ['#0B0D2B','#1A0A2E','#2D0842'], icon: '\u221E' },
  { filename: 'home-og.jpg', title: 'Welcome to LoveVerse', subtitle: 'Create Unforgettable Romantic Moments', colors: ['#0B0D2B','#1A0A2E','#2D0842'], icon: '\u2764' },
  { filename: 'about-og.jpg', title: 'About LoveVerse', subtitle: 'Every Love Story Deserves to Be Remembered', colors: ['#0B0D2B','#14102E','#2D0842'], icon: '\u2726' },
  { filename: 'contact-og.jpg', title: 'Contact LoveVerse', subtitle: "We'd Love to Hear From You", colors: ['#0B0D2B','#14102E','#1A0A2E'], icon: '\u2709' },

  // === Love Letter Generator ===
  { filename: 'love-letter-generator.jpg', title: 'AI Love Letter Generator', subtitle: 'Create Beautiful Romantic Letters Instantly', colors: ['#0B0D2B','#1A0A2E','#2D0842'], icon: '\u270D' },
  { filename: 'love-letters.jpg', title: 'Love Letters', subtitle: 'Hand-Crafted Examples for Every Relationship', colors: ['#0B0D2B','#1A0528','#3A0A35'], icon: '\u2665' },

  // === Love Letter Categories ===
  { filename: 'romantic-love-letters.jpg', title: 'Romantic Love Letters', subtitle: 'Heartfelt Messages & Templates for Every Romance', colors: ['#0B0D2B','#1A0528','#3A0A35'], icon: '\u2764' },
  { filename: 'anniversary-love-letters.jpg', title: 'Anniversary Love Letters', subtitle: 'Celebrate Your Love Journey with Beautiful Words', colors: ['#0B0D2B','#14102E','#2E1525'], icon: '\u2726' },
  { filename: 'birthday-love-letters.jpg', title: 'Birthday Love Letters', subtitle: 'Heartfelt Birthday Wishes for Your Special Someone', colors: ['#0B0D2B','#1A0528','#2E1525'], icon: '\u2605' },
  { filename: 'apology-love-letters.jpg', title: 'Apology Love Letters', subtitle: 'Sincere Words to Heal and Rebuild Trust', colors: ['#0B0D2B','#2D0808','#1A0A2E'], icon: '\u2661' },
  { filename: 'deep-love-letters.jpg', title: 'Deep Love Letters', subtitle: 'Profound Emotional Letters from the Heart', colors: ['#0B0D2B','#14102E','#2D0842'], icon: '\u221E' },
  { filename: 'first-love-letter.jpg', title: 'First Love Letter', subtitle: 'Your First Step into a Lifetime of Love', colors: ['#0B0D2B','#1A0A2E','#3A0A35'], icon: '\u2665' },
  { filename: 'good-morning-love-letters.jpg', title: 'Good Morning Love Letters', subtitle: 'Start Their Day with Warmth and Affection', colors: ['#0B0D2B','#0F1A2E','#1A2A35'], icon: '\u2600' },
  { filename: 'good-night-love-letters.jpg', title: 'Good Night Love Letters', subtitle: 'End Their Day with Sweet Dreams and Love', colors: ['#0B0D2B','#1A0528','#2E1525'], icon: '\u263E' },
  { filename: 'long-distance-love-letters.jpg', title: 'Long Distance Love Letters', subtitle: 'Love Knows No Distance When Words Connect Hearts', colors: ['#0B0D2B','#0F142E','#1A2A35'], icon: '\u2708' },
  { filename: 'long-love-letters.jpg', title: 'Long Love Letters', subtitle: 'Expansive Letters for Your Deepest Feelings', colors: ['#0B0D2B','#1A0A2E','#2D0842'], icon: '\u2665' },
  { filename: 'short-love-letters.jpg', title: 'Short Love Letters', subtitle: 'Powerful Love in Just a Few Lines', colors: ['#0B0D2B','#14102E','#2D0842'], icon: '\u2661' },
  { filename: 'missing-you-love-letters.jpg', title: 'Missing You Love Letters', subtitle: 'When Your Heart Longs for Someone Special', colors: ['#0B0D2B','#2D0808','#1A0A2E'], icon: '\u2661' },
  { filename: 'proposal-love-letters.jpg', title: 'Proposal Love Letters', subtitle: 'The Perfect Words to Ask for Forever', colors: ['#0B0D2B','#1A0528','#2D0842'], icon: '\u2764' },
  { filename: 'valentines-love-letters.jpg', title: "Valentine's Love Letters", subtitle: 'Romantic Letters for the Most Romantic Day', colors: ['#0B0D2B','#1A0528','#3A0A35'], icon: '\u2764' },
  { filename: 'love-letters-for-boyfriend.jpg', title: 'Love Letters for Boyfriend', subtitle: 'Sweet Messages for the Man You Love', colors: ['#0B0D2B','#0F142E','#1A2A35'], icon: '\u2665' },
  { filename: 'love-letters-for-girlfriend.jpg', title: 'Love Letters for Girlfriend', subtitle: 'Romantic Words for the One Who Stole Your Heart', colors: ['#0B0D2B','#1A0528','#3A0A35'], icon: '\u2764' },
  { filename: 'love-letters-for-husband.jpg', title: 'Love Letters for Husband', subtitle: 'Express Your Love for Your Beloved Husband', colors: ['#0B0D2B','#14102E','#2D0842'], icon: '\u2661' },
  { filename: 'love-letters-for-wife.jpg', title: 'Love Letters for Wife', subtitle: 'Beautiful Words for Your Beautiful Wife', colors: ['#0B0D2B','#1A0528','#3A0A35'], icon: '\u2665' },

  // === Love Tools ===
  { filename: 'love-calculator.jpg', title: 'Love Calculator', subtitle: 'Discover Your Love Compatibility Score', colors: ['#0B0D2B','#1A0528','#3A0A35'], icon: '\u2665' },
  { filename: 'zodiac-compatibility.jpg', title: 'Zodiac Compatibility', subtitle: 'Find Your Perfect Astrological Match', colors: ['#0B0D2B','#0F142E','#201A3A'], icon: '\u2661' },
  { filename: 'soulmate-calculator.jpg', title: 'Soulmate Calculator', subtitle: 'Calculate Your Soulmate Connection', colors: ['#0B0D2B','#1A0A2E','#2E0A30'], icon: '\u221E' },
  { filename: 'relationship-compatibility-test.jpg', title: 'Relationship Compatibility', subtitle: 'Test Your Relationship Strength', colors: ['#0B0D2B','#14102E','#2D0842'], icon: '\u2661' },
  { filename: 'name-compatibility-calculator.jpg', title: 'Name Compatibility', subtitle: 'See How Your Names Match in Love', colors: ['#0B0D2B','#1A0528','#2D0842'], icon: '\u2665' },
  { filename: 'love-language-quiz.jpg', title: 'Love Language Quiz', subtitle: 'Discover Your Primary Love Language', colors: ['#0B0D2B','#1A0528','#2D0842'], icon: '\u2661' },
  { filename: 'green-flag-test.jpg', title: 'Green Flag Test', subtitle: 'Discover Healthy Relationship Signs', colors: ['#0B0D2B','#052D1A','#0A3A28'], icon: '\u2714' },
  { filename: 'red-flag-test.jpg', title: 'Red Flag Test', subtitle: 'Check Relationship Warning Signs', colors: ['#0B0D2B','#2D0808','#3A0A0A'], icon: '\u26A0' },
  { filename: 'toxic-relationship-test.jpg', title: 'Toxic Relationship Test', subtitle: 'Is Your Relationship Healthy or Toxic?', colors: ['#0B0D2B','#2D0808','#3A0A0A'], icon: '\u26A0' },
  { filename: 'love-bombing-test.jpg', title: 'Love Bombing Test', subtitle: 'Recognize Manipulative Relationship Patterns', colors: ['#0B0D2B','#2D0808','#3A0A0A'], icon: '\u26A0' },
  { filename: 'love-percentage-calculator.jpg', title: 'Love Percentage Calculator', subtitle: 'Calculate Your Love Compatibility Score Instantly', colors: ['#0B0D2B','#1A0528','#3A0A35'], icon: '\u2665' },
  { filename: 'crush-compatibility-test.jpg', title: 'Crush Compatibility Test', subtitle: 'Discover How Compatible You Are With Your Crush', colors: ['#0B0D2B','#1A0528','#3A0A35'], icon: '\u2764' },

  // === Quotes ===
  { filename: 'love-quotes.jpg', title: 'Love Quotes', subtitle: 'Beautiful Words for Every Romantic Moment', colors: ['#0B0D2B','#1A0A2E','#2D0842'], icon: '\u201C' },
  { filename: 'anniversary-quotes.jpg', title: 'Anniversary Quotes', subtitle: 'Celebrate Your Love Journey Together', colors: ['#0B0D2B','#14102E','#2E1525'], icon: '\u201C' },
  { filename: 'romantic-quotes.jpg', title: 'Romantic Love Quotes', subtitle: 'Heartfelt Words to Make Hearts Flutter', colors: ['#0B0D2B','#1A0528','#3A0A35'], icon: '\u201C' },
  { filename: 'wedding-quotes.jpg', title: 'Wedding Quotes', subtitle: 'Beautiful Vows and Wedding Day Wishes', colors: ['#0B0D2B','#14102E','#2D0842'], icon: '\u201C' },
  { filename: 'relationship-quotes.jpg', title: 'Relationship Quotes', subtitle: 'Wisdom for Every Stage of Love', colors: ['#0B0D2B','#1A0A2E','#2E1525'], icon: '\u201C' },
  { filename: 'cute-love-quotes.jpg', title: 'Cute Love Quotes', subtitle: 'Adorable and Sweet Words of Affection', colors: ['#0B0D2B','#1A0528','#3A0A35'], icon: '\u201C' },
  { filename: 'deep-love-quotes.jpg', title: 'Deep Love Quotes', subtitle: 'Profound Words About True Love', colors: ['#0B0D2B','#14102E','#2D0842'], icon: '\u201C' },
  { filename: 'soulmate-quotes.jpg', title: 'Soulmate Quotes', subtitle: 'Quotes About Finding Your Other Half', colors: ['#0B0D2B','#1A0A2E','#2D0842'], icon: '\u221E' },
  { filename: 'long-distance-quotes.jpg', title: 'Long Distance Love Quotes', subtitle: 'Love Knows No Distance', colors: ['#0B0D2B','#14102E','#2E1525'], icon: '\u201C' },
  { filename: 'sad-love-quotes.jpg', title: 'Sad Love Quotes', subtitle: 'Heartfelt Words for Healing Hearts', colors: ['#0B0D2B','#2D0808','#1A0A2E'], icon: '\u201C' },
  { filename: 'good-morning-quotes.jpg', title: 'Good Morning Love Quotes', subtitle: 'Start Each Day with Love', colors: ['#0B0D2B','#1A0A2E','#2E1525'], icon: '\u2600' },
  { filename: 'friendship-love-quotes.jpg', title: 'Friendship Love Quotes', subtitle: 'Celebrating the Bond of True Friendship', colors: ['#0B0D2B','#14102E','#2D0842'], icon: '\u2661' },
  { filename: 'missing-you-quotes.jpg', title: 'Missing You Quotes', subtitle: 'When Your Heart Longs for Someone', colors: ['#0B0D2B','#2D0808','#1A0A2E'], icon: '\u201C' },
  { filename: 'love-proposal-quotes.jpg', title: 'Love Proposal Quotes', subtitle: 'The Perfect Words to Pop the Question', colors: ['#0B0D2B','#1A0528','#2D0842'], icon: '\u2764' },
  { filename: 'i-love-you-quotes.jpg', title: 'I Love You Quotes', subtitle: 'Three Little Words, Infinite Meanings', colors: ['#0B0D2B','#1A0A2E','#2D0842'], icon: '\u2764' },
  { filename: 'short-love-quotes.jpg', title: 'Short Love Quotes', subtitle: 'Powerful Words in Just a Few Lines', colors: ['#0B0D2B','#14102E','#2D0842'], icon: '\u201C' },
  { filename: 'heart-touching-quotes.jpg', title: 'Heart Touching Love Quotes', subtitle: 'Words That Reach the Depths of Your Soul', colors: ['#0B0D2B','#1A0528','#3A0A35'], icon: '\u2665' },
  { filename: 'instagram-captions.jpg', title: 'Love Instagram Captions', subtitle: 'Perfect Captions for Your Love Posts', colors: ['#0B0D2B','#1A0A2E','#2D0842'], icon: '\u2665' },
  { filename: 'funny-anniversary-quotes.jpg', title: 'Funny Anniversary Quotes', subtitle: 'Humor and Love on Your Special Day', colors: ['#0B0D2B','#14102E','#2E1525'], icon: '\u201C' },
  { filename: 'short-anniversary-captions.jpg', title: 'Short Anniversary Captions', subtitle: 'Sweet and Simple Anniversary Wishes', colors: ['#0B0D2B','#1A0A2E','#2E1525'], icon: '\u201C' },
  { filename: 'quotes-for-husband.jpg', title: 'Quotes for Husband', subtitle: 'Words of Love for Your Beloved Husband', colors: ['#0B0D2B','#14102E','#2D0842'], icon: '\u2661' },
  { filename: 'quotes-for-wife.jpg', title: 'Quotes for Wife', subtitle: 'Romantic Words for Your Beautiful Wife', colors: ['#0B0D2B','#1A0528','#3A0A35'], icon: '\u2665' },
  { filename: 'marriage-quotes.jpg', title: 'Marriage Quotes', subtitle: 'Timeless Wisdom for a Happy Marriage', colors: ['#0B0D2B','#1A0528','#2D0842'], icon: '\u221E' },

  // === Proposals ===
  { filename: 'proposal-ideas.jpg', title: 'Proposal Ideas', subtitle: 'The Most Romantic Ways to Pop the Question', colors: ['#0B0D2B','#1A0528','#2D0842'], icon: '\u2764' },
  { filename: 'romantic-proposals.jpg', title: 'Romantic Proposals', subtitle: 'Heartfelt and Dreamy Proposal Inspirations', colors: ['#0B0D2B','#14102E','#2D0842'], icon: '\u2764' },
  { filename: 'beach-proposals.jpg', title: 'Beach Proposals', subtitle: 'Say Yes by the Shore with Sunset Magic', colors: ['#0B0D2B','#0F1A2E','#1A2A35'], icon: '\u2764' },
  { filename: 'rooftop-proposals.jpg', title: 'Rooftop Proposals', subtitle: 'Under the Stars with City Lights Below', colors: ['#0B0D2B','#1A0528','#2D0842'], icon: '\u2605' },
  { filename: 'adventure-proposals.jpg', title: 'Adventure Proposals', subtitle: 'Thrilling Ways to Ask the Big Question', colors: ['#0B0D2B','#1A0528','#2E1525'], icon: '\u2605' },
  { filename: 'surprise-proposals.jpg', title: 'Surprise Proposals', subtitle: 'Unexpected and Magical Proposal Moments', colors: ['#0B0D2B','#14102E','#2D0842'], icon: '\u2726' },
  { filename: 'destination-proposals.jpg', title: 'Destination Proposals', subtitle: 'Propose in the Worlds Most Beautiful Places', colors: ['#0B0D2B','#1A0A2E','#2D0842'], icon: '\u2708' },

  // === Travel/Destinations ===
  { filename: 'romantic-destinations.jpg', title: 'Romantic Destinations', subtitle: 'Dream Getaways for Two Hearts in Love', colors: ['#0B0D2B','#0F142E','#1A2A35'], icon: '\u2708' },
  { filename: 'honeymoon-destinations.jpg', title: 'Honeymoon Destinations', subtitle: 'The Most Magical Honeymoon Escapes', colors: ['#0B0D2B','#14102E','#2D0842'], icon: '\u2708' },
  { filename: 'proposal-destinations.jpg', title: 'Proposal Destinations', subtitle: 'The Worlds Best Places to Propose', colors: ['#0B0D2B','#1A0A2E','#2E1525'], icon: '\u2708' },
  { filename: 'best-romantic-destinations.jpg', title: 'Best Romantic Destinations', subtitle: 'Top-Rated Romantic Getaways Worldwide', colors: ['#0B0D2B','#0F142E','#1A2A35'], icon: '\u2708' },
  { filename: 'best-honeymoon-destinations.jpg', title: 'Best Honeymoon Destinations', subtitle: 'Ultimate Honeymoon Bucket List', colors: ['#0B0D2B','#14102E','#2D0842'], icon: '\u2708' },

  // === Categories ===
  { filename: 'communication-category.jpg', title: 'Communication', subtitle: 'Strengthen Your Bond Through Better Talk', colors: ['#0B0D2B','#14102E','#2D0842'], icon: '\u2661' },
  { filename: 'dating-category.jpg', title: 'Dating', subtitle: 'Make Every Date Unforgettable', colors: ['#0B0D2B','#1A0A2E','#3A0A35'], icon: '\u2665' },
  { filename: 'marriage-category.jpg', title: 'Marriage', subtitle: 'Build a Lifetime of Love and Happiness', colors: ['#0B0D2B','#1A0528','#2D0842'], icon: '\u221E' },
  { filename: 'anniversary-category.jpg', title: 'Anniversary', subtitle: 'Celebrate Every Milestone of Your Love', colors: ['#0B0D2B','#14102E','#2E1525'], icon: '\u2726' },

  // === Date Ideas (city-specific) ===
  { filename: 'date-ideas.jpg', title: 'Date Ideas', subtitle: 'Creative and Romantic Date Inspirations', colors: ['#0B0D2B','#1A0A2E','#3A0A35'], icon: '\u2665' },
  { filename: 'date-ideas-mumbai.jpg', title: 'Date Ideas Mumbai', subtitle: 'Romantic Dates in the City of Dreams', colors: ['#0B0D2B','#1A0528','#2D0842'], icon: '\u2665' },
  { filename: 'date-ideas-delhi.jpg', title: 'Date Ideas Delhi', subtitle: 'Unforgettable Dates in Indias Capital', colors: ['#0B0D2B','#1A0A2E','#2D0842'], icon: '\u2605' },
  { filename: 'date-ideas-bangalore.jpg', title: 'Date Ideas Bangalore', subtitle: 'Romantic Dates in the Garden City', colors: ['#0B0D2B','#052D1A','#0A3A28'], icon: '\u2665' },
  { filename: 'date-ideas-hyderabad.jpg', title: 'Date Ideas Hyderabad', subtitle: 'Love Blossoms in the City of Pearls', colors: ['#0B0D2B','#1A0528','#3A0A35'], icon: '\u2726' },
  { filename: 'date-ideas-goa.jpg', title: 'Date Ideas Goa', subtitle: 'Beachside Romance in Paradise', colors: ['#0B0D2B','#0F1A2E','#1A2A35'], icon: '\u2600' },

  // === Attachment Style ===
  { filename: 'attachment-style-test.jpg', title: 'Attachment Style Test', subtitle: 'Discover Your Relationship Attachment Pattern', colors: ['#0B0D2B','#1A3020','#2D4020'], icon: '\u2665' },

  // === Other pages ===
  { filename: 'gifts.jpg', title: 'Love Gifts', subtitle: 'Find the Perfect Gift for Your Special Someone', colors: ['#0B0D2B','#1A0528','#2D0842'], icon: '\u2726' },
  { filename: 'love-games.jpg', title: 'Love Games', subtitle: 'Fun Games for Couples in Love', colors: ['#0B0D2B','#1A0A2E','#3A0A35'], icon: '\u2665' },
  { filename: 'couple-quiz.jpg', title: 'Couple Quiz', subtitle: 'Test How Well You Know Your Partner', colors: ['#0B0D2B','#14102E','#2D0842'], icon: '\u2661' },
  { filename: 'love-stories.jpg', title: 'Love Stories', subtitle: 'Real Stories of Love and Romance', colors: ['#0B0D2B','#1A0A2E','#2D0842'], icon: '\u2764' },
  { filename: 'faq.jpg', title: 'LoveVerse FAQ', subtitle: 'Answers to Your Most Common Questions', colors: ['#0B0D2B','#14102E','#1A0A2E'], icon: '\u2709' },
  { filename: 'privacy-policy.jpg', title: 'Privacy Policy', subtitle: 'Your Privacy Matters to Us', colors: ['#0B0D2B','#14102E','#1A0A2E'], icon: '\u2726' },
  { filename: 'terms.jpg', title: 'Terms and Conditions', subtitle: 'Guidelines for Using LoveVerse', colors: ['#0B0D2B','#14102E','#1A0A2E'], icon: '\u2726' },
  { filename: 'disclaimer.jpg', title: 'Disclaimer', subtitle: 'Important Information About Our Services', colors: ['#0B0D2B','#14102E','#1A0A2E'], icon: '\u2726' },
  { filename: 'sitemap.jpg', title: 'Sitemap', subtitle: 'Explore All Pages on LoveVerse', colors: ['#0B0D2B','#1A0A2E','#2D0842'], icon: '\u2726' },
  { filename: 'login.jpg', title: 'Login to LoveVerse', subtitle: 'Welcome Back to Your Love Journey', colors: ['#0B0D2B','#1A0528','#2D0842'], icon: '\u2764' },
  { filename: 'register.jpg', title: 'Join LoveVerse', subtitle: 'Begin Your Love Story Today', colors: ['#0B0D2B','#1A0A2E','#3A0A35'], icon: '\u2665' },
  { filename: 'share-your-story.jpg', title: 'Share Your Love Story', subtitle: 'Tell the World Your Beautiful Love Story', colors: ['#0B0D2B','#1A0528','#2D0842'], icon: '\u2764' },
  { filename: 'romantic-quotes-main.jpg', title: 'Romantic Quotes', subtitle: 'A Collection of the Most Romantic Words', colors: ['#0B0D2B','#1A0A2E','#3A0A35'], icon: '\u201C' },
];

function escapeXml(s) {
  if (typeof s !== 'string') return '';
  return s.replace(/&/g, '&#38;')
          .replace(/</g, '&#60;')
          .replace(/>/g, '&#62;')
          .replace(/"/g, '&#34;')
          .replace(/'/g, '&#39;');
}

async function generateOGImage(config) {
  const { filename, title, subtitle, colors, icon } = config;
  const w = 1200, h = 630;
  const titleEsc = escapeXml(title);
  const subEsc = escapeXml(subtitle);

  const svg = `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${colors[0]}"/>
      <stop offset="50%" stop-color="${colors[1]}"/>
      <stop offset="100%" stop-color="${colors[2]}"/>
    </linearGradient>
    <linearGradient id="accent" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FF0080"/>
      <stop offset="50%" stop-color="#FF69B4"/>
      <stop offset="100%" stop-color="#FFD700"/>
    </linearGradient>
    <linearGradient id="glowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FF0080" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#FF69B4" stop-opacity="0.1"/>
    </linearGradient>
    <linearGradient id="titleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#FFE55C"/>
    </linearGradient>
    <filter id="glow">
      <feGaussianBlur stdDeviation="3" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="softGlow">
      <feGaussianBlur stdDeviation="60" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg)"/>
  <circle cx="120" cy="120" r="250" fill="url(#glowGrad)" filter="url(#softGlow)"/>
  <circle cx="1080" cy="500" r="200" fill="#FF0080" opacity="0.12" filter="url(#softGlow)"/>
  <circle cx="600" cy="315" r="180" fill="#FF69B4" opacity="0.08" filter="url(#softGlow)"/>
  <rect x="0" y="0" width="${w}" height="4" fill="url(#accent)"/>
  <line x1="0" y1="626" x2="1200" y2="626" stroke="url(#accent)" stroke-width="2" opacity="0.5"/>
  <path d="M40 40 L80 40 M40 40 L40 80" stroke="#FF0080" stroke-width="2" fill="none" opacity="0.6"/>
  <path d="M1160 40 L1120 40 M1160 40 L1160 80" stroke="#FF0080" stroke-width="2" fill="none" opacity="0.6"/>
  <path d="M40 590 L80 590 M40 590 L40 550" stroke="#FF0080" stroke-width="2" fill="none" opacity="0.6"/>
  <path d="M1160 590 L1120 590 M1160 590 L1160 550" stroke="#FF0080" stroke-width="2" fill="none" opacity="0.6"/>
  <text x="1140" y="36" font-family="Georgia,serif" font-size="14" fill="#FF69B4" opacity="0.5" text-anchor="end" letter-spacing="4">LOVEVERSE</text>
  <text x="600" y="200" font-family="Georgia,serif" font-size="64" fill="url(#accent)" text-anchor="middle" opacity="0.9" filter="url(#glow)">${escapeXml(icon)}</text>
  <text x="600" y="320" font-family="Georgia,'Playfair Display',serif" font-size="48" fill="url(#titleGrad)" text-anchor="middle" font-weight="bold" letter-spacing="2">${titleEsc}</text>
  <line x1="480" y1="355" x2="720" y2="355" stroke="url(#accent)" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
  <text x="600" y="405" font-family="'Helvetica Neue',Arial,sans-serif" font-size="22" fill="#E8D5F5" text-anchor="middle" font-weight="300" letter-spacing="1" opacity="0.9">${subEsc}</text>
  <rect x="540" y="560" width="120" height="1" fill="#FF69B4" opacity="0.4"/>
  <text x="600" y="580" font-family="Georgia,serif" font-size="13" fill="#FF69B4" text-anchor="middle" letter-spacing="6" opacity="0.7">LOVEVERSE</text>
</svg>`;

  try {
    await sharp(Buffer.from(svg))
      .resize(w, h)
      .jpeg({ quality: 95, progressive: true })
      .toFile(path.join(OUTPUT_DIR, filename));
    console.log('  [OK] ' + filename);
  } catch (err) {
    console.log('  [FAIL] ' + filename + ' - ' + err.message);
  }
}

async function main() {
  console.log('========================================');
  console.log('  LoveVerse OG Image Generator');
  console.log('  Total images: ' + IMAGES.length);
  console.log('  Output: ' + OUTPUT_DIR);
  console.log('========================================\n');
  
  for (const c of IMAGES) {
    await generateOGImage(c);
  }
  
  console.log('\n========================================');
  console.log('  Done. ' + IMAGES.length + ' images generated.');
  console.log('========================================\n');
}

main().catch(e => { console.error(e); process.exit(1); });