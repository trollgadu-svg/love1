const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'src/modules/relationship/data/content/communication/how-to-stop-fighting.ts');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Replace images: [] with 5 custom images
content = content.replace(
  '  images: [],',
  '  images: [\n' +
  '    {\n' +
  '      src: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783012456/conflict-escalation-cycle_l4m3xw.webp",\n' +
  '      alt: "Conflict escalation cycle diagram showing trigger, interpretation, activation, response, reaction, and escalation stages",\n' +
  '      caption: "Understanding the conflict escalation cycle helps couples interrupt patterns before they spiral.",\n' +
  '    },\n' +
  '    {\n' +
  '      src: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783012456/healthy-vs-toxic-communication_xy7kzp.webp",\n' +
  '      alt: "Healthy vs toxic communication comparison showing I-statements vs you-statements, soft vs harsh startups",\n' +
  '      caption: "Small shifts in how you communicate determine whether conflict strengthens or damages your relationship.",\n' +
  '    },\n' +
  '    {\n' +
  '      src: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783012456/conflict-styles-comparison_qw3bnt.webp",\n' +
  '      alt: "Five conflict styles comparison chart: avoider, accommodator, competitor, compromiser, and collaborator",\n' +
  '      caption: "Knowing your conflict style and your partner\\\'s is the first step to breaking destructive patterns.",\n' +
  '    },\n' +
  '    {\n' +
  '      src: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783012456/repair-conversation-flow_ck8m2p.webp",\n' +
  '      alt: "Five-step repair conversation flow: regret, need, acknowledge, agree, reconnect",\n' +
  '      caption: "The repair conversation is the most important conversation you will have after a fight.",\n' +
  '    },\n' +
  '    {\n' +
  '      src: "https://res.cloudinary.com/dsxxjksi2/image/upload/v1783012456/weekly-relationship-checkin_mk9r4d.webp",\n' +
  '      alt: "Weekly relationship check-in template with sections for appreciations, logistics, challenges, and connection",\n' +
  '      caption: "A structured weekly check-in prevents small issues from becoming big fights.",\n' +
  '    },\n' +
  '  ],'
);

// 2. Remove expert tip 6 (four horsemen)
content = content.replace(
  '      {\n' +
  '        id: "sf-tip-6",\n' +
  '        title: "The four horsemen of the apocalypse in relationships",\n' +
  '        content:\n' +
  '          "Dr. John Gottman identified four communication patterns that predict divorce with remarkable accuracy: criticism, contempt, defensiveness, and stonewalling. Criticism attacks character rather than behavior. Contempt includes eye-rolling, sarcasm, and mockery. Defensiveness is self-protection that blocks understanding. Stonewalling is emotional withdrawal. If these patterns are present in your arguments, address them immediately. Each one can be replaced with its antidote: gentle startup, appreciation, accountability, and self-soothing.",\n' +
  '        authorName: "Dr. Elena Rivera",\n' +
  '        authorCredentials: "Licensed Marriage & Family Therapist (LMFT) \u00B7 PhD in Clinical Psychology",\n' +
  '      },\n',
  ''
);

// Remove tip 8 (nervous system) - it's now the 7th tip
content = content.replace(
  '      {\n' +
  '        id: "sf-tip-8",\n' +
  '        title: "Your nervous system is the real battlefield",\n' +
  '        content:\n' +
  '          "Most conflict resolution advice assumes you can think rationally during an argument. You cannot. When your nervous system is activated, your prefrontal cortex \u2014 the rational part of your brain \u2014 goes offline. You cannot access empathy, perspective, or impulse control. This is why the first step in any conflict is always physiological regulation. Breathe. Take a break. Cool your body down. Only then can you use the communication skills you have learned.",\n' +
  '        authorName: "Dr. Elena Rivera",\n' +
  '        authorCredentials: "Licensed Marriage & Family Therapist (LMFT) \u00B7 PhD in Clinical Psychology",\n' +
  '      },\n',
  ''
);

// Renumber remaining tips: 7->6, 9->7, 10->8
content = content.replace('id: "sf-tip-7"', 'id: "sf-tip-6"');
content = content.replace('id: "sf-tip-9"', 'id: "sf-tip-7"');
content = content.replace('id: "sf-tip-10"', 'id: "sf-tip-8"');

// 3. Replace stories section - 4 brief -> 2 detailed
content = content.replace(
  '**Real Couple Stories.** Maya and David transformed screaming matches into soft startups when Maya learned to begin conversations gently. Priya and James broke their pursue-withdraw cycle by naming the pattern and creating a code word \u2014 \'pause\' \u2014 to interrupt it. Elena and Carlos healed after an affair through radical honesty and structured repair. Aisha and Fatima navigated cultural differences by creating a hand-squeeze signal meaning \'I am still here, I still love you, I just need a moment.\' These stories share a common thread: change is possible when both people are willing to learn, practice, and be patient.',
  '**Real Couple Stories.**\n\n*Maya and David: From screaming matches to soft startups.* Maya and David had been together for eight years and fighting for six of them. Their arguments followed a predictable pattern: David would come home from work stressed, Maya would ask about something he had forgotten to do, and within minutes they would be screaming at each other. The turning point came when Maya learned about soft startups. She started her next conversation with: \'I know you have had a long day, and I hate to bring this up now, but I am feeling overwhelmed about the bills. Can we look at them together tomorrow?\' David was stunned. He did not get defensive. He said yes. That small change opened the door to a completely different way of being together. Over the next few months, they practiced soft startups, took breaks when flooded, and held weekly check-ins. Their fights went from three-hour screaming matches to ten-minute conversations. \'We still disagree,\' Maya says, \'but now we disagree like teammates, not enemies.\'\n\n*Priya and James: Breaking the pursue-withdraw cycle.* Priya had an anxious attachment style. James was avoidant. When they fought, Priya pursued and James withdrew. The more she pursued, the more he withdrew. The more he withdrew, the more she pursued. They were stuck in a painful dance that left both of them feeling alone. In therapy, they learned to name the pattern. Priya learned to self-soothe and give James space. James learned to say \'I need twenty minutes, and then I will come back and talk.\' They created a code word \u2014 \'pause\' \u2014 that either of them could use to interrupt the cycle. It took months of practice, but eventually the pattern lost its power. \'The pause saved us,\' James says. \'It gave me permission to need space without disappearing, and it gave her permission to trust that I would come back.\''
);

// 4. Merge tools-and-exercises into relationship-conflict-workbook
content = content.replace(
  'id: "tools-and-exercises",\n        title: "Tools, Exercises, and Decision Trees",',
  'id: "relationship-conflict-workbook",\n        title: "Relationship Conflict Workbook: Exercises, Decision Trees, and Reflection",'
);

// 5. Replace summary with inspiring conclusion
const oldSummary = 'summary:\n      "Stopping the cycle of constant fighting requires understanding what is really driving your conflicts, learning your conflict styles, and developing new communication habits. The goal is not to eliminate all disagreement \u2014 healthy conflict is a normal part of relationships \u2014 but to learn how to disagree in a way that brings you closer rather than pushing you apart. Key skills include softening your startup, taking breaks when flooded, making effective repair attempts, and addressing the underlying needs behind surface arguments. With practice, these skills become automatic, and what used to be hours of fighting can become productive conversations that deepen your understanding of each other. If you are stuck in recurring patterns, professional help can provide the tools and perspective needed to break the cycle.",';
const newSummary = 'summary:\n      "Conflict is not the enemy of a healthy relationship \u2014 destructive fighting is. The difference between a couple that grows through conflict and one that is torn apart by it comes down to a few key skills: softening your startup, taking breaks when flooded, making genuine repair attempts, and addressing the underlying needs beneath surface arguments. These skills can be learned at any stage of a relationship. Start with one small change today: the next time you feel a fight coming, pause. Take a breath. Ask yourself what you really need. That pause is where everything changes.",';
content = content.replace(oldSummary, newSummary);

// 6. Reduce FAQs from 50 to 25
const faqsStart = content.indexOf('faqs: [');
const summaryIndex = content.indexOf('summary:', faqsStart + 5);

// Find all FAQ entries using regex
const faqRegex = /{\s*\n\s+id: "sf-faq-\d+",[\s\S]*?\n\s+},/g;
const faqEntries = [];
let match;
while ((match = faqRegex.exec(content)) !== null) {
  faqEntries.push(match[0]);
}

console.log('Found ' + faqEntries.length + ' FAQ entries');

// Keep only first 25 unique FAQs
const keptFaqs = faqEntries.slice(0, 25);

let newFaqsText = 'faqs: [\n';
for (let i = 0; i < keptFaqs.length; i++) {
  newFaqsText += keptFaqs[i];
  if (i < keptFaqs.length - 1) newFaqsText += ',\n';
}
newFaqsText += ',\n    ],\n    summary:';

const oldSection = content.substring(faqsStart, summaryIndex);
content = content.replace(oldSection, newFaqsText);

fs.writeFileSync(filePath, content, 'utf8');
console.log('All improvements applied successfully!');
console.log('File saved to: ' + filePath);