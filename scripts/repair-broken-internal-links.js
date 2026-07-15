const fs = require('fs');
const path = require('path');

const root = process.cwd();
const replacements = {
  '/love-tools/relationship-advice': '/relationship-advice',
  '/quotes/birthday-quotes/1': '/quotes/anniversary-quotes/1',
  '/love-tools/communication-tips': '/relationship-advice/communication',
  '/love-tools/trust-building': '/relationship-advice/trust',
  '/quotes/good-night-quotes/1': '/quotes/heart-touching-love-quotes/1',
  '/quotes/sweet-dreams-quotes/1': '/quotes/short-love-quotes/1',
  '/soulmate-connection': '/love-tools/soulmate-calculator',
  '/quotes/healing-quotes/1': '/quotes/heart-touching-love-quotes/1',
  '/quotes/forgiveness-quotes/1': '/quotes/relationship-quotes/1',
  '/quotes/new-year-quotes/1': '/quotes/romantic-love-quotes/1',
  '/travel/honeymoon-destinations/stargazing-for-couples': '/travel/honeymoon-destinations',
  '/love-stories/true-love-stories': '/love-stories/real-love-stories',
  '/love-tools/couples-therapy': '/love-tools/categories/relationship-health',
  '/love-tools/marriage-advice': '/relationship-advice/marriage',
  '/bedtime-stories': '/love-stories',
  '/quotes/blessed-quotes/1': '/quotes/romantic-love-quotes/1',
  '/quotes/gratitude-quotes/1': '/quotes/short-love-quotes/1',
  '/quotes/happiness-quotes/1': '/quotes/romantic-love-quotes/1',
  '/gifts/engagement-rings': '/gifts/proposal-gifts',
  '/quotes/engagement-quotes/1': '/quotes/love-proposal-quotes/1',
  '/wedding-planning': '/gifts/wedding-gifts',
  '/quotes/encouragement-quotes/1': '/quotes/relationship-quotes/1',
  '/quotes/motivational-quotes/1': '/quotes/short-love-quotes/1',
  '/quotes/success-quotes/1': '/quotes/romantic-love-quotes/1',
  '/date-ideas/virtual-date-ideas': '/date-ideas',
  '/reunion-ideas': '/date-ideas',
  '/quotes/twin-flame-quotes/1': '/quotes/soulmate-quotes/1',
  '/twin-flame-signs': '/love-tools/soulmate-calculator',
  '/health-tips': '/relationship-advice',
  '/messages/caring-messages/1': '/messages/appreciation-messages/1',
  '/quotes/comfort-quotes/1': '/quotes/heart-touching-love-quotes/1',
  '/quotes/get-well-quotes/1': '/quotes/short-love-quotes/1',
  '/self-care-tips': '/relationship-advice',
  '/quotes/regret-quotes/1': '/quotes/sad-love-quotes/1',
  '/quotes/second-chance-quotes/1': '/quotes/relationship-quotes/1',
  '/love-tools/relationship-goals': '/relationship-advice',
  '/new-year-resolutions': '/date-ideas',
  '/quotes/quotes/romantic-love-quotes/1': '/quotes/romantic-love-quotes/1',
  '/relaxation-tips': '/relationship-advice',
  '/date-ideas/surprise-date-ideas': '/date-ideas',
  '/quotes/thinking-of-you-quotes/1': '/quotes/missing-you-quotes/1',
  '/random-acts-of-love': '/relationship-advice',
  '/quotes/crying-quotes/1': '/quotes/sad-love-quotes/1',
  '/quotes/emotional-quotes/1': '/quotes/heart-touching-love-quotes/1',
  '/messages/sweet-texts/1': '/messages/cute-text-messages/1',
  '/quotes/adorable-quotes/1': '/quotes/cute-love-quotes/1',
  '/quotes/thankful-quotes/1': '/quotes/short-love-quotes/1',
  '/getting-back-together': '/relationship-advice/breakups',
  '/twin-flames': '/love-tools/soulmate-calculator',
  '/career-advice': '/relationship-advice',
  '/self-improvement': '/relationship-advice',
  '/career-success': '/relationship-advice',
  '/quotes/proud-quotes/1': '/quotes/relationship-quotes/1',
  '/pick-up-lines': '/love-tools/flirting-style-quiz',
  '/quotes/flirty-quotes/1': '/quotes/cute-love-quotes/1',
  '/gifts/care-package-ideas': '/gifts/long-distance-gifts',
  '/love-tools/ldr-advice': '/relationship-advice/long-distance',
  '/date-ideas/holiday-date-ideas': '/date-ideas',
  '/quotes/christmas-quotes/1': '/quotes/romantic-love-quotes/1',
  '/quotes/commitment-quotes/1': '/quotes/relationship-quotes/1',
  '/quotes/heartbreak-quotes/1': '/quotes/sad-love-quotes/1',
  '/quotes/moving-on-quotes/1': '/quotes/sad-love-quotes/1',
  '/quotes/new-beginnings-quotes/1': '/quotes/relationship-quotes/1',
  '/quotes/self-love-quotes/1': '/quotes/short-love-quotes/1',
  '/quotes/valentine-quotes/1': '/quotes/romantic-love-quotes/1',
  '/travel/romantic-getaways': '/travel/romantic-destinations',
  '/tools/anniversary-calculator': '/love-tools',
  '/tools/compatibility-quiz': '/love-tools/relationship-compatibility-test',
  '/tools/couple-bucket-list-generator': '/couple-adventures',
  '/tools/date-idea-generator': '/date-ideas',
  '/tools/love-language-quiz': '/love-tools/love-language-quiz',
  '/tools/love-percentage-calculator': '/love-tools/love-percentage-calculator',
  '/tools/proposal-cost-calculator': '/proposal-ideas',
  '/tools/relationship-health-quiz': '/love-tools/categories/relationship-health',
};

const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === '.next' || entry.name === 'out') continue;
      walk(fullPath);
    } else if (/\.(ts|tsx|js|jsx|json)$/.test(entry.name)) {
      files.push(fullPath);
    }
  }
}

walk(path.join(root, 'src'));
let changed = 0;
for (const file of files) {
  const text = fs.readFileSync(file, 'utf8');
  let updated = text;
  let fileChanged = false;
  for (const [oldValue, newValue] of Object.entries(replacements)) {
    if (updated.includes(oldValue)) {
      updated = updated.split(oldValue).join(newValue);
      fileChanged = true;
    }
  }
  if (fileChanged) {
    fs.writeFileSync(file, updated, 'utf8');
    changed += 1;
  }
}
console.log(`Updated ${changed} files.`);
