/**
 * LoveVerse \u2014 Love Letters
 * Enriched category metadata (Phase 2 content-quality pass).
 *
 * Each category gets a genuinely unique, multi-sentence introduction and a
 * fuller FAQ set so collection pages carry real supporting content instead of
 * a one-line template sentence. Merged into base category data in index.ts.
 */

export interface CategoryMeta {
  intro: string;
  faq: { question: string; answer: string }[];
}

export const loveLetterCategoryMeta: Record<string, CategoryMeta> = {
  "love-letters-for-girlfriend": {
    intro:
      "A love letter is one of the most personal gifts you can give your girlfriend because it costs nothing but honesty. Unlike a text or a card, a letter says: I stopped, I thought about us, and I put it into words.\n\nUse this collection when you want to capture a specific feeling \u2014 the morning you knew you loved her, a memory you replay, or simply how grateful you are that she is yours. Pair a letter with something small, like her favorite coffee or a flower, and you do not need a special occasion. Open with one detail only you would remember; that is what turns a letter into a keepsake.",
    faq: [
      {
        question: "How do I write a romantic love letter for my girlfriend?",
        answer:
          "Start with a specific memory or detail only the two of you share, then say plainly what she means to you. Skip clich\u00e9s like \u201cyou are perfect\u201d and name real moments: the way she laughs, the way she calms your worries, the first time you knew. End with what you hope for the two of you, and sign it yourself.",
      },
      {
        question: "How long should a letter to my girlfriend be?",
        answer:
          "Length matters less than sincerity. A short letter that names one true memory lands harder than a long letter full of generic compliments. LoveVerse offers short notes for everyday moments as well as longer, detailed letters for anniversaries and big milestones.",
      },
      {
        question: "When should I give my girlfriend a love letter?",
        answer:
          "Any time is a good time, but letters carry extra meaning after a misunderstanding, before a long trip apart, on an ordinary day when she least expects it, and on birthdays and anniversaries.",
      },
    ],
  },
  "love-letters-for-boyfriend": {
    intro:
      "Men rarely receive love letters, which is exactly why one leaves such a mark. A letter to your boyfriend can acknowledge his efforts, admire his character, and give him the emotional attention he may not ask for out loud.\n\nFind a place he needs to hear: his kindness, his patience, the way he shows up. Most men respond well to being seen for who they are, not only for what they do. Name something specific, be warm, and do not be afraid of sentiment \u2014 keep your own voice so it sounds like you.",
    faq: [
      {
        question: "How do I write a meaningful love letter for my boyfriend?",
        answer:
          "Write about his character, not just his actions. Mention a moment you were proud of him, a quality you admire, and a memory that made you fall for him. Keep the tone natural and direct \u2014 he will read sincerity more than poetry.",
      },
      {
        question: "Will my boyfriend appreciate a handwritten letter?",
        answer:
          "Usually yes \u2014 because men rarely receive them. The surprise of being written about is often what makes the letter feel powerful, even if he is not expressive about it at first.",
      },
    ],
  },
  "love-letters-for-wife": {
    intro:
      "Your wife is your partner for life, and a letter written to her can rekindle the same depth of feeling you had on your wedding day. The strongest letters for a wife look back at how your love has grown, the promises you keep, and the small ways she makes home feel safe.\n\nInclude details only she would understand \u2014 a ritual you share, an inside joke, a recent ordinary moment you loved. If you are writing after a rough season, stay honest, hopeful, and anchored in your commitment rather than excuses.",
    faq: [
      {
        question: "How do I write a romantic love letter for my wife?",
        answer:
          "Begin with gratitude for a recent, specific kindness she showed you, then move to what marriage has taught you about love. Close with what you are still building together. Long marriages are kept alive by remembering small things out loud.",
      },
      {
        question: "What should I avoid in a letter to my wife?",
        answer:
          "Avoid filler and generic praise. Do not review every flaw or turn the note into an unplanned apology unless that is its purpose. If you are writing after conflict, focus on the behavior you take responsibility for and one concrete change.",
      },
      {
        question: "What is a romantic letter to my wife?",
        answer:
          "A romantic letter to my wife is a personal note, not a greeting card. It names the qualities you fell for, recalls specific moments you shared, and admits something you have not said out loud. Short and sincere beats long and polished \u2014 a few honest paragraphs she can read alone will mean more than a page of general praise.",
      },
    ],
  },
  "love-letters-for-husband": {
    intro:
      "A letter to your husband says: I notice you, I admire you, and I choose you every single day. Marriage is built in the small moments, and a written letter records them before time fades them.\n\nTouch on the ways he provides and protects, and also on how he makes you laugh. Let the letter express pride in who he is becoming, not only what he does. If there has been distance, say how glad you are that you are still in this together.",
    faq: [
      {
        question: "How do I write a meaningful love letter for my husband?",
        answer:
          "Focus on his character and what he adds to your life: his steadiness, his humor, the way he listens, the partner he is. Thank him for specific efforts and include a memory that shows why you chose him.",
      },
      {
        question: "Is a love letter to my husband too sentimental?",
        answer:
          "Not at all. Many husbands never receive a letter and secretly want one. It feels genuine when the words are specific to him and your shared life.",
      },
    ],
  },
  "long-love-letters": {
    intro:
      "Some feelings simply cannot be squeezed into a paragraph. A long love letter gives you the space to tell the whole arc of your story \u2014 the memories, the changes, the unsaid words, and the future you want to build.\n\nLong letters work especially well for anniversaries, proposals, long-distance seasons, or when you have been carrying things you have never voiced. Write in scenes: one specific memory per paragraph, not a list of emotions, and let the letter build naturally toward a personal closing.",
    faq: [
      {
        question: "How long should a long love letter be?",
        answer:
          "Between 500 and 2,000 words works well. The length is not the point \u2014 the depth is. A long letter earns its length when every paragraph adds a new scene or truth instead of repeating the same feeling.",
      },
      {
        question: "How do I avoid repeating myself in a long letter?",
        answer:
          "Plan a rough arc first: how you met, what changed, a hard moment, a favorite memory, and where you are going. If a sentence says the same thing as an earlier one, cut it or replace it with a specific example.",
      },
    ],
  },
  "short-love-letters": {
    intro:
      "Short love letters are perfect for people who get overwhelmed by long prose or for moments that need gentle brevity. A handful of honest sentences on paper becomes something the other person can reread all day.\n\nUse short letters for love notes, for a lunchbox, before an important meeting, or any ordinary day when you want to leave a small trace. Keep the structure small: one specific detail, what it makes you feel, and one line about what they mean to you.",
    faq: [
      {
        question: "What makes a short love letter effective?",
        answer:
          "Brevity combined with genuine detail. A short letter that names one real memory or one true feeling works better than a long, generic one. Short letters succeed when every sentence earns its place.",
      },
      {
        question: "What is the best way to deliver a short love letter?",
        answer:
          "On a sticky note on the mirror, tucked into a wallet, sent as a morning text, or folded into a lunchbox. Short notes work because they appear in ordinary places, which makes them surprising and sweet.",
      },
    ],
  },
  "romantic-love-letters": {
    intro:
      "Romance in a letter is not about large words; it is about detail. A romantic letter captures the feeling of being drawn to someone, the memory of a moment that made your heart skip, and the desire you still feel after months or years together.\n\nReach for this collection on an anniversary, a planned evening, a surprise date, or simply a day when you want to fall in love with words. Say the thing you normally do not say out loud, and let the passion live in the honesty.",
    faq: [
      {
        question: "What makes a love letter romantic?",
        answer:
          "A romantic letter comes from genuine emotion plus specific detail: the way your partner looks in a certain light, a moment that felt like a scene, what you think about when you miss them. Passion lives in the details.",
      },
      {
        question: "Can I use a romantic template and send it straightaway?",
        answer:
          "Yes \u2014 some wording is ready to copy, but it only becomes romantic when you add real details and make a line or two unmistakably yours. Use the template as the bones, then personalize the heart of it.",
      },
    ],
  },
  "deep-love-letters": {
    intro:
      "Deep love letters go beyond surface romance into trust, vulnerability, and the quiet ways someone changed your inner world. These are the letters for conversations at 2am, for fears shared slowly, and for the way home feels like a person.\n\nWrite a deep letter when you want to heal, reconnect, or honor the depth of your bond. Be willing to say the true things about yourself, tell your partner why you feel safe with them, and what you are slowly building together.",
    faq: [
      {
        question: "What makes a love letter deep?",
        answer:
          "It stops being emotional and starts being honest. Deep letters explore what this person changed, what you were afraid to say, and what safety or forgiveness means in your daily life together.",
      },
      {
        question: "Are deep love letters suitable for a new relationship?",
        answer:
          "They can be if the depth feels earned. Early relationships are often better served by lighter letters; the right time for a deep letter is after you have shared something genuinely vulnerable and want to honor it.",
      },
    ],
  },
  "good-morning-love-letters": {
    intro:
      "Waking up to handwritten words turns an ordinary morning into one you remember. A good morning letter can be sent right after waking or left where it will be seen first: the kitchen counter, the pillow, the bathroom mirror.\n\nGood morning letters shine in long-distance relationships, where they become a daily ritual of connection, or in busy homes, where a note becomes a pause. Write a warm wish for the day, one hope about the hours ahead, and a line that says: I am already thinking of you.",
    faq: [
      {
        question: "Should I send a good morning love letter every day?",
        answer:
          "Daily notes are lovely but are more meaningful when they come from genuine feeling. A steady rhythm a few times a week is often the sweet spot \u2014 consistent enough to be a ritual, varied enough to stay sincere.",
      },
      {
        question: "What should a good morning love letter include?",
        answer:
          "A specific warm wish, something you are looking forward to for them, and a reminder that you are on their mind. It should take less than a minute to read so it fits into the morning rush.",
      },
    ],
  },
  "good-night-love-letters": {
    intro:
      "Ending the day with words of love is a quiet ritual that makes someone feel held even when you are not beside them. Good night letters soften the hardest days and help a partner fall asleep with a warm thought instead of an anxious one.\n\nWrite short at night \u2014 something from the day you are grateful for, a small memory of them, and a gentle hope of waking up next to them. It is one of the simplest, most steady anchors in a relationship.",
    faq: [
      {
        question: "How do I deliver a good night love letter?",
        answer:
          "Leave it on their pillow or nightstand, or send a short typed note if you are apart. A pillow note feels the most tender; a text works beautifully for long-distance and late nights.",
      },
      {
        question: "What is the best length for a good night letter?",
        answer:
          "A few sentences are ideal. A good night letter is a calm landing, not a long essay \u2014 save the longer writing for the weekend and keep the night note soft and short.",
      },
    ],
  },
  "missing-you-love-letters": {
    intro:
      "Missing someone is one of the most universal feelings there is, yet it is also the hardest to put into words without overdramatizing it. The strongest missing-you letters carry both the ache of the day and the gratitude for the bond \u2014 they remember how it feels to miss them, and why they are worth missing.",
    faq: [
      {
        question: "How do I write a missing-you letter?",
        answer:
          "Acknowledge the sadness in one or two honest lines, then shift to hope: the memory you hold onto, the countdown to seeing them again, an ordinary moment you will enjoy together. A letter that stays entirely sad leaves a heavy feeling; carrying both makes it a gift.",
      },
      {
        question: "How often should I send a missing-you letter?",
        answer:
          "When the feeling is present, not on a schedule. In long-distance, a weekly or biweekly letter keeps the bond close without pressure. For a short separation, one letter is usually more than enough.",
      },
    ],
  },
  "apology-love-letters": {
    intro:
      "Every relationship has difficult moments, and a sincere apology letter can be one of the most healing gifts you give. A real apology contains three parts: what you did, why it hurt the other person, and what will be different next time. It is written to repair trust, not to win a point.\n\nRead the letter out loud before you send it. If any line defends, blames, or begins with \u201cbut,\u201d rewrite it. Name the impact, then make one concrete promise about the change.",
    faq: [
      {
        question: "How do I write a sincere apology letter?",
        answer:
          "Take full responsibility without excuses. State the specific thing you regret, explain the impact on the other person, and describe what you will do differently. Do not ask for forgiveness and justify the behavior in the same breath.",
      },
      {
        question: "What should I avoid in an apology letter?",
        answer:
          "Avoid \u201cbut\u201d, \u201cif you feel that way,\u201d \u201cI\u2019m sorry you feel hurt,\u201d and long explanations of your intentions. Keep it short, own the impact, and be specific about the change.",
      },
    ],
  },
  "anniversary-love-letters": {
    intro:
      "Anniversaries are milestones that deserve more than a dinner reservation. An anniversary love letter is a written history of your love \u2014 and it becomes the evidence of what you have built, to reread in stressful seasons.\n\nTell the beginning of your story, your hardest moment and what carried you through, the ordinary details of today that make your life together feel like home, and the future you are walking toward. If it is a milestone anniversary, say what that year taught you.",
    faq: [
      {
        question: "What should I write in an anniversary love letter?",
        answer:
          "Open with gratitude and one memory from the early days, name one thing that grew in the past year because of your partner, and end with what you are building. The strongest letters include a detail the other person has forgotten.",
      },
      {
        question: "Can an anniversary letter be for someone other than my partner?",
        answer:
          "Yes \u2014 it works beautifully for parents, loved friends, and family on milestone dates. Adjust the history and the promises to that bond, and keep the details personal.",
      },
    ],
  },
  "birthday-love-letters": {
    intro:
      "A birthday love letter is a gift inside a gift: carefully chosen words that stay long after the last present is opened. Match it to the person it celebrates and celebrate the person they are becoming, not just their age.\n\nInclude a small story from the past year, a reason you are proud, and a wish for the season ahead. A few personal lines beat a page of generic birthday blessings \u2014 anchor the letter in memories, not in greeting-card language.",
    faq: [
      {
        question: "How long should a birthday love letter be?",
        answer:
          "Long enough to carry a memory, a reason you are proud, and a wish \u2014 usually 150 to 400 words. A short, personal letter is more memorable than a longer one that sounds like every other card.",
      },
      {
        question: "What should I write in a birthday love letter?",
        answer:
          "Thank them for how they affect your life, name something that changed in the past year, and share the dream you love most about them. Finish with what you are looking forward to together.",
      },
    ],
  },
  "valentines-love-letters": {
    intro:
      "Valentine's Day arrives with cards and chocolates, but it is the handwritten letter that stays when the chocolate is gone. Write one that speaks to your particular love, not the generic fill-in-the-blank version.\n\nIt can be about the nervous first date, the embarrassing story that made you laugh, or the way you have both grown since you met. Add a promise for the year ahead, and the whole letter reads like a love note your partner will keep.",
    faq: [
      {
        question: "What makes a Valentine's letter special?",
        answer:
          "One specific promise, a nickname, a memory no one else shares \u2014 any detail only the two of you understand. That is what separates a Valentine's letter from a Valentine's card.",
      },
      {
        question: "Should a Valentine's letter be handwritten?",
        answer:
          "Yes, when you can. Handwriting adds the effort and intimacy that a screen cannot. If you must send it as a message, still personalize it with details.",
      },
    ],
  },
  "long-distance-love-letters": {
    intro:
      "In a long-distance relationship, a letter can be the most tangible way to feel close. It travels through the time zones when you cannot, and it gives the other person something physical to hold and keep by their pillow.\n\nWrite about the moments when you reach for them and they are not there \u2014 the empty side of the sofa, a story you caught yourself telling to them, a place you saved for the two of you. Mention the countdown until you meet again, and end with the phrase that will carry them through the weeks apart.",
    faq: [
      {
        question: "When should I send long-distance love letters?",
        answer:
          "Send them when you feel inspired, and especially around important days: birthdays, hard weeks, anniversaries, and the days just before you meet. It is steady ritual that makes long-distance feel deliberate rather than empty.",
      },
      {
        question: "How can I make a long-distance letter felt more personal?",
        answer:
          "Add a small physical touch: spray it lightly with your scent, tuck in a ticket stub, a leaf from your street, or a printed photo. Long-distance is about tangible reminders, and a letter is the perfect envelope.",
      },
    ],
  },
  "first-love-letter": {
    intro:
      "A first love letter is a personal note that puts new or newly understood feelings into words. It might be the first time you tell someone you have a crush on them, the first time you explain how much your partner means to you, or simply the first letter you have written to someone you love. It does not need to sound like a poem or promise a future you cannot know yet. The most memorable first letters are clear, kind, and recognizably yours. A small true detail—a conversation you keep thinking about, the way they make an ordinary day feel lighter, or the moment you realized your feelings had changed—will say more than a string of grand compliments.\n\nUse a first love letter when speaking face to face feels difficult, when you want to make a new relationship feel special, or when you would like to share a confession without putting the other person on the spot. A handwritten note can be a thoughtful surprise after a date or before time apart; a message can work when you are long-distance or prefer to start the conversation gently. If you are writing to a crush, keep the invitation low-pressure and leave room for an honest answer. If you are already together, focus on what you appreciate about your girlfriend or boyfriend and why this first letter matters to you both.\n\nBefore sending it, think about the stage of your relationship and choose words that fit. You can write a few sincere lines for a first confession, a longer note for a meaningful milestone, or a simple message just because you want to be open. There is no perfect date or required length. Write when you have something honest to share, reread the letter to make sure it sounds like you, and avoid asking for an immediate response. The purpose is not to create pressure or guarantee a particular reply; it is to express your feelings thoughtfully and give the other person the freedom to respond in their own time.",
    faq: [
      {
        question: "How do I write my first love letter?",
        answer:
          "Say what you feel in your own words, include one specific detail that explains why this person matters to you, and close with a gentle invitation or warm sign-off. Keep the message appropriate to how well you know each other.",
      },
      {
        question: "What if I am nervous about sending my first letter?",
        answer:
          "Draft it without trying to make it perfect, then take a short break and reread it. You are sharing a feeling, not demanding a particular answer. Choose a private, comfortable way to send it and give the recipient time to respond.",
      },
      {
        question: "How long should a first love letter be?",
        answer:
          "There is no required length. A few sincere sentences are enough for a first confession; add detail only when it feels natural. Aim for a letter the recipient can understand easily and that still sounds like you.",
      },
      {
        question: "Should I write a first love letter to my crush?",
        answer:
          "You can, if you are comfortable expressing your feelings and accepting any response. Keep it respectful and low-pressure: say you enjoy knowing them, share that you are interested, and let them decide whether they would like to spend more time together.",
      },
      {
        question: "What should I write in a first love letter to my girlfriend or boyfriend?",
        answer:
          "Tell them why you wanted to write this particular letter, mention a real moment or quality you appreciate, and say what you hope to share next. Personal details make the message feel genuine without needing elaborate language.",
      },
    ],
  },
  "proposal-love-letters": {
    intro:
      "A marriage proposal is one of the most significant moments in a love story, and a letter makes the moment deeply personal. A proposal letter carries the journey, the promise, and it ends with the biggest question of your life.\n\nWrite it ahead of time, then let it rest for a week. Read it aloud once and keep it in your own voice: what you have built, how they changed your life, and the future you want to wake up to. End clearly and slowly: \u201cWill you marry me?\u201d Then let the silence hold the moment.",
    faq: [
      {
        question: "How do I write a proposal love letter?",
        answer:
          "Tell the story of how your love became certain, make the promises that deserve to be kept, and end with the question. Practice it aloud, then deliver it from the heart rather than reading it word for word.",
      },
      {
        question: "Should the proposal letter end with the question?",
        answer:
          "Yes \u2014 the question comes last, after the feelings and promises, so it lands as the conclusion. Practice the delivery, stay calm, and let the answer breathe before you celebrate.",
      },
      {
        question: "How do I write a propose letter to my girlfriend?",
        answer:
          "Start with a specific memory that shows why you fell for her, be direct about wanting a future together, and keep the tone personal rather than formal \u2014 the best propose letters sound like you, not like a movie script.",
      },
    ],
  },
};