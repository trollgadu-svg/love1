const fs = require('fs');
const path = require('path');
const root = path.join(process.cwd(), 'src', 'app', 'messages');
const mapping = {
  'good-morning-messages': 'Good Morning Messages for Him & Her',
  'good-night-messages': 'Good Night Messages for Him & Her',
  'thinking-of-you-messages': 'Thinking of You Messages for Him & Her',
  'miss-you-messages': 'Miss You Messages for Him & Her',
  'love-messages': 'Love Messages for Him & Her',
  'romantic-messages': 'Romantic Messages for Him & Her',
  'deep-love-messages': 'Deep Love Messages for Him & Her',
  'soulmate-messages': 'Soulmate Messages for Him & Her',
  'i-love-you-messages': 'I Love You Messages for Him & Her',
  'emotional-love-messages': 'Emotional Love Messages for Him & Her',
  'birthday-messages-for-boyfriend': 'Birthday Messages for Boyfriend',
  'birthday-messages-for-girlfriend': 'Birthday Messages for Girlfriend',
  'birthday-messages-for-husband': 'Birthday Messages for Husband',
  'birthday-messages-for-wife': 'Birthday Messages for Wife',
  'anniversary-messages': 'Anniversary Messages for Couples',
  'wedding-anniversary-messages': 'Wedding Anniversary Messages for Couples',
  'valentine-messages': 'Valentine Messages for Him & Her',
  'proposal-messages': 'Proposal Messages for Him & Her',
  'engagement-messages': 'Engagement Messages for Him & Her',
  'wedding-wishes': 'Wedding Wishes for Couples',
  'marriage-wishes': 'Marriage Wishes for Couples',
  'sorry-messages': 'Sorry Messages for Him & Her',
  'apology-messages': 'Apology Messages for Him & Her',
  'thank-you-love-messages': 'Thank You Love Messages for Him & Her',
  'appreciation-messages': 'Appreciation Messages for Him & Her',
  'good-luck-messages': 'Good Luck Messages for Him & Her',
  'get-well-soon-love-messages': 'Get Well Soon Messages for Him & Her',
  'congratulations-messages': 'Congratulations Messages for Him & Her',
  'breakup-messages': 'Breakup Messages for Him & Her',
  'morning-texts-for-her': 'Morning Texts for Her',
  'morning-texts-for-him': 'Morning Texts for Him',
  'night-texts-for-her': 'Night Texts for Her',
  'night-texts-for-him': 'Night Texts for Him',
  'paragraphs-for-boyfriend': 'Paragraphs for Boyfriend',
  'paragraphs-for-girlfriend': 'Paragraphs for Girlfriend',
  'paragraphs-for-husband': 'Paragraphs for Husband',
  'paragraphs-for-wife': 'Paragraphs for Wife',
  'christmas-love-messages': 'Christmas Love Messages for Him & Her',
  'new-year-love-messages': 'New Year Love Messages for Him & Her',
  'flirty-text-messages': 'Flirty Text Messages for Him & Her',
  'cute-text-messages': 'Cute Text Messages for Him & Her',
  'long-distance-messages': 'Long Distance Messages for Him & Her',
  'relationship-messages': 'Relationship Messages for Him & Her',
};

function walk(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (entry.isFile() && entry.name === 'page.tsx') {
      const rel = path.relative(root, full);
      const parts = rel.split(path.sep);
      if (parts.length === 2) {
        const slug = parts[0];
        if (mapping[slug]) {
          let text = fs.readFileSync(full, 'utf8');
          let changed = false;
          const newTitle = mapping[slug];
          text = text.replace(/(const pageTitles: Record<number, string> = \{"1":")([^"]*)("\};)/, (_, prefix, __, suffix) => {
            changed = true;
            return `${prefix}${newTitle} | LoveVerse${suffix}`;
          });
          text = text.replace(/(const title = pageTitles\[currentPage\] \?\? ")(.*?)(" \+ currentPage \+ " \\| LoveVerse";)/, (_, prefix, __, suffix) => {
            changed = true;
            return `${prefix}${newTitle} Page${suffix}`;
          });
          text = text.replace(/(title=")([^"]*)(" description=)/, (_, prefix, __, suffix) => {
            changed = true;
            return `${prefix}${newTitle}${suffix}`;
          });
          if (changed) {
            fs.writeFileSync(full, text, 'utf8');
            console.log(full);
          }
        }
      }
    }
  }
}
walk(root);
