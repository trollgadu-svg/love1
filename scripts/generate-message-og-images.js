/**
 * LoveVerse Message OG Image Generator
 * Generates premium 1200x630 Open Graph images for all message category pages
 * Uses the same style as the existing generate-og-images.js
 */

const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const OUTPUT_DIR = path.join(__dirname, '..', 'public', 'og');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

const MESSAGE_IMAGES = [
  { filename: 'messages-og.jpg', title: 'Love Messages', subtitle: '5000+ Romantic Love Messages and Heartfelt Texts', colors: ['#0B0D2B','#1A0A2E','#2D0842'], icon: '\u2764' },
  { filename: 'anniversary-messages-og.jpg', title: 'Anniversary Messages', subtitle: '500+ Romantic Anniversary Wishes and Texts', colors: ['#0B0D2B','#14102E','#2E1525'], icon: '\u2764' },
  { filename: 'apology-messages-og.jpg', title: 'Apology Messages', subtitle: '500+ Sincere Sorry Texts and Forgiveness Notes', colors: ['#0B0D2B','#2D0808','#1A0A2E'], icon: '\u2661' },
  { filename: 'appreciation-messages-og.jpg', title: 'Appreciation Messages', subtitle: '500+ Gratitude Texts and Thank You Love Notes', colors: ['#0B0D2B','#1A3020','#2D4020'], icon: '\u2665' },
  { filename: 'birthday-messages-for-boyfriend-og.jpg', title: 'Birthday Messages for Boyfriend', subtitle: '500+ Romantic Birthday Wishes for Him', colors: ['#0B0D2B','#1A0528','#2D0842'], icon: '\u2726' },
  { filename: 'birthday-messages-for-girlfriend-og.jpg', title: 'Birthday Messages for Girlfriend', subtitle: '500+ Romantic Birthday Wishes for Her', colors: ['#0B0D2B','#1A0528','#3A0A35'], icon: '\u2764' },
  { filename: 'birthday-messages-for-husband-og.jpg', title: 'Birthday Messages for Husband', subtitle: '500+ Loving Birthday Wishes for Your Partner', colors: ['#0B0D2B','#14102E','#2D0842'], icon: '\u2726' },
  { filename: 'birthday-messages-for-wife-og.jpg', title: 'Birthday Messages for Wife', subtitle: '500+ Romantic Birthday Wishes for Your Better Half', colors: ['#0B0D2B','#1A0528','#3A0A35'], icon: '\u2764' },
  { filename: 'breakup-messages-og.jpg', title: 'Breakup Messages', subtitle: '500+ Moving On Texts and Goodbye Love Notes', colors: ['#0B0D2B','#2D0808','#1A0A2E'], icon: '\u2661' },
  { filename: 'christmas-love-messages-og.jpg', title: 'Christmas Love Messages', subtitle: '500+ Romantic Holiday Texts and Festive Wishes', colors: ['#0B0D2B','#1A0A2E','#2E1525'], icon: '\u2605' },
  { filename: 'congratulations-messages-og.jpg', title: 'Congratulations Messages', subtitle: '500+ Proud Partner Texts and Celebration Wishes', colors: ['#0B0D2B','#1A3020','#2D4020'], icon: '\u2726' },
  { filename: 'cute-text-messages-og.jpg', title: 'Cute Text Messages', subtitle: '500+ Adorable Love Notes and Sweet Romantic Texts', colors: ['#0B0D2B','#1A0528','#3A0A35'], icon: '\u2665' },
  { filename: 'deep-love-messages-og.jpg', title: 'Deep Love Messages', subtitle: '500+ Profound Romantic Texts and Soul Connection', colors: ['#0B0D2B','#1A0A2E','#2D0842'], icon: '\u221E' },
  { filename: 'emotional-love-messages-og.jpg', title: 'Emotional Love Messages', subtitle: '500+ Soul-Stirring Texts and Heartfelt Feelings', colors: ['#0B0D2B','#1A0A2E','#2D0842'], icon: '\u2665' },
  { filename: 'engagement-messages-og.jpg', title: 'Engagement Messages', subtitle: '500+ Congratulations Texts and Engagement Wishes', colors: ['#0B0D2B','#1A0528','#2D0842'], icon: '\u2764' },
  { filename: 'flirty-text-messages-og.jpg', title: 'Flirty Text Messages', subtitle: '500+ Playful Teasing Texts and Romantic Notes', colors: ['#0B0D2B','#1A0528','#3A0A35'], icon: '\u2665' },
  { filename: 'get-well-soon-love-messages-og.jpg', title: 'Get Well Soon Love Messages', subtitle: '500+ Caring Recovery Texts and Healing Wishes', colors: ['#0B0D2B','#052D1A','#0A3A28'], icon: '\u2661' },
  { filename: 'good-luck-messages-og.jpg', title: 'Good Luck Messages', subtitle: '500+ Encouragement Texts and Supportive Wishes', colors: ['#0B0D2B','#1A3020','#2D4020'], icon: '\u2726' },
  { filename: 'good-morning-messages-og.jpg', title: 'Good Morning Messages', subtitle: '500+ Romantic Morning Texts and Sweet Wishes', colors: ['#0B0D2B','#1A0A2E','#2E1525'], icon: '\u2600' },
  { filename: 'good-night-messages-og.jpg', title: 'Good Night Messages', subtitle: '500+ Romantic Bedtime Texts and Sweet Dreams', colors: ['#0B0D2B','#14102E','#2D0842'], icon: '\u2605' },
  { filename: 'i-love-you-messages-og.jpg', title: 'I Love You Messages', subtitle: '500+ Romantic Love Confessions and Heartfelt Texts', colors: ['#0B0D2B','#1A0A2E','#2D0842'], icon: '\u2764' },
  { filename: 'long-distance-messages-og.jpg', title: 'Long Distance Messages', subtitle: '500+ Distance Love Texts and LDR Messages', colors: ['#0B0D2B','#14102E','#2E1525'], icon: '\u2661' },
  { filename: 'love-messages-og.jpg', title: 'Love Messages', subtitle: '500+ Heartfelt Love Texts and Romantic Notes', colors: ['#0B0D2B','#1A0A2E','#2D0842'], icon: '\u2764' },
  { filename: 'marriage-wishes-og.jpg', title: 'Marriage Wishes', subtitle: '500+ Marriage Blessings and Newlywed Messages', colors: ['#0B0D2B','#1A0528','#2D0842'], icon: '\u221E' },
  { filename: 'miss-you-messages-og.jpg', title: 'Miss You Messages', subtitle: '500+ I Miss You Texts and Longing Love Notes', colors: ['#0B0D2B','#2D0808','#1A0A2E'], icon: '\u2661' },
  { filename: 'morning-texts-for-her-og.jpg', title: 'Morning Texts for Her', subtitle: '500+ Sweet Good Morning Messages for Her', colors: ['#0B0D2B','#1A0528','#3A0A35'], icon: '\u2600' },
  { filename: 'morning-texts-for-him-og.jpg', title: 'Morning Texts for Him', subtitle: '500+ Sweet Good Morning Messages for Him', colors: ['#0B0D2B','#14102E','#2D0842'], icon: '\u2600' },
  { filename: 'new-year-love-messages-og.jpg', title: 'New Year Love Messages', subtitle: '500+ Fresh Start Texts and Romantic Wishes', colors: ['#0B0D2B','#1A0A2E','#2D0842'], icon: '\u2726' },
  { filename: 'night-texts-for-her-og.jpg', title: 'Night Texts for Her', subtitle: '500+ Sweet Good Night Messages for Her', colors: ['#0B0D2B','#14102E','#2D0842'], icon: '\u2605' },
  { filename: 'night-texts-for-him-og.jpg', title: 'Night Texts for Him', subtitle: '500+ Sweet Good Night Messages for Him', colors: ['#0B0D2B','#14102E','#2D0842'], icon: '\u2605' },
  { filename: 'paragraphs-for-boyfriend-og.jpg', title: 'Paragraphs for Boyfriend', subtitle: '500+ Long Love Letters and Emotional Messages', colors: ['#0B0D2B','#1A0528','#2D0842'], icon: '\u2665' },
  { filename: 'paragraphs-for-girlfriend-og.jpg', title: 'Paragraphs for Girlfriend', subtitle: '500+ Long Love Letters and Emotional Messages', colors: ['#0B0D2B','#1A0528','#3A0A35'], icon: '\u2764' },
  { filename: 'paragraphs-for-husband-og.jpg', title: 'Paragraphs for Husband', subtitle: '500+ Long Love Letters for Your Life Partner', colors: ['#0B0D2B','#14102E','#2D0842'], icon: '\u2665' },
  { filename: 'paragraphs-for-wife-og.jpg', title: 'Paragraphs for Wife', subtitle: '500+ Long Love Letters for Your Better Half', colors: ['#0B0D2B','#1A0528','#3A0A35'], icon: '\u2764' },
  { filename: 'proposal-messages-og.jpg', title: 'Proposal Messages', subtitle: '500+ Will You Marry Me Texts and Engagement Notes', colors: ['#0B0D2B','#1A0528','#2D0842'], icon: '\u2764' },
  { filename: 'relationship-messages-og.jpg', title: 'Relationship Messages', subtitle: '500+ Commitment Texts and Couple Love Notes', colors: ['#0B0D2B','#1A0A2E','#2D0842'], icon: '\u2661' },
  { filename: 'romantic-messages-og.jpg', title: 'Romantic Messages', subtitle: '500+ Passionate Love Texts and Romance Notes', colors: ['#0B0D2B','#1A0528','#3A0A35'], icon: '\u2764' },
  { filename: 'sorry-messages-og.jpg', title: 'Sorry Messages', subtitle: '500+ Heartfelt Apology Texts and Regret Notes', colors: ['#0B0D2B','#2D0808','#1A0A2E'], icon: '\u2661' },
  { filename: 'soulmate-messages-og.jpg', title: 'Soulmate Messages', subtitle: '500+ Twin Flame Texts and Eternal Love Notes', colors: ['#0B0D2B','#1A0A2E','#2D0842'], icon: '\u221E' },
  { filename: 'thank-you-love-messages-og.jpg', title: 'Thank You Love Messages', subtitle: '500+ Gratitude Texts and Appreciation Notes', colors: ['#0B0D2B','#1A3020','#2D4020'], icon: '\u2665' },
  { filename: 'thinking-of-you-messages-og.jpg', title: 'Thinking of You Messages', subtitle: '500+ Random Love Notes and Surprise Texts', colors: ['#0B0D2B','#1A0A2E','#2D0842'], icon: '\u2665' },
  { filename: 'valentine-messages-og.jpg', title: 'Valentine Messages', subtitle: '500+ Romantic Valentine Texts and Love Wishes', colors: ['#0B0D2B','#1A0528','#3A0A35'], icon: '\u2764' },
  { filename: 'wedding-anniversary-messages-og.jpg', title: 'Wedding Anniversary Messages', subtitle: '500+ Marriage Celebration Texts and Wishes', colors: ['#0B0D2B','#14102E','#2E1525'], icon: '\u221E' },
  { filename: 'wedding-wishes-og.jpg', title: 'Wedding Wishes', subtitle: '500+ Wedding Congratulations and Blessings', colors: ['#0B0D2B','#1A0528','#2D0842'], icon: '\u2764' },
];

function escapeXml(s) {
  if (typeof s !== 'string') return '';
  return s.replace(/&/g, '&')
          .replace(/</g, '<')
          .replace(/>/g, '>')
          .replace(/"/g, '"')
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
  console.log('  LoveVerse Message OG Image Generator');
  console.log('  Total images: ' + MESSAGE_IMAGES.length);
  console.log('  Output: ' + OUTPUT_DIR);
  console.log('========================================\n');
  
  for (const c of MESSAGE_IMAGES) {
    await generateOGImage(c);
  }
  
  console.log('\n========================================');
  console.log('  Done. ' + MESSAGE_IMAGES.length + ' images generated.');
  console.log('========================================\n');
}

main().catch(e => { console.error(e); process.exit(1); });