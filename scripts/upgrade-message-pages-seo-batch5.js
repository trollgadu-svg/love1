const fs = require("fs");
const path = require("path");
const MESSAGES_DIR = path.join(__dirname, "..", "src", "app", "messages");

const categories = [
  {
    slug: "morning-texts-for-her", name: "Morning Texts for Her", title: "Morning Texts for Her",
    desc: "Discover 500+ morning texts for her, sweet good morning messages and romantic wake-up notes for the woman you love.",
    tag: "For Her", ogSlug: "morning-texts-for-her",
    keywords: ["morning texts for her", "good morning messages for her", "romantic morning texts for girlfriend", "wake up texts for her", "morning wishes for her", "sweet good morning for her", "morning love notes for her", "good morning girlfriend texts", "morning SMS for her", "LoveVerse morning for her", "cute morning texts for her", "romantic wake up messages", "good morning beautiful texts", "sunrise messages for her", "morning paragraphs for her"],
    seoSections: [
      { heading: "Sweet Morning Texts for the Woman You Love", text: "Start her day with sweet morning texts that make her feel loved and cherished. These messages remind her she is your first thought and fill her morning with warmth." },
      { heading: "Romantic Good Morning Messages for Her", text: "Send romantic good morning messages that make her smile from the moment she wakes. Each text is designed to make her feel special and deeply loved." },
      { heading: "Wake Up Texts to Brighten Her Morning", text: "Brighten her morning with wake up texts that show how much you care. These messages set a positive tone for her entire day." },
      { heading: "Why Morning Messages Matter for Her", text: "Morning messages show her she is your priority from sunrise. They create a beautiful daily ritual of love that strengthens your bond." },
      { heading: "LoveVerse Morning Texts for Her Collection Guide", text: "Our morning texts for her collection features sweet, romantic, and loving messages to start her day beautifully." },
    ],
    faqItems: [
      { question: "What should I text her in the morning?", answer: "Send a warm message that lets her know she is your first thought. Compliment her, wish her a great day, and express your love." },
      { question: "How do I make her smile with a morning text?", answer: "Use sweet compliments, affectionate words, and genuine warmth. Let her know she makes your life better." },
      { question: "What are romantic morning texts for her?", answer: "Romantic morning texts express love and admiration while wishing her a beautiful day ahead." },
      { question: "How often should I send morning texts?", answer: "Daily morning texts can become a beautiful ritual. Consistency shows her she is always your priority." },
      { question: "What if we live together?", answer: "Even living together, a sweet morning text or note can be a beautiful surprise that adds romance to your routine." },
      { question: "What are cute wake up texts?", answer: "Cute wake up texts are playful and sweet, mixing affection with morning wishes." },
      { question: "How do I keep morning texts fresh?", answer: "Vary your messages between sweet, romantic, and playful. Reference plans, memories, or inside jokes." },
      { question: "What if she is not a morning person?", answer: "Send a gentle, loving message that respects her morning mood while letting her know you are thinking of her." },
    ],
    internalLinks: [
      { name: "Morning Texts for Him", href: "/messages/morning-texts-for-him/1" },
      { name: "Good Morning Messages", href: "/messages/good-morning-messages/1" },
      { name: "Night Texts for Her", href: "/messages/night-texts-for-her/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Good Morning Quotes", href: "/quotes/good-morning-love-quotes/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
    ],
    peopleAlsoSearch: [
      { name: "Morning Texts for Him", href: "/messages/morning-texts-for-him/1" },
      { name: "Good Morning Messages", href: "/messages/good-morning-messages/1" },
      { name: "Night Texts for Her", href: "/messages/night-texts-for-her/1" },
      { name: "Good Morning Quotes", href: "/quotes/good-morning-love-quotes/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Cute Texts", href: "/messages/cute-text-messages/1" },
      { name: "Paragraphs for Girlfriend", href: "/messages/paragraphs-for-girlfriend/1" },
    ],
    aeo: {
      aiSummary: "LoveVerse's Morning Texts for Her collection features over 500 sweet good morning messages, romantic wake-up notes, and loving texts for the woman you love.",
      quickAnswer: "The best morning texts for her are warm, personal, and show she is your first thought. LoveVerse offers 500+ morning texts for her.",
      keyTakeaways: ["Morning texts show her she is your priority", "Sweet compliments make her smile", "Consistency builds a beautiful morning ritual", "Even living together, surprise texts add romance", "LoveVerse offers morning texts for every relationship"],
      voiceSearchAnswer: "LoveVerse has over 500 morning texts for her. Find sweet good morning messages, romantic wake-up notes, and loving texts for the woman you love.",
      featuredSnippet: "Morning texts for her are loving messages sent at the start of the day to show the woman you love she is your first thought. The best ones combine warmth, compliments, and genuine affection.",
    },
    geoEntities: ["morning", "love", "romance", "affection", "thoughtfulness", "caring", "relationship", "happiness", "devotion", "attention", "kindness"],
  },
  {
    slug: "morning-texts-for-him", name: "Morning Texts for Him", title: "Morning Texts for Him",
    desc: "Discover 500+ morning texts for him, sweet good morning messages and romantic wake-up notes for the man you love.",
    tag: "For Him", ogSlug: "morning-texts-for-him",
    keywords: ["morning texts for him", "good morning messages for him", "romantic morning texts for boyfriend", "wake up texts for him", "morning wishes for him", "sweet good morning for him", "morning love notes for him", "good morning boyfriend texts", "morning SMS for him", "LoveVerse morning for him", "cute morning texts for him", "good morning handsome texts", "morning paragraphs for him", "motivational morning texts for him"],
    seoSections: [
      { heading: "Sweet Morning Texts for the Man You Love", text: "Start his day with sweet morning texts that show him he is loved and appreciated. These messages give him confidence and warmth as he begins his day." },
      { heading: "Romantic Good Morning Messages for Him", text: "Send romantic good morning messages that make him feel special and loved. These texts remind him of your love from the very first moment of his day." },
      { heading: "Wake Up Texts to Energize His Morning", text: "Brighten his morning with wake up texts that motivate and inspire him. Your words can set a positive tone for his entire day ahead." },
      { heading: "Why Morning Messages Matter for Him", text: "Morning messages show him he is your priority and that you are thinking of him. This daily gesture strengthens your emotional connection." },
      { heading: "LoveVerse Morning Texts for Him Collection Guide", text: "Our morning texts for him collection features sweet, romantic, and encouraging messages to start his day perfectly." },
    ],
    faqItems: [
      { question: "What should I text him in the morning?", answer: "Send a warm message that lets him know he is your first thought. Compliment him, encourage him, and express your love." },
      { question: "How do I make him smile with a morning text?", answer: "Use sweet words, show appreciation, and remind him how much he means to you. A loving message can brighten his whole day." },
      { question: "What are romantic morning texts for him?", answer: "Romantic morning texts express love and admiration while wishing him a great day ahead." },
      { question: "How often should I send morning texts?", answer: "Daily texts create a beautiful routine. Consistency shows him he is always on your mind." },
      { question: "What if we live together?", answer: "Even together, a sweet morning text can be a beautiful surprise that adds romance to your morning." },
      { question: "What are motivational morning texts?", answer: "Motivational texts encourage him to have a great day and remind him that you believe in him." },
      { question: "How do I keep morning texts interesting?", answer: "Mix sweet, romantic, and playful messages. Reference your plans or shared memories." },
      { question: "What if he is busy in the mornings?", answer: "Send a simple loving message that he can read when he has a moment. Quality matters more than length." },
    ],
    internalLinks: [
      { name: "Morning Texts for Her", href: "/messages/morning-texts-for-her/1" },
      { name: "Good Morning Messages", href: "/messages/good-morning-messages/1" },
      { name: "Night Texts for Him", href: "/messages/night-texts-for-him/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Good Morning Quotes", href: "/quotes/good-morning-love-quotes/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
    ],
    peopleAlsoSearch: [
      { name: "Morning Texts for Her", href: "/messages/morning-texts-for-her/1" },
      { name: "Good Morning Messages", href: "/messages/good-morning-messages/1" },
      { name: "Night Texts for Him", href: "/messages/night-texts-for-him/1" },
      { name: "Good Morning Quotes", href: "/quotes/good-morning-love-quotes/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Cute Texts", href: "/messages/cute-text-messages/1" },
      { name: "Paragraphs for Boyfriend", href: "/messages/paragraphs-for-boyfriend/1" },
    ],
    aeo: {
      aiSummary: "LoveVerse's Morning Texts for Him collection features over 500 sweet good morning messages, romantic wake-up notes, and loving texts for the man you love.",
      quickAnswer: "The best morning texts for him are warm, encouraging, and show he is your first thought. LoveVerse offers 500+ morning texts for him.",
      keyTakeaways: ["Morning texts show him he is your priority", "Encouraging words motivate his day", "Consistency builds a loving routine", "Even living together, surprise texts add romance", "LoveVerse offers morning texts for every relationship"],
      voiceSearchAnswer: "LoveVerse has over 500 morning texts for him. Find sweet good morning messages, romantic wake-up notes, and loving texts for the man you love.",
      featuredSnippet: "Morning texts for him are loving messages sent at the start of the day to show the man you love he is your first thought. The best ones combine warmth, encouragement, and genuine affection.",
    },
    geoEntities: ["morning", "love", "romance", "encouragement", "caring", "relationship", "motivation", "happiness", "devotion", "attention", "kindness"],
  },
  {
    slug: "night-texts-for-her", name: "Night Texts for Her", title: "Night Texts for Her",
    desc: "Discover 500+ night texts for her, sweet good night messages and romantic bedtime wishes for the woman you love.",
    tag: "Night For Her", ogSlug: "night-texts-for-her",
    keywords: ["night texts for her", "good night messages for her", "romantic night texts for girlfriend", "bedtime texts for her", "night wishes for her", "sweet good night for her", "night love notes for her", "good night girlfriend texts", "night SMS for her", "LoveVerse night for her", "sweet dreams texts for her", "romantic bedtime messages", "night paragraphs for her"],
    seoSections: [
      { heading: "Sweet Night Texts for the Woman You Love", text: "End her day with sweet night texts that make her feel loved as she drifts off to sleep. These messages ensure her last thought is of your love." },
      { heading: "Romantic Good Night Messages for Her", text: "Send romantic good night messages that fill her heart with warmth before sleep. Sweet dreams wishes and loving words create a perfect end to her day." },
      { heading: "Bedtime Texts to Make Her Feel Cherished", text: "Make her feel cherished with bedtime texts that express your love and devotion. These messages create a beautiful nightly ritual of connection." },
      { heading: "Why Night Messages Matter for Her", text: "Night messages show her she is your last thought before sleep. This nightly gesture strengthens emotional bonds and creates a sense of security." },
      { heading: "LoveVerse Night Texts for Her Collection Guide", text: "Our night texts for her collection features sweet, romantic, and soothing messages to end her day with love." },
    ],
    faqItems: [
      { question: "What should I text her at night?", answer: "Send a warm message that lets her know she is your last thought. Wish her sweet dreams and express your love." },
      { question: "How do I make her feel loved with a night text?", answer: "Use affectionate words, sweet dreams wishes, and remind her how much she means to you." },
      { question: "What are romantic good night texts for her?", answer: "Romantic night texts combine sweet dreams wishes with expressions of love and devotion." },
      { question: "How often should I send night texts?", answer: "Daily night texts create a beautiful nightly ritual. Consistency shows her she is always in your heart." },
      { question: "What if we live together?", answer: "Even together, a sweet night text can be a romantic surprise that adds warmth to your bedtime routine." },
      { question: "What are sweet dreams messages?", answer: "Sweet dreams messages wish her peaceful sleep while letting her know she is loved." },
      { question: "How do I keep night texts fresh?", answer: "Vary your messages between sweet, romantic, and reflective. Share what you loved about your day together." },
      { question: "What if she goes to bed early?", answer: "Send your message at a time she will see it. A scheduled message can be a wonderful surprise." },
    ],
    internalLinks: [
      { name: "Night Texts for Him", href: "/messages/night-texts-for-him/1" },
      { name: "Good Night Messages", href: "/messages/good-night-messages/1" },
      { name: "Morning Texts for Her", href: "/messages/morning-texts-for-her/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Good Night Quotes", href: "/quotes/good-night-quotes/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
    ],
    peopleAlsoSearch: [
      { name: "Night Texts for Him", href: "/messages/night-texts-for-him/1" },
      { name: "Good Night Messages", href: "/messages/good-night-messages/1" },
      { name: "Morning Texts for Her", href: "/messages/morning-texts-for-her/1" },
      { name: "Sweet Dreams Quotes", href: "/quotes/sweet-dreams-quotes/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Cute Texts", href: "/messages/cute-text-messages/1" },
      { name: "Bedtime Stories", href: "/bedtime-stories" },
    ],
    aeo: {
      aiSummary: "LoveVerse's Night Texts for Her collection features over 500 sweet good night messages, romantic bedtime wishes, and loving texts for the woman you love.",
      quickAnswer: "The best night texts for her are warm and loving. Wish her sweet dreams and let her know she is your last thought. LoveVerse offers 500+ night texts.",
      keyTakeaways: ["Night texts show she is your last thought", "Sweet dreams wishes create warmth", "Consistency builds a nightly love ritual", "Even together, surprise texts add romance", "LoveVerse offers night texts for every relationship"],
      voiceSearchAnswer: "LoveVerse has over 500 night texts for her. Find sweet good night messages, romantic bedtime wishes, and loving texts for the woman you love.",
      featuredSnippet: "Night texts for her are loving messages sent at bedtime to show the woman you love she is your last thought. The best ones combine warmth, sweet dreams wishes, and genuine affection.",
    },
    geoEntities: ["night", "dreams", "love", "romance", "peace", "caring", "relationship", "affection", "thoughtfulness", "devotion", "happiness"],
  },
  {
    slug: "night-texts-for-him", name: "Night Texts for Him", title: "Night Texts for Him",
    desc: "Discover 500+ night texts for him, sweet good night messages and romantic bedtime wishes for the man you love.",
    tag: "Night For Him", ogSlug: "night-texts-for-him",
    keywords: ["night texts for him", "good night messages for him", "romantic night texts for boyfriend", "bedtime texts for him", "night wishes for him", "sweet good night for him", "night love notes for him", "good night boyfriend texts", "night SMS for him", "LoveVerse night for him", "sweet dreams texts for him", "night paragraphs for him"],
    seoSections: [
      { heading: "Sweet Night Texts for the Man You Love", text: "End his day with sweet night texts that make him feel loved and appreciated. These messages ensure his last thought is of your love and support." },
      { heading: "Romantic Good Night Messages for Him", text: "Send romantic good night messages that fill his heart with warmth as he ends his day. Loving words and sweet dreams wishes create a perfect nightly connection." },
      { heading: "Bedtime Texts to Show You Care", text: "Show him you care with bedtime texts that express your love and appreciation. These messages create a beautiful end to his day." },
      { heading: "Why Night Messages Matter for Him", text: "Night messages show him he is your last thought. This simple gesture strengthens your bond and creates a sense of security in your relationship." },
      { heading: "LoveVerse Night Texts for Him Collection Guide", text: "Our night texts for him collection features sweet, romantic, and soothing messages to end his day with love." },
    ],
    faqItems: [
      { question: "What should I text him at night?", answer: "Send a warm message that lets him know he is your last thought. Wish him restful sleep and express your love." },
      { question: "How do I make him feel loved with a night text?", answer: "Use affectionate words, appreciation, and sweet dreams wishes. Let him know he is in your heart." },
      { question: "What are romantic good night texts for him?", answer: "Romantic night texts combine sweet dreams wishes with expressions of love and appreciation." },
      { question: "How often should I send night texts?", answer: "Daily night texts create a beautiful nightly ritual. Consistency shows him he is always in your thoughts." },
      { question: "What if we live together?", answer: "Even together, a sweet night text can be a romantic surprise that adds warmth to your evening." },
      { question: "What are relaxing bedtime texts?", answer: "Relaxing bedtime texts help him unwind and feel peaceful before sleep." },
      { question: "How do I keep night texts fresh?", answer: "Vary your messages. Share what you appreciated about him today or what you look forward to tomorrow." },
      { question: "What if he works night shifts?", answer: "Send your message at a time that works for his schedule. The sentiment matters more than the specific time." },
    ],
    internalLinks: [
      { name: "Night Texts for Her", href: "/messages/night-texts-for-her/1" },
      { name: "Good Night Messages", href: "/messages/good-night-messages/1" },
      { name: "Morning Texts for Him", href: "/messages/morning-texts-for-him/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Good Night Quotes", href: "/quotes/good-night-quotes/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
    ],
    peopleAlsoSearch: [
      { name: "Night Texts for Her", href: "/messages/night-texts-for-her/1" },
      { name: "Good Night Messages", href: "/messages/good-night-messages/1" },
      { name: "Morning Texts for Him", href: "/messages/morning-texts-for-him/1" },
      { name: "Sweet Dreams Quotes", href: "/quotes/sweet-dreams-quotes/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Cute Texts", href: "/messages/cute-text-messages/1" },
      { name: "Relaxation Tips", href: "/relaxation-tips" },
    ],
    aeo: {
      aiSummary: "LoveVerse's Night Texts for Him collection features over 500 sweet good night messages, romantic bedtime wishes, and loving texts for the man you love.",
      quickAnswer: "The best night texts for him are warm and relaxing. Wish him peaceful sleep and let him know he is your last thought. LoveVerse offers 500+ night texts.",
      keyTakeaways: ["Night texts show he is your last thought", "Sweet dreams wishes create peace", "Consistency builds a nightly love ritual", "Even together, surprise texts add romance", "LoveVerse offers night texts for every relationship"],
      voiceSearchAnswer: "LoveVerse has over 500 night texts for him. Find sweet good night messages, romantic bedtime wishes, and loving texts for the man you love.",
      featuredSnippet: "Night texts for him are loving messages sent at bedtime to show the man you love he is your last thought. The best ones combine warmth, appreciation, and genuine affection.",
    },
    geoEntities: ["night", "dreams", "love", "romance", "peace", "caring", "relationship", "affection", "appreciation", "devotion", "happiness"],
  },
  {
    slug: "paragraphs-for-boyfriend", name: "Paragraphs for Boyfriend", title: "Paragraphs for Boyfriend",
    desc: "Discover 500+ paragraphs for boyfriend, long love letters and emotional messages to express your deepest feelings.",
    tag: "For Boyfriend", ogSlug: "paragraphs-for-boyfriend",
    keywords: ["paragraphs for boyfriend", "long love messages for him", "emotional paragraphs for boyfriend", "love letters for boyfriend", "deep paragraphs for him", "sweet paragraphs for boyfriend", "heartfelt paragraphs for boyfriend", "long distance paragraphs for him", "relationship paragraphs for boyfriend", "LoveVerse paragraphs boyfriend"],
    seoSections: [
      { heading: "Heartfelt Paragraphs for Your Boyfriend", text: "Express your deepest feelings with heartfelt paragraphs that capture everything you want him to know. These long messages create unforgettable moments of connection." },
      { heading: "Long Love Letters for Him", text: "Sometimes a few sentences are not enough. These long love letters help you express the depth of your feelings in beautiful, detailed paragraphs." },
      { heading: "Emotional Paragraphs That Touch His Heart", text: "Reach the deepest corners of his heart with emotional paragraphs that express your love. These messages create vulnerability and deepen your bond." },
      { heading: "Why Long Messages Strengthen Love", text: "Long, thoughtful messages show the depth of your feelings and the effort you put into expressing them. They create lasting memories and emotional intimacy." },
      { heading: "LoveVerse Paragraphs for Boyfriend Collection Guide", text: "Our paragraphs for boyfriend collection features long, heartfelt messages for every relationship moment. Find the perfect words to express your deepest feelings." },
    ],
    faqItems: [
      { question: "What are paragraphs for boyfriend?", answer: "Paragraphs for boyfriend are long, heartfelt messages that express deep feelings and emotions in detailed, meaningful ways." },
      { question: "How do I write a paragraph for him?", answer: "Write from your heart. Express your feelings, share memories, and tell him exactly what he means to you." },
      { question: "What are emotional paragraphs?", answer: "Emotional paragraphs express deep feelings of love, gratitude, and connection in a detailed, heartfelt way." },
      { question: "When should I send a long paragraph?", answer: "Send long paragraphs during quiet moments, after meaningful experiences, or whenever you feel overwhelmed with love." },
      { question: "Can paragraphs improve communication?", answer: "Absolutely. Long messages allow you to express feelings that short texts cannot capture." },
      { question: "What if I am not good at writing?", answer: "Write from your heart. Your genuine feelings matter more than perfect writing." },
      { question: "How long should a paragraph be?", answer: "There is no set length. Write until you have expressed everything you want to say." },
      { question: "What are romantic paragraphs?", answer: "Romantic paragraphs express deep love, desire, and appreciation in detailed, heartfelt language." },
    ],
    internalLinks: [
      { name: "Paragraphs for Girlfriend", href: "/messages/paragraphs-for-girlfriend/1" },
      { name: "Paragraphs for Husband", href: "/messages/paragraphs-for-husband/1" },
      { name: "Love Letters", href: "/love-letters" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Deep Love Messages", href: "/messages/deep-love-messages/1" },
    ],
    peopleAlsoSearch: [
      { name: "Paragraphs for Girlfriend", href: "/messages/paragraphs-for-girlfriend/1" },
      { name: "Love Letters", href: "/love-letters" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Deep Love Messages", href: "/messages/deep-love-messages/1" },
      { name: "Emotional Messages", href: "/messages/emotional-love-messages/1" },
      { name: "Gifts for Boyfriend", href: "/gifts/gifts-for-boyfriend" },
      { name: "Relationship Advice", href: "/love-tools/relationship-advice" },
    ],
    aeo: {
      aiSummary: "LoveVerse's Paragraphs for Boyfriend collection features over 500 long love letters, emotional messages, and heartfelt paragraphs for the man you love.",
      quickAnswer: "The best paragraphs for boyfriend come from the heart. Express your deepest feelings without holding back. LoveVerse offers 500+ paragraphs.",
      keyTakeaways: ["Long messages create deeper emotional intimacy", "Write from your heart about your feelings", "Share specific memories and reasons you love him", "Thoughtful paragraphs become cherished keepsakes", "LoveVerse offers paragraphs for every relationship moment"],
      voiceSearchAnswer: "LoveVerse has over 500 paragraphs for boyfriend. Find long love letters, emotional messages, and heartfelt paragraphs to express your deepest feelings.",
      featuredSnippet: "Paragraphs for boyfriend are long, heartfelt messages that express deep emotions in detailed, meaningful ways. They create emotional intimacy and become cherished keepsakes.",
    },
    geoEntities: ["love", "emotion", "paragraphs", "relationship", "connection", "devotion", "feelings", "intimacy", "vulnerability", "appreciation", "romance"],
  },
  {
    slug: "paragraphs-for-girlfriend", name: "Paragraphs for Girlfriend", title: "Paragraphs for Girlfriend",
    desc: "Discover 500+ paragraphs for girlfriend, long love letters and emotional messages to express your deepest feelings.",
    tag: "For Girlfriend", ogSlug: "paragraphs-for-girlfriend",
    keywords: ["paragraphs for girlfriend", "long love messages for her", "emotional paragraphs for girlfriend", "love letters for girlfriend", "deep paragraphs for her", "sweet paragraphs for girlfriend", "heartfelt paragraphs for girlfriend", "long distance paragraphs for her", "relationship paragraphs for girlfriend", "LoveVerse paragraphs girlfriend"],
    seoSections: [
      { heading: "Heartfelt Paragraphs for Your Girlfriend", text: "Express your deepest feelings with heartfelt paragraphs that show her how much she means to you. These long messages create unforgettable moments of love and connection." },
      { heading: "Long Love Letters for Her", text: "Sometimes feelings are too big for short texts. These long love letters help you express the depth of your devotion in beautiful, detailed paragraphs." },
      { heading: "Emotional Paragraphs That Touch Her Heart", text: "Reach the deepest corners of her heart with emotional paragraphs that express your love. These messages create vulnerability and deepen your bond." },
      { heading: "Why Long Messages Strengthen Love", text: "Thoughtful, detailed messages show the depth of your feelings and the effort you put into expressing them. They create lasting memories and emotional connection." },
      { heading: "LoveVerse Paragraphs for Girlfriend Collection Guide", text: "Our paragraphs for girlfriend collection features long, heartfelt messages for every relationship moment. Find the perfect words to express your deepest feelings." },
    ],
    faqItems: [
      { question: "What are paragraphs for girlfriend?", answer: "Paragraphs for girlfriend are long, heartfelt messages that express deep feelings and emotions in detailed, meaningful ways." },
      { question: "How do I write a paragraph for her?", answer: "Write from your heart. Express your feelings, share memories, and tell her exactly what she means to you." },
      { question: "What are emotional paragraphs?", answer: "Emotional paragraphs express deep feelings of love, gratitude, and connection in a detailed, heartfelt way." },
      { question: "When should I send a long paragraph?", answer: "Send long paragraphs during quiet moments, after meaningful experiences, or whenever you feel overwhelmed with love." },
      { question: "Can paragraphs improve communication?", answer: "Absolutely. Long messages allow you to express feelings that short texts cannot capture." },
      { question: "What if I am not good with words?", answer: "Write from your heart. Your genuine feelings matter more than perfect writing." },
      { question: "How long should a paragraph be?", answer: "There is no set length. Write until you have expressed everything you want to say." },
      { question: "What are romantic paragraphs?", answer: "Romantic paragraphs express deep love, desire, and appreciation in detailed, heartfelt language." },
    ],
    internalLinks: [
      { name: "Paragraphs for Boyfriend", href: "/messages/paragraphs-for-boyfriend/1" },
      { name: "Paragraphs for Wife", href: "/messages/paragraphs-for-wife/1" },
      { name: "Love Letters", href: "/love-letters" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Deep Love Messages", href: "/messages/deep-love-messages/1" },
    ],
    peopleAlsoSearch: [
      { name: "Paragraphs for Boyfriend", href: "/messages/paragraphs-for-boyfriend/1" },
      { name: "Love Letters", href: "/love-letters" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Deep Love Messages", href: "/messages/deep-love-messages/1" },
      { name: "Emotional Messages", href: "/messages/emotional-love-messages/1" },
      { name: "Gifts for Girlfriend", href: "/gifts/gifts-for-girlfriend" },
      { name: "Date Ideas", href: "/date-ideas" },
    ],
    aeo: {
      aiSummary: "LoveVerse's Paragraphs for Girlfriend collection features over 500 long love letters, emotional messages, and heartfelt paragraphs for the woman you love.",
      quickAnswer: "The best paragraphs for girlfriend come from the heart. Express your deepest feelings without holding back. LoveVerse offers 500+ paragraphs.",
      keyTakeaways: ["Long messages create deeper emotional intimacy", "Write from your heart about your feelings", "Share specific memories and reasons you love her", "Thoughtful paragraphs become cherished keepsakes", "LoveVerse offers paragraphs for every relationship moment"],
      voiceSearchAnswer: "LoveVerse has over 500 paragraphs for girlfriend. Find long love letters, emotional messages, and heartfelt paragraphs to express your deepest feelings.",
      featuredSnippet: "Paragraphs for girlfriend are long, heartfelt messages that express deep emotions in detailed, meaningful ways. They create emotional intimacy and become cherished keepsakes.",
    },
    geoEntities: ["love", "emotion", "paragraphs", "relationship", "connection", "devotion", "feelings", "intimacy", "vulnerability", "appreciation", "romance"],
  },
  {
    slug: "paragraphs-for-husband", name: "Paragraphs for Husband", title: "Paragraphs for Husband",
    desc: "Discover 500+ paragraphs for husband, long love letters and emotional messages for your life partner.",
    tag: "For Husband", ogSlug: "paragraphs-for-husband",
    keywords: ["paragraphs for husband", "long love messages for husband", "emotional paragraphs for husband", "love letters for husband", "deep paragraphs for husband", "sweet paragraphs for husband", "heartfelt paragraphs for husband", "marriage paragraphs for husband", "relationship paragraphs for husband", "LoveVerse paragraphs husband"],
    seoSections: [
      { heading: "Heartfelt Paragraphs for Your Husband", text: "Express your deepest love with paragraphs that honor your husband and your marriage. These long messages celebrate your journey together and deepen your bond." },
      { heading: "Long Love Letters for Your Life Partner", text: "Write long love letters that capture the depth of your commitment. These paragraphs express gratitude, love, and devotion for your husband." },
      { heading: "Emotional Paragraphs That Honor Your Marriage", text: "Reach his heart with emotional paragraphs that celebrate your marriage. These messages create intimacy and remind him of the beauty of your life together." },
      { heading: "Why Long Messages Strengthen Marriage", text: "Thoughtful, detailed messages show your husband the depth of your love and commitment. They create lasting memories and strengthen your marital bond." },
      { heading: "LoveVerse Paragraphs for Husband Collection Guide", text: "Our paragraphs for husband collection features long, heartfelt messages for every marriage moment. Find the perfect words to express your love." },
    ],
    faqItems: [
      { question: "What are paragraphs for husband?", answer: "Paragraphs for husband are long, heartfelt messages that express deep feelings of love and appreciation for your spouse." },
      { question: "How do I write a paragraph for my husband?", answer: "Write from your heart. Express your gratitude, share memories, and tell him why you love being his wife." },
      { question: "What are emotional paragraphs for husband?", answer: "Emotional paragraphs express deep feelings of love, gratitude, and commitment in a detailed, heartfelt way." },
      { question: "When should I send a long paragraph?", answer: "Send long paragraphs during quiet moments, on anniversaries, or whenever you feel overwhelmed with love." },
      { question: "Can paragraphs strengthen marriage?", answer: "Absolutely. Long messages allow you to express feelings that deepen your emotional connection." },
      { question: "What if I struggle with words?", answer: "Your genuine feelings matter more than perfect writing. Speak from your heart." },
      { question: "How long should a paragraph be?", answer: "There is no set length. Write until you have expressed everything in your heart." },
      { question: "What are romantic paragraphs for husband?", answer: "Romantic paragraphs express deep love, desire, and appreciation for your husband." },
    ],
    internalLinks: [
      { name: "Paragraphs for Wife", href: "/messages/paragraphs-for-wife/1" },
      { name: "Paragraphs for Boyfriend", href: "/messages/paragraphs-for-boyfriend/1" },
      { name: "Marriage Wishes", href: "/messages/marriage-wishes/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Deep Love Messages", href: "/messages/deep-love-messages/1" },
    ],
    peopleAlsoSearch: [
      { name: "Paragraphs for Wife", href: "/messages/paragraphs-for-wife/1" },
      { name: "Love Letters", href: "/love-letters" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Marriage Wishes", href: "/messages/marriage-wishes/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Deep Love Messages", href: "/messages/deep-love-messages/1" },
      { name: "Gifts for Husband", href: "/gifts/gifts-for-husband" },
      { name: "Anniversary Messages", href: "/messages/anniversary-messages/1" },
    ],
    aeo: {
      aiSummary: "LoveVerse's Paragraphs for Husband collection features over 500 long love letters, emotional messages, and heartfelt paragraphs for your life partner.",
      quickAnswer: "The best paragraphs for husband come from the heart. Express your gratitude and love for your marriage. LoveVerse offers 500+ paragraphs.",
      keyTakeaways: ["Long messages strengthen marital bonds", "Express gratitude for your journey together", "Share memories and reasons you love him", "Thoughtful paragraphs become cherished keepsakes", "LoveVerse offers paragraphs for every marriage moment"],
      voiceSearchAnswer: "LoveVerse has over 500 paragraphs for husband. Find long love letters, emotional messages, and heartfelt paragraphs for your life partner.",
      featuredSnippet: "Paragraphs for husband are long, heartfelt messages that express deep love and appreciation for your spouse. They create emotional intimacy and celebrate your marriage.",
    },
    geoEntities: ["marriage", "love", "husband", "emotion", "paragraphs", "relationship", "commitment", "devotion", "gratitude", "partnership", "intimacy"],
  },
  {
    slug: "paragraphs-for-wife", name: "Paragraphs for Wife", title: "Paragraphs for Wife",
    desc: "Discover 500+ paragraphs for wife, long love letters and emotional messages for your better half.",
    tag: "For Wife", ogSlug: "paragraphs-for-wife",
    keywords: ["paragraphs for wife", "long love messages for wife", "emotional paragraphs for wife", "love letters for wife", "deep paragraphs for wife", "sweet paragraphs for wife", "heartfelt paragraphs for wife", "marriage paragraphs for wife", "relationship paragraphs for wife", "LoveVerse paragraphs wife"],
    seoSections: [
      { heading: "Heartfelt Paragraphs for Your Wife", text: "Express your deepest love with paragraphs that honor your wife and your marriage. These long messages celebrate her beauty, love, and the joy she brings to your life." },
      { heading: "Long Love Letters for Your Better Half", text: "Write long love letters that capture the depth of your devotion. These paragraphs express gratitude, romance, and commitment for your wife." },
      { heading: "Emotional Paragraphs That Celebrate Your Love", text: "Reach her heart with emotional paragraphs that celebrate your marriage. These messages create intimacy and remind her how deeply she is loved." },
      { heading: "Why Long Messages Deepen Marriage", text: "Thoughtful, detailed messages show your wife the depth of your love. They create lasting memories and strengthen your emotional connection." },
      { heading: "LoveVerse Paragraphs for Wife Collection Guide", text: "Our paragraphs for wife collection features long, heartfelt messages for every marriage moment. Find the perfect words to express your love." },
    ],
    faqItems: [
      { question: "What are paragraphs for wife?", answer: "Paragraphs for wife are long, heartfelt messages that express deep feelings of love and appreciation for your spouse." },
      { question: "How do I write a paragraph for my wife?", answer: "Write from your heart. Express your love, compliment her, and tell her why you feel blessed to be her husband." },
      { question: "What are emotional paragraphs for wife?", answer: "Emotional paragraphs express deep feelings of love, gratitude, and devotion in a detailed, heartfelt way." },
      { question: "When should I send a long paragraph?", answer: "Send long paragraphs during quiet moments, on special occasions, or whenever you feel overwhelmed with love." },
      { question: "Can paragraphs strengthen marriage?", answer: "Absolutely. Long messages allow you to express feelings that deepen your emotional bond." },
      { question: "What if I am not poetic?", answer: "Your genuine feelings matter more than poetic language. Speak from your heart sincerely." },
      { question: "How long should a paragraph be?", answer: "There is no set length. Write until you have expressed everything you feel." },
      { question: "What are romantic paragraphs for wife?", answer: "Romantic paragraphs express deep love, desire, and appreciation for your wife." },
    ],
    internalLinks: [
      { name: "Paragraphs for Husband", href: "/messages/paragraphs-for-husband/1" },
      { name: "Paragraphs for Girlfriend", href: "/messages/paragraphs-for-girlfriend/1" },
      { name: "Marriage Wishes", href: "/messages/marriage-wishes/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Deep Love Messages", href: "/messages/deep-love-messages/1" },
    ],
    peopleAlsoSearch: [
      { name: "Paragraphs for Husband", href: "/messages/paragraphs-for-husband/1" },
      { name: "Love Letters", href: "/love-letters" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Marriage Wishes", href: "/messages/marriage-wishes/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Deep Love Messages", href: "/messages/deep-love-messages/1" },
      { name: "Gifts for Wife", href: "/gifts/gifts-for-wife" },
      { name: "Anniversary Messages", href: "/messages/anniversary-messages/1" },
    ],
    aeo: {
      aiSummary: "LoveVerse's Paragraphs for Wife collection features over 500 long love letters, emotional messages, and heartfelt paragraphs for your better half.",
      quickAnswer: "The best paragraphs for wife come from the heart. Express your love and gratitude for your marriage. LoveVerse offers 500+ paragraphs.",
      keyTakeaways: ["Long messages deepen marital bonds", "Express gratitude for her love", "Share memories and reasons you cherish her", "Thoughtful paragraphs become treasured keepsakes", "LoveVerse offers paragraphs for every marriage moment"],
      voiceSearchAnswer: "LoveVerse has over 500 paragraphs for wife. Find long love letters, emotional messages, and heartfelt paragraphs for your better half.",
      featuredSnippet: "Paragraphs for wife are long, heartfelt messages that express deep love and appreciation for your spouse. They create emotional intimacy and celebrate your marriage.",
    },
    geoEntities: ["marriage", "love", "wife", "emotion", "paragraphs", "relationship", "devotion", "gratitude", "romance", "partnership", "intimacy"],
  },
  {
    slug: "good-luck-messages", name: "Good Luck", title: "Good Luck Messages",
    desc: "Discover 500+ good luck messages, encouragement texts and supportive wishes for your partner's success.",
    tag: "Encouragement", ogSlug: "good-luck-messages",
    keywords: ["good luck messages", "encouragement texts", "supportive messages", "good luck wishes for boyfriend", "good luck wishes for girlfriend", "good luck wishes for husband", "good luck wishes for wife", "success messages for partner", "you can do it texts", "best of luck messages", "exam wishes for partner", "interview wishes for partner", "LoveVerse good luck messages", "good luck quotes", "encouragement quotes", "support quotes", "good luck SMS", "good luck captions", "good luck paragraphs", "good luck prayers", "good luck blessings", "good luck for exam texts", "good luck for interview texts", "good luck for presentation texts", "good luck for competition texts", "good luck for new job texts", "good luck for new beginning texts"],
    seoSections: [
      { heading: "Encouraging Good Luck Messages for Your Partner", text: "Support your partner with encouraging good luck messages that boost their confidence. These texts show you believe in them and are cheering for their success." },
      { heading: "Supportive Texts for Every Challenge", text: "Whether it is an exam, interview, or new beginning, your support makes a difference. These texts give your partner the confidence to face any challenge." },
      { heading: "You Can Do It Messages of Belief", text: "Sometimes all we need is someone who believes in us. These messages express your unwavering faith in your partner's abilities and potential." },
      { heading: "Why Supportive Messages Strengthen Love", text: "Supporting each other through challenges strengthens your bond. Your belief in your partner shows deep love and commitment to their growth." },
      { heading: "LoveVerse Good Luck Message Collection Guide", text: "Our good luck collection features encouraging messages for every challenge. Find the perfect words to support your partner's success." },
    ],
    faqItems: [
      { question: "What do I write in a good luck message?", answer: "Express your belief in them, encourage their efforts, and let them know you are cheering for them." },
      { question: "How do I encourage my partner before a big event?", answer: "Remind them of their strengths, express your confidence, and offer your support no matter the outcome." },
      { question: "What are supportive texts for exams?", answer: "Exam support texts encourage focus, remind them of their preparation, and express confidence in their success." },
      { question: "Can good luck messages reduce anxiety?", answer: "Absolutely. Knowing someone believes in you can reduce stress and boost confidence before challenges." },
      { question: "What if my partner is nervous?", answer: "Send calming, encouraging messages that remind them of their preparation and your belief in them." },
      { question: "What are best of luck messages?", answer: "Best of luck messages express hope for success and confidence in your partner's abilities." },
      { question: "How do I support my partner's career goals?", answer: "Celebrate their ambitions, encourage their efforts, and remind them you believe in their potential." },
      { question: "What are encouraging quotes for success?", answer: "Encouraging quotes inspire confidence and remind your partner of their strength and ability to succeed." },
    ],
    internalLinks: [
      { name: "Congratulations Messages", href: "/messages/congratulations-messages/1" },
      { name: "Appreciation Messages", href: "/messages/appreciation-messages/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Encouragement Quotes", href: "/quotes/encouragement-quotes/1" },
      { name: "Success Quotes", href: "/quotes/success-quotes/1" },
      { name: "Motivational Quotes", href: "/quotes/motivational-quotes/1" },
    ],
    peopleAlsoSearch: [
      { name: "Congratulations Messages", href: "/messages/congratulations-messages/1" },
      { name: "Encouragement Quotes", href: "/quotes/encouragement-quotes/1" },
      { name: "Success Quotes", href: "/quotes/success-quotes/1" },
      { name: "Motivational Quotes", href: "/quotes/motivational-quotes/1" },
      { name: "Appreciation Messages", href: "/messages/appreciation-messages/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Career Advice", href: "/career-advice" },
      { name: "Self Improvement", href: "/self-improvement" },
    ],
    aeo: {
      aiSummary: "LoveVerse's Good Luck Messages collection features over 500 encouragement texts, supportive wishes, and confidence-boosting messages for your partner's success.",
      quickAnswer: "The best good luck messages express belief in your partner and confidence in their abilities. LoveVerse offers 500+ good luck messages.",
      keyTakeaways: ["Supportive messages boost confidence before challenges", "Your belief in your partner reduces their anxiety", "Celebrate their efforts regardless of outcome", "Support strengthens your emotional bond", "LoveVerse offers good luck messages for every situation"],
      voiceSearchAnswer: "LoveVerse has over 500 good luck messages for your partner. Find encouragement texts, supportive wishes, and confidence-boosting messages for every challenge.",
      featuredSnippet: "Good luck messages are encouraging texts that express belief in your partner's abilities and support for their endeavors. The best ones boost confidence and show unwavering support.",
    },
    geoEntities: ["success", "encouragement", "support", "confidence", "love", "belief", "motivation", "growth", "achievement", "partnership", "positivity"],
  },
  {
    slug: "get-well-soon-love-messages", name: "Get Well Soon", title: "Get Well Soon Love Messages",
    desc: "Discover 500+ get well soon love messages, caring recovery texts and comforting wishes for your sick partner.",
    tag: "Care & Love", ogSlug: "get-well-soon-love-messages",
    keywords: ["get well soon love messages", "get well texts for partner", "recovery wishes for boyfriend", "recovery wishes for girlfriend", "recovery wishes for husband", "recovery wishes for wife", "caring texts for sick partner", "comforting messages for partner", "healing wishes for loved one", "get well soon quotes", "LoveVerse get well soon", "get well soon paragraphs", "get well soon prayers", "get well soon blessings", "get well soon SMS"],
    seoSections: [
      { heading: "Caring Get Well Soon Messages for Your Partner", text: "When your partner is unwell, these get well soon messages express your love and care. They offer comfort, warmth, and the reassurance that you are there for them." },
      { heading: "Recovery Texts That Show You Care", text: "Send recovery texts that show your partner you are thinking of them during their illness. These messages combine love with healing wishes." },
      { heading: "Comforting Messages for When They Are Sick", text: "Comfort your partner with messages that ease their worries and lift their spirits. Your words can be the best medicine for their heart." },
      { heading: "Why Caring Messages Matter During Illness", text: "Caring messages during illness show your partner they are not alone. Your love and support can speed their recovery and strengthen your bond." },
      { heading: "LoveVerse Get Well Soon Collection Guide", text: "Our get well soon collection features caring messages for every situation. Find the perfect words to comfort and encourage your partner's recovery." },
    ],
    faqItems: [
      { question: "What do I write in a get well soon message?", answer: "Express your care, wish them a speedy recovery, and offer your support. Let them know you are thinking of them." },
      { question: "How do I comfort my partner when they are sick?", answer: "Send warm, caring messages that make them feel loved and supported. Offer specific help if you can." },
      { question: "What are recovery wishes for partner?", answer: "Recovery wishes express hope for healing and remind your partner you are there for them." },
      { question: "Can messages help someone heal?", answer: "Emotional support through caring messages can boost morale and positively impact recovery." },
      { question: "What if my partner is seriously ill?", answer: "Send messages of strength, love, and hope. Offer your presence and support in any way you can." },
      { question: "What are comforting texts?", answer: "Comforting texts express love, care, and support during difficult times like illness." },
      { question: "How often should I text when they are sick?", answer: "Check in regularly but respect their need for rest. Quality and genuine care matter most." },
      { question: "What are healing messages?", answer: "Healing messages combine love, support, and positive wishes for a speedy recovery." },
    ],
    internalLinks: [
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Caring Messages", href: "/messages/caring-messages/1" },
      { name: "Appreciation Messages", href: "/messages/appreciation-messages/1" },
      { name: "Healing Quotes", href: "/quotes/healing-quotes/1" },
      { name: "Get Well Quotes", href: "/quotes/get-well-quotes/1" },
      { name: "Comfort Quotes", href: "/quotes/comfort-quotes/1" },
    ],
    peopleAlsoSearch: [
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Healing Quotes", href: "/quotes/healing-quotes/1" },
      { name: "Get Well Quotes", href: "/quotes/get-well-quotes/1" },
      { name: "Comfort Quotes", href: "/quotes/comfort-quotes/1" },
      { name: "Caring Messages", href: "/messages/caring-messages/1" },
      { name: "Appreciation Messages", href: "/messages/appreciation-messages/1" },
      { name: "Self Care Tips", href: "/self-care-tips" },
      { name: "Health Tips", href: "/health-tips" },
    ],
    aeo: {
      aiSummary: "LoveVerse's Get Well Soon Love Messages collection features over 500 caring recovery texts, comforting wishes, and healing messages for your sick partner.",
      quickAnswer: "The best get well soon messages express genuine care and offer support. Let your partner know you are there for them. LoveVerse offers 500+ get well soon messages.",
      keyTakeaways: ["Caring messages during illness show you are there", "Emotional support can boost recovery", "Check in regularly but respect their rest", "Offer specific help if possible", "LoveVerse offers get well soon messages for every situation"],
      voiceSearchAnswer: "LoveVerse has over 500 get well soon love messages for your partner. Find caring recovery texts, comforting wishes, and healing messages for their recovery.",
      featuredSnippet: "Get well soon love messages are caring texts sent to partners during illness to offer comfort, support, and healing wishes. They show love and reassurance during difficult times.",
    },
    geoEntities: ["healing", "care", "love", "recovery", "health", "support", "comfort", "wellness", "strength", "hope", "kindness"],
  },
];

function generatePageContent(cat) {
  const importName = cat.slug.replace(/-/g, "_");
  const dataImport = `../${cat.slug}Messages`;
  const dataVar = `${importName}`;
  const seoSectionsStr = JSON.stringify(cat.seoSections);
  const faqItemsStr = JSON.stringify(cat.faqItems);
  const internalLinksStr = JSON.stringify(cat.internalLinks);
  const peopleAlsoSearchStr = JSON.stringify(cat.peopleAlsoSearch);
  const aeoStr = JSON.stringify(cat.aeo);
  const geoEntitiesStr = JSON.stringify(cat.geoEntities.map(e => ({ entity: e, context: `${cat.name} messages related to ${e}` })));
  const keywordsStr = JSON.stringify(cat.keywords);
  return `// src/app/messages/${cat.slug}/[page]/page.tsx
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { MessageCollectionPage } from "@/components/messages/MessageCollectionPage";
import { ${dataVar} } from "${dataImport}";
const PAGE_SIZE = 50;
const pageTitles: Record<number, string> = {"1":"${cat.title} | LoveVerse"};
const pageDescriptions: Record<number, string> = {"1":"${cat.desc}"};
export async function generateStaticParams() {
  const totalPages = Math.ceil(${dataVar}.length / PAGE_SIZE);
  return Array.from({ length: totalPages }, (_, i) => ({ page: String(i + 1) }));
}
export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const pageUrl = "https://www.myloveverse.com/messages/${cat.slug}/" + page;
  const title = pageTitles[currentPage] ?? "${cat.name} Messages Page " + currentPage + " | LoveVerse";
  const desc = pageDescriptions[currentPage] ?? "Browse more ${cat.name.toLowerCase()} messages. Page " + currentPage + " of LoveVerse collection.";
  return {
    title, description: desc, keywords: ${keywordsStr},
    alternates: { canonical: pageUrl },
    robots: { index: currentPage === 1, follow: true, googleBot: { index: currentPage === 1, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: { title, description: desc, url: pageUrl, siteName: "LoveVerse", images: [{ url: "https://www.myloveverse.com/images/${cat.ogSlug}-og.jpg", width: 1200, height: 630, alt: "${cat.title}" }], locale: "en_US", type: "article" },
    twitter: { card: "summary_large_image", title, description: desc, images: ["https://www.myloveverse.com/images/${cat.ogSlug}-og.jpg"] },
    metadataBase: new URL("https://www.myloveverse.com"), applicationName: "LoveVerse", category: "${cat.name.toLowerCase()}",
    referrer: "origin-when-cross-origin", formatDetection: { telephone: false, date: true, address: false, email: false },
    publisher: "LoveVerse Editorial Team", creator: "LoveVerse", authors: [{ name: "LoveVerse Editorial Team", url: "https://www.myloveverse.com/about" }],
  };
}
export default async function MessagesCategoryPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const currentPage = Number(page);
  if (isNaN(currentPage) || currentPage < 1) notFound();
  const start = (currentPage - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  const messages = ${dataVar}.slice(start, end);
  const totalPages = Math.ceil(${dataVar}.length / PAGE_SIZE);
  if (messages.length === 0) notFound();
  const seoSections = ${seoSectionsStr};
  const faqItems = ${faqItemsStr};
  const internalLinks = ${internalLinksStr};
  const peopleAlsoSearch = ${peopleAlsoSearchStr};
  const aeoContent = ${aeoStr};
  const geoEntities = ${geoEntitiesStr};
  const keywordCluster = ${keywordsStr};
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: "${cat.title}", description: "${cat.desc}", url: "https://www.myloveverse.com/messages/${cat.slug}/" + page, inLanguage: "en-US", isPartOf: { "@type": "WebSite", name: "LoveVerse", url: "https://www.myloveverse.com" } }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: "LoveVerse", url: "https://www.myloveverse.com", logo: "https://www.myloveverse.com/logo.png", description: "Premium relationship messages, love quotes and romantic content for couples.", sameAs: [] }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", name: "${cat.title}", speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "h2", ".speakable"] }, url: "https://www.myloveverse.com/messages/${cat.slug}/" + page }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "CollectionPage", name: "${cat.title}", description: "${cat.desc}", url: "https://www.myloveverse.com/messages/${cat.slug}/" + page, publisher: { "@type": "Organization", name: "LoveVerse", url: "https://www.myloveverse.com" }, about: { "@type": "Thing", name: "${cat.title}", description: "${cat.desc}" } }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [ { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" }, { "@type": "ListItem", position: 2, name: "Messages", item: "https://www.myloveverse.com/messages" }, { "@type": "ListItem", position: 3, name: "${cat.title}", item: "https://www.myloveverse.com/messages/${cat.slug}/" + page } ] }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: ${faqItemsStr}.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ItemList", url: "https://www.myloveverse.com/messages/${cat.slug}/" + page, itemListElement: messages.map((msg, index) => ({ "@type": "ListItem", position: index + 1, name: msg })) }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "DefinedTermSet", name: "${cat.name} Keywords", description: "Semantic keyword cluster for ${cat.name.toLowerCase()} messages", hasDefinedTerm: ${keywordsStr}.map((kw) => ({ "@type": "DefinedTerm", name: kw, inDefinedTermSet: "${cat.name} Keywords" })) }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "ImageObject", url: "https://www.myloveverse.com/images/${cat.ogSlug}-og.jpg", width: 1200, height: 630, caption: "${cat.title} - LoveVerse", description: "${cat.desc}" }) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", url: "https://www.myloveverse.com", potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: "https://www.myloveverse.com/search?q={search_term_string}" }, "query-input": "required name=search_term_string" } }) }} />
      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <MessageCollectionPage title="${cat.title}" description="${cat.desc}" tag="${cat.tag}" messages={messages} currentPage={currentPage} totalPages={totalPages} routeBase="/messages/${cat.slug}" isFirstPage={currentPage === 1} seoSections={seoSections} faqItems={faqItems} internalLinks={internalLinks} peopleAlsoSearch={peopleAlsoSearch} aeoContent={aeoContent} geoEntities={geoEntities} keywordCluster={keywordCluster} categoryName="${cat.name}" />
      </div>
    </>
  );
}
`;
}

let updatedCount = 0;
for (const cat of categories) {
  const pageDir = path.join(MESSAGES_DIR, cat.slug, "[page]");
  const pageFile = path.join(pageDir, "page.tsx");
  if (fs.existsSync(pageDir)) {
    const content = generatePageContent(cat);
    fs.writeFileSync(pageFile, content, "utf8");
    console.log(`✓ Updated: ${cat.slug}/[page]/page.tsx`);
    updatedCount++;
  } else {
    console.log(`✗ Skipped (not found): ${cat.slug}/[page]/page.tsx`);
  }
}
console.log(`\n✅ Updated ${updatedCount} category page files (batch 5)`);