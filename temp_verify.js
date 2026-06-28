const fs = require('fs');
const cats = [
  'good-morning-messages', 'good-night-messages', 'love-messages', 'miss-you-messages', 
  'sorry-messages', 'apology-messages', 'birthday-messages-for-boyfriend', 'birthday-messages-for-girlfriend',
  'anniversary-messages', 'wedding-anniversary-messages', 'proposal-messages', 'engagement-messages',
  'romantic-messages', 'deep-love-messages', 'emotional-love-messages', 'soulmate-messages',
  'i-love-you-messages', 'long-distance-messages', 'flirty-text-messages', 'cute-text-messages',
  'relationship-messages', 'thank-you-love-messages', 'appreciation-messages', 'good-luck-messages',
  'breakup-messages', 'get-well-soon-love-messages', 'congratulations-messages',
  'christmas-love-messages', 'new-year-love-messages', 'thinking-of-you-messages',
  'valentine-messages', 'wedding-wishes', 'marriage-wishes'
];
cats.forEach(function(c) {
  try {
    var d = fs.readFileSync('src/app/messages/' + c + '/' + c + 'Messages.ts', 'utf8');
    var match = d.match(/\[[\s\S]*\]/);
    if (match) {
      var m = JSON.parse(match[0]);
      console.log(c + ': ' + m.length + ' msgs ✓');
    } else {
      console.log(c + ': PARSE FAIL');
    }
  } catch(e) {
    console.log(c + ': ERROR - ' + e.message);
  }
});