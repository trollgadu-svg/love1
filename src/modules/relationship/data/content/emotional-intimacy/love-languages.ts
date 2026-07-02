/**
 * LoveVerse — Relationship Advice Hub
 * Pillar article: "Love Languages Explained"
 */

import type { Article } from "../../../types";
import { getAuthor } from "../../authors";
import { getCategory } from "../../categories";
import { HUB_OG_IMAGE } from "../../../constants";

function category(slug: string) {
  const cat = getCategory(slug);
  if (!cat) throw new Error(`[relationship] Unknown category slug: "${slug}"`);
  return cat;
}

const article: Article = {
  id: "love-languages",
  slug: "love-languages",
  title: "Love Languages Explained: The Complete Guide to the 5 Love Languages",
  subtitle:
    "Everything you need to know about the five love languages — words of affirmation, acts of service, receiving gifts, quality time, and physical touch — and how understanding them can transform your relationship.",
  excerpt:
    "Discover the complete guide to the 5 love languages — words of affirmation, acts of service, receiving gifts, quality time, and physical touch. Learn how to identify your love language, understand your partner's, avoid common misconceptions, and use this knowledge to deepen your connection and build a stronger, more loving relationship.",
  category: category("emotional-intimacy"),
  author: getAuthor("dr-elena-rivera"),
  publishedAt: "2026-07-01",
  updatedAt: "2026-07-01",
  readingTime: 0,
  featuredImage:
    "https://res.cloudinary.com/dsxxjksi2/image/upload/v1782841110/resized_pexels-sahinsezerdincer-5751708_xv0hlk.webp",
  images: [],
  tags: [
    "love languages",
    "5 love languages",
    "what is my love language",
    "love language guide",
    "acts of service",
    "quality time",
    "words of affirmation",
    "physical touch",
    "receiving gifts",
  ],
  relatedArticles: [
    "how-to-build-emotional-intimacy",
    "how-to-communicate-better-in-a-relationship",
    "how-to-strengthen-a-relationship",
    "healthy-relationship-boundaries",
    "how-to-keep-a-relationship-strong",
  ],
  factChecked: true,
  factCheckedBy: "LoveVerse Relationship Editorial Team",
  content: {
    quickAnswer: {
      question: "What are the 5 love languages?",
      answer:
        "The five love languages, developed by Dr. Gary Chapman, are the different ways people express and experience love: Words of Affirmation (verbal appreciation and encouragement), Acts of Service (doing helpful tasks for your partner), Receiving Gifts (thoughtful presents that show you are remembered), Quality Time (undivided attention and meaningful presence), and Physical Touch (affection through contact and closeness). Most people have one primary love language that speaks to them most deeply, and understanding both your own and your partner's love language is key to building a fulfilling relationship.",
      detailedAnswer:
        "The concept of love languages was introduced by Dr. Gary Chapman in his 1992 book 'The 5 Love Languages: The Secret to Love That Lasts.' The core idea is that people express and receive love in different ways, and when partners speak different love languages, they can both be giving love sincerely without the other person feeling loved at all. The five love languages are: Words of Affirmation (verbal expressions of love, appreciation, and encouragement), Acts of Service (doing helpful tasks like cooking dinner, running errands, or fixing something), Receiving Gifts (thoughtful presents that communicate 'you were on my mind'), Quality Time (giving your undivided attention and being fully present together), and Physical Touch (affection through holding hands, hugging, kissing, and sexual intimacy). Most people have one primary love language that resonates most deeply, though they appreciate all five to varying degrees. Understanding your partner's primary love language allows you to express love in ways they will truly feel and recognise, transforming your relationship by ensuring your love actually reaches them.",
    },
    keyTakeaways: [
      "Love languages explain why you and your partner may express love differently — and why your love may not always feel received.",
      "There are five love languages: Words of Affirmation, Acts of Service, Receiving Gifts, Quality Time, and Physical Touch.",
      "Most people have one primary love language that speaks to them most deeply.",
      "Speaking your partner's love language is a choice — it may not come naturally, but it is a powerful act of love.",
      "Common misconceptions include assuming everyone shares your love language or that love languages are an excuse for not trying.",
      "Love languages are not fixed — they can change over time and in different life seasons.",
      "Understanding love languages improves communication, intimacy, and relationship satisfaction.",
      "Love languages are a tool for connection, not a test or a way to keep score.",
    ],
    sections: [
      {
        id: "quick-answer-summary",
        title: "Quick Answer: What Are the 5 Love Languages?",
        content:
          "The five love languages are Words of Affirmation, Acts of Service, Receiving Gifts, Quality Time, and Physical Touch. These represent the primary ways people express and receive love. When you and your partner have different primary love languages, you may both be expressing love sincerely, but neither feels truly loved. Understanding each other's love language helps you express love in a way your partner can actually feel and receive.",
      },
      {
        id: "history",
        title: "The History of the Love Languages Concept",
        content:
          "The concept of love languages was developed by Dr. Gary Chapman, a relationship counsellor and anthropologist, who observed a recurring pattern in his decades of working with couples. He noticed that partners would often say things like 'I do everything for them — why do they not feel loved?' The answer, he realised, was that they were expressing love in their own love language, not their partner's.\n\nChapman published 'The 5 Love Languages: The Secret to Love That Lasts' in 1992, and the book became a global phenomenon, selling over 20 million copies and being translated into 50+ languages. While the concept is not a formal psychological theory, it has resonated with millions of people because it captures a universal truth about relationships: love is not just about intention — it is about communication. You can have all the love in the world for someone, but if you do not express it in a way they can receive, they may not feel it.\n\nThe love languages framework has since been extended to parenting, friendships, and even workplace relationships, demonstrating its broad applicability to human connection.",
      },
      {
        id: "five-love-languages",
        title: "The Five Love Languages Explained",
        content:
          "Each love language represents a distinct way of expressing and receiving love. While everyone appreciates all five to some degree, most people have one or two primary languages that speak to them most deeply.",
        subsections: [
          {
            id: "words-of-affirmation",
            title: "1. Words of Affirmation",
            content:
              "Words of Affirmation is the love language of verbal expression. If this is your primary love language, you feel most loved when your partner expresses their appreciation, encouragement, and affection through words.\n\nHow to speak this love language:\n- Offer genuine compliments: 'You look amazing today' or 'I am so proud of you'\n- Express appreciation for specific things they do: 'Thank you for handling that — it meant so much to me'\n- Leave encouraging notes or send thoughtful texts during the day\n- Say 'I love you' regularly and mean it\n- Offer verbal encouragement during difficult times: 'I believe in you'\n- Acknowledge their strengths and qualities out loud\n\nWhat to avoid:\n- Criticism, especially harsh or constant criticism, is deeply painful\n- Insults or sarcastic remarks can be devastating\n- Silence or lack of verbal affirmation can feel like neglect\n\nReal-life example: For Priya, whose primary love language is Words of Affirmation, a simple 'I really appreciate how hard you worked on that project' from her partner means more than any gift or gesture. When her partner goes through a period of not saying these things, she feels unseen and unloved, even if he is showing love in other ways.",
          },
          {
            id: "acts-of-service",
            title: "2. Acts of Service",
            content:
              "Acts of Service is the love language of helpful action. If this is your primary love language, you feel most loved when your partner does things for you that make your life easier or more pleasant.\n\nHow to speak this love language:\n- Do household chores without being asked\n- Run errands your partner usually handles\n- Make them breakfast or coffee in the morning\n- Take care of a task they have been dreading\n- Offer practical help when they are stressed or busy\n- Anticipate their needs and act without being told\n\nWhat to avoid:\n- Making promises you do not keep — broken commitments are deeply hurtful\n- Procrastinating on tasks you said you would do\n- Acting like you are doing them a favour when helping\n- Using acts of service as a bargaining chip or keeping score\n\nReal-life example: When Carlos comes home to find his wife has fixed the shelf he was meaning to get to, or taken his car for an oil change, he feels deeply loved. These acts communicate 'I see you, I care about your wellbeing, and I want to make your life easier.' When she stops doing these things, he feels unloved even if she is saying loving words.",
          },
          {
            id: "receiving-gifts",
            title: "3. Receiving Gifts",
            content:
              "Receiving Gifts is the love language of tangible symbols of love. If this is your primary love language, you feel most loved when your partner gives you thoughtful presents that show they were thinking of you.\n\nHow to speak this love language:\n- Give thoughtful gifts that show you know their preferences and interests\n- Surprise them with small, unexpected presents — not just on special occasions\n- Bring them something from your day — a flower, their favourite snack\n- Wrap gifts with care and present them with attention\n- Remember special occasions and celebrate them with meaningful gifts\n- Give the gift of your presence and undivided attention as a present itself\n\nWhat to avoid:\n- Forgetting birthdays, anniversaries, or other important occasions\n- Giving thoughtless, last-minute gifts that show no consideration\n- Using gifts as a replacement for emotional presence or to apologise without change\n- Making them feel like gifts are transactional or expected\n\nReal-life example: For Maya, the most meaningful expression of love is when her partner brings her favourite tea when she is having a hard day, or picks up a book he knows she has been wanting to read. These small gifts say 'I was thinking of you even when you were not here.' The thoughtfulness matters far more than the cost.",
          },
          {
            id: "quality-time",
            title: "4. Quality Time",
            content:
              "Quality Time is the love language of focused attention. If this is your primary love language, you feel most loved when your partner gives you their undivided presence and engages with you meaningfully.\n\nHow to speak this love language:\n- Give your full attention — put away your phone, turn off the TV, make eye contact\n- Have meaningful conversations that go beyond logistics\n- Go on regular date nights and make them a priority\n- Take walks together, cook together, or do activities that allow conversation\n- Create rituals of connection — morning coffee together, evening check-ins\n- Listen actively and engage with what they are saying\n\nWhat to avoid:\n- Being distracted — scrolling your phone while they talk is deeply hurtful\n- Cancelling plans or cutting time together short\n- Being physically present but mentally absent\n- Allowing work, children, or other obligations to consistently take priority\n\nReal-life example: For James, nothing says 'I love you' like when his partner puts down her phone, looks him in the eye, and asks about his day with genuine curiosity. When they have a weekend with no plans, just being together, he feels completely fulfilled. When she is distracted and busy, he feels lonely even if they are in the same room.",
          },
          {
            id: "physical-touch",
            title: "5. Physical Touch",
            content:
              "Physical Touch is the love language of physical affection and closeness. If this is your primary love language, you feel most loved when your partner expresses love through touch and physical presence.\n\nHow to speak this love language:\n- Hold hands while walking, watching TV, or sitting together\n- Hug frequently and make hugs last longer than a brief squeeze\n- Offer back rubs, foot massages, or casual physical affection\n- Kiss hello and goodbye with intention\n- Sit close to each other and initiate physical contact\n- Prioritise sexual intimacy as part of your connection\n- Use touch to offer comfort, reassurance, and connection\n\nWhat to avoid:\n- Withdrawing physical affection during conflict or disagreement\n- Being physically distant or rejecting touch\n- Prioritising sex over other forms of physical affection\n- Using touch only when you want something sexual\n\nReal-life example: For Alex, a hand on his shoulder as he passes by, a hug when he comes home, and cuddling on the couch are the primary ways he feels loved. When his partner is going through a period of not initiating touch, he feels rejected and disconnected, even if she is expressing love in other ways.",
          },
        ],
      },
      {
        id: "examples",
        title: "Love Languages in Action: Real-Life Examples",
        content:
          "Understanding love languages is one thing — practising them is another. Here are real-life examples of how love languages play out in relationships:\n\n- Words of Affirmation couple: Sarah leaves her husband David a sticky note on the mirror every morning with an encouraging message. David, whose primary love language is Words of Affirmation, saves every note because they mean so much to him.\n\n- Acts of Service couple: Emma knows her wife Lauren hates doing the dishes, so she quietly takes over that chore without being asked. Lauren feels deeply loved because she experiences love through helpful actions.\n\n- Receiving Gifts couple: Tom keeps a mental list of things his boyfriend mentions wanting or liking, and surprises him with these items. The thoughtfulness behind each gift makes his boyfriend feel cherished.\n\n- Quality Time couple: Raj and Anita have a strict 'no phones at dinner' rule. Their nightly dinner conversations, where they truly connect and share about their lives, are the highlight of both their days.\n\n- Physical Touch couple: Maria and Carlos hold hands every time they walk anywhere together. When watching TV, they sit close with their legs touching. These small physical connections keep them feeling close and connected.\n\n- Mixed love languages: When partners have different primary love languages, the key is learning to speak each other's language. For example, if one partner's primary language is Acts of Service and the other's is Physical Touch, the Acts of Service partner might give their partner a massage after a long day (speaking Physical Touch), while the Physical Touch partner might handle a chore their partner hates (speaking Acts of Service).",
      },
      {
        id: "misconceptions",
        title: "Common Misconceptions About Love Languages",
        content:
          "Despite their popularity, love languages are often misunderstood. Here are the most common misconceptions:\n\nMisconception 1: 'We should only speak our partner's love language.'\nTruth: While prioritising your partner's primary language is powerful, everyone benefits from all five languages. Variety keeps your expression of love rich and complete.\n\nMisconception 2: 'Love languages are an excuse not to try.'\nTruth: Saying 'That is not my love language' should not be an excuse to stop expressing love. Love languages are a tool to help you love better, not a reason to love less.\n\nMisconception 3: 'Love languages never change.'\nTruth: Your primary love language can shift over time and in different life seasons. Parenthood, career changes, health challenges, and aging can all affect what makes you feel most loved.\n\nMisconception 4: 'You only have one love language.'\nTruth: Most people have a primary language and one or two secondary languages. You likely appreciate all five to some degree.\n\nMisconception 5: 'Love languages are scientifically proven.'\nTruth: Love languages are a helpful framework, not a formal psychological theory. While millions have found them useful, they should be used as a tool for conversation and connection, not as absolute truth.\n\nMisconception 6: 'If my partner loved me, they would know my love language.'\nTruth: No one can read your mind. You have to communicate your needs. In fact, part of the value of the love languages framework is that it gives you a vocabulary to have these conversations.",
      },
      {
        id: "compatibility",
        title: "Love Languages and Relationship Compatibility",
        content:
          "A common question is whether couples need to have the same love language to be compatible. The answer is no — having different love languages is not a sign of incompatibility. In fact, nearly all couples have different primary love languages. The key is not sameness — it is willingness.\n\nThe couples who thrive with different love languages are the ones who:\n- Learn each other's love language and make an effort to speak it\n- Do not dismiss their partner's love language just because it does not come naturally\n- Communicate openly about what makes them feel loved\n- Do not use love languages as a scorecard or weapon during arguments\n- Recognise that speaking their partner's language is an act of love in itself\n\nThe danger is not having different love languages. The danger is refusing to learn and speak each other's language. When both partners are committed to expressing love in the way the other can receive it, love languages become a bridge rather than a barrier.",
      },
      {
        id: "relationship-tips",
        title: "Using Love Languages to Improve Your Relationship",
        content:
          "Knowing your love languages is just the beginning. Here is how to use this knowledge to transform your relationship:\n\n1. Have an open conversation about love languages. Share what makes you feel most loved and ask your partner what makes them feel most loved. Be curious, not defensive.\n\n2. Do not just ask — observe. Pay attention to what your partner complains about or requests most often. If they frequently say 'You never spend time with me,' Quality Time may be their primary language. If they say 'You never help around the house,' Acts of Service might be key.\n\n3. Make a conscious effort to speak their language daily. Even small gestures in their primary love language have a powerful impact.\n\n4. Be patient with yourself and your partner. Speaking a language that is not your own takes practice. Celebrate effort, not perfection.\n\n5. Revisit the conversation regularly. Love languages can change over time. Check in every few months or during major life transitions.\n\n6. Do not use love languages as a weapon. Avoid saying things like 'You never speak my love language' during arguments. Use this tool for connection, not criticism.\n\n7. Remember that love languages are one tool, not the whole toolbox. They are valuable for understanding how to express love, but they do not replace other important relationship skills like communication, trust, and respect.",
      },
      {
        id: "quiz-cta",
        title: "Discover Your Love Language",
        content:
          "Not sure what your primary love language is? The best way to discover it is to ask yourself a few key questions:\n- What do I most often request from my partner? (Our requests often reveal our love language)\n- What hurts me most deeply in my relationship? (Our pain points point to what we value most)\n- What do I most often do for my partner? (We tend to express love in the language we prefer to receive)\n\nTake the official 5 Love Languages quiz at 5lovelanguages.com to identify your primary and secondary love languages. Share your results with your partner and have a conversation about what they mean for your relationship.",
      },
      {
        id: "faq",
        title: "Frequently Asked Questions About Love Languages",
        content:
          "Here are answers to the most common questions people have about love languages.",
      },
    ],
    expertTips: [
      {
        id: "tip-observe",
        title: "Watch what your partner requests most often",
        content:
          "The most reliable way to identify your partner's love language is not to ask them directly — it is to observe what they most frequently request, complain about, or do for you. If they constantly ask you to spend time with them, Quality Time is likely their language. If they often complain that you do not help enough, Acts of Service may be key. Our requests and complaints reveal what matters most to us.",
        authorName: "Dr. Elena Rivera",
        authorCredentials: "Licensed Marriage & Family Therapist (LMFT)",
      },
      {
        id: "tip-effort",
        title: "Speaking your partner's language is a choice, not a talent",
        content:
          "Speaking a love language that does not come naturally to you may feel awkward at first. That is normal and okay. The effort itself communicates love — your partner will see that you are trying to love them in their language, and that effort means as much as the gesture itself. Do not let discomfort stop you from trying.",
        authorName: "Dr. Elena Rivera",
        authorCredentials: "Licensed Marriage & Family Therapist (LMFT)",
      },
      {
        id: "tip-multilingual",
        title: "Become multilingual in love",
        content:
          "The most loving partners are not the ones who speak only one language perfectly — they are the ones who make an effort to speak all five languages. While prioritising your partner's primary language is essential, expressing love in multiple ways creates a rich, varied, and deeply satisfying relationship. Variety keeps love fresh.",
        authorName: "Dr. Elena Rivera",
        authorCredentials: "Licensed Marriage & Family Therapist (LMFT)",
      },
      {
        id: "tip-changes",
        title: "Love languages can change — pay attention",
        content:
          "Your partner's love language may change over time. A new parent who previously valued Quality Time may now feel most loved through Acts of Service. A partner going through a difficult time may need more Physical Touch for comfort. Stay curious and keep checking in. Do not assume that what worked five years ago still works today.",
        authorName: "Dr. Elena Rivera",
        authorCredentials: "Licensed Marriage & Family Therapist (LMFT)",
      },
    ],
    tables: [
      {
        id: "table-love-languages-overview",
        caption: "Overview of the 5 love languages: how to speak each one and what to avoid",
        headers: ["Love Language", "Core Need", "How to Express", "What to Avoid"],
        rows: [
          ["Words of Affirmation", "Verbal appreciation and encouragement", "Compliments, 'I love you,' encouraging notes, verbal support", "Criticism, harsh words, silence, sarcasm"],
          ["Acts of Service", "Helpful actions that ease daily life", "Doing chores, running errands, fixing things, anticipating needs", "Broken promises, procrastination, keeping score"],
          ["Receiving Gifts", "Tangible symbols of love and thoughtfulness", "Thoughtful presents, surprise gifts, remembering occasions", "Forgetting occasions, thoughtless gifts, using gifts as apology"],
          ["Quality Time", "Focused, undivided attention and presence", "Deep conversations, date nights, phone-free time, shared activities", "Distractions, cancelling plans, mental absence, constant busyness"],
          ["Physical Touch", "Physical affection and closeness", "Holding hands, hugging, kissing, cuddling, sexual intimacy", "Withdrawing touch, rejecting affection, touch only for sex"],
        ],
      },
    ],
    faqs: [
      {
        id: "ll-faq-1",
        question: "What are the 5 love languages?",
        answer:
          "The five love languages, developed by Dr. Gary Chapman, are Words of Affirmation, Acts of Service, Receiving Gifts, Quality Time, and Physical Touch. They represent the primary ways people express and receive love in romantic relationships.",
      },
      {
        id: "ll-faq-2",
        question: "How do I find out my love language?",
        answer:
          "The most reliable way is to take the official 5 Love Languages quiz at 5lovelanguages.com. You can also reflect on what you most often request from your partner, what hurts you most deeply, and how you naturally express love to others — these patterns usually reveal your primary love language.",
      },
      {
        id: "ll-faq-3",
        question: "Can you have more than one love language?",
        answer:
          "Yes. Most people have a primary love language and one or two secondary languages that are also important to them. While one language usually speaks loudest, everyone appreciates all five love languages to varying degrees.",
      },
      {
        id: "ll-faq-4",
        question: "What if my partner's love language is different from mine?",
        answer:
          "This is normal and even expected. The key is learning to speak each other's language — making an effort to express love in the way your partner can best receive it. This may not come naturally, but the effort itself is a powerful expression of love.",
      },
      {
        id: "ll-faq-5",
        question: "Can love languages change over time?",
        answer:
          "Yes, love languages can change as you go through different life seasons and experiences. Parenthood, career changes, health challenges, aging, and personal growth can all affect what makes you feel most loved. It is important to check in with each other regularly.",
      },
      {
        id: "ll-faq-6",
        question: "Are love languages scientifically proven?",
        answer:
          "Love languages are a popular framework developed by relationship counsellor Dr. Gary Chapman, not a formal scientific theory. While millions of people have found them helpful for improving their relationships, they should be used as a practical tool for connection rather than absolute truth.",
      },
      {
        id: "ll-faq-7",
        question: "What is the most common love language?",
        answer:
          "Research and surveys on love languages suggest that Quality Time and Words of Affirmation are among the most common primary love languages, though preferences vary across different populations, age groups, and cultural backgrounds.",
      },
      {
        id: "ll-faq-8",
        question: "Can love languages help in non-romantic relationships?",
        answer:
          "Absolutely. The love languages framework has been extended to parenting, friendships, and workplace relationships. Understanding how your children, friends, or colleagues prefer to receive appreciation can significantly improve those relationships.",
      },
      {
        id: "ll-faq-9",
        question: "What if I do not know my love language?",
        answer:
          "If you are unsure, start by observing your own behaviour. What do you most often request from your partner? What hurts you most deeply? How do you naturally express love to others? These patterns usually point toward your primary love language. The official quiz can also provide clarity.",
      },
      {
        id: "ll-faq-10",
        question: "Is it bad if my partner and I have the same love language?",
        answer:
          "Not at all. Having the same love language can make it easier to express love in ways both of you appreciate. However, it is still important to practice all five languages and avoid taking each other for granted.",
      },
      {
        id: "ll-faq-11",
        question: "How do I speak a love language that does not come naturally to me?",
        answer:
          "Start small and be intentional. If Physical Touch does not come naturally, start with holding hands for a few minutes each day. If Words of Affirmation feels awkward, write one compliment on a sticky note each morning. The effort itself communicates love, and it gets easier with practice.",
      },
      {
        id: "ll-faq-12",
        question: "Do love languages apply to long-distance relationships?",
        answer:
          "Yes, with some adaptation. Words of Affirmation can be expressed through texts, letters, and video calls. Quality Time can be scheduled virtual dates. Receiving Gifts can be sent by mail. Acts of Service can be helping with online tasks. Physical Touch is the most challenging, but planning visits and sending items with your scent can help.",
      },
      {
        id: "ll-faq-13",
        question: "Can love languages be used as an excuse for bad behaviour?",
        answer:
          "They should not be. Love languages are a tool for improving connection, not a justification for neglect. Saying 'That is not my love language' to avoid expressing love is a misuse of the framework. Love languages are meant to expand how you love, not limit it.",
      },
      {
        id: "ll-faq-14",
        question: "How do children benefit from understanding love languages?",
        answer:
          "Understanding your child's love language can transform your relationship with them. You learn to express love in ways they can truly feel — whether that is through quality time, words of encouragement, acts of service, gifts, or physical affection. Children who feel loved in their language are more secure, confident, and connected.",
      },
      {
        id: "ll-faq-15",
        question: "What if my love language is not being met in my relationship?",
        answer:
          "Start by communicating your needs clearly and specifically. Tell your partner what makes you feel loved and give them examples of what they can do. Be patient as they learn your language. If your needs continue to go unmet despite open communication and effort, consider couples therapy to address the deeper patterns in your relationship.",
      },
    ],
    summary:
      "The five love languages — Words of Affirmation, Acts of Service, Receiving Gifts, Quality Time, and Physical Touch — provide a powerful framework for understanding how you and your partner express and receive love. The most important insight is not which language you speak, but that you are willing to learn your partner's language and make an effort to speak it. Love languages are not a test, a scorecard, or an excuse — they are a tool for deeper connection and more intentional love. When both partners commit to loving each other in the way the other can best receive it, relationships transform. The effort to speak a language that is not your own is itself an act of love. Start by having an open conversation, observing each other's needs, and practicing small expressions of love in each other's primary languages. The goal is not perfection — it is connection.",
    checklist: [
      { id: "ll-c1", text: "I know my primary love language", checked: false },
      { id: "ll-c2", text: "I know my partner's primary love language", checked: false },
      { id: "ll-c3", text: "I have discussed love languages openly with my partner", checked: false },
      { id: "ll-c4", text: "I make a conscious effort to speak my partner's love language daily", checked: false },
      { id: "ll-c5", text: "I express love in all five languages, not just my primary one", checked: false },
      { id: "ll-c6", text: "I do not use love languages as an excuse to avoid expressing love", checked: false },
      { id: "ll-c7", text: "I observe my partner's requests and complaints to understand their needs", checked: false },
      { id: "ll-c8", text: "I check in regularly to see if my partner's love language has changed", checked: false },
      { id: "ll-c9", text: "I am patient with myself and my partner as we learn each other's languages", checked: false },
      { id: "ll-c10", text: "I use love languages as a tool for connection, not criticism", checked: false },
    ],
  },
  seo: {
    title: "Love Languages Explained: Complete Guide to the 5 Love Languages (2026)",
    description:
      "Discover the complete guide to the 5 love languages — words of affirmation, acts of service, receiving gifts, quality time, and physical touch. Learn how to identify your love language, avoid misconceptions, and build a stronger relationship.",
    canonical: "https://myloveverse.com/relationship-advice/emotional-intimacy/love-languages",
    ogImage: HUB_OG_IMAGE,
    ogImageAlt: "Love languages explained — complete guide to the 5 love languages",
    keywords: [
      "love languages",
      "5 love languages",
      "what is my love language",
      "love language guide",
      "acts of service",
      "quality time",
      "words of affirmation",
      "physical touch",
      "receiving gifts",
      "love languages explained",
    ],
    schemaType: "Article",
  },
};

export default article;