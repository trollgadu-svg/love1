const fs = require("fs");
const path = require("path");
const MESSAGES_DIR = path.join(__dirname, "..", "src", "app", "messages");

const categories = [
  {
    slug: "marriage-wishes", name: "Marriage", title: "Marriage Wishes",
    desc: "Discover 500+ marriage wishes, couple blessings and romantic messages for newlyweds and married couples.",
    tag: "Marriage", ogSlug: "marriage-wishes",
    keywords: ["marriage wishes", "marriage blessings", "married couple messages", "newlywed wishes", "marriage congratulations", "marriage quotes", "marriage captions", "marriage SMS", "marriage status", "marriage Instagram captions", "marriage Facebook status", "marriage WhatsApp status", "marriage wishes for couple", "marriage messages for daughter", "marriage messages for son", "marriage messages for friend", "newlywed messages", "married life wishes", "marriage love messages", "marriage poems", "marriage prayers", "marriage celebration texts", "marriage card messages", "marriage advice messages", "happy marriage wishes", "strong marriage messages", "marriage commitment texts", "marriage forever texts", "marriage joy texts", "marriage happiness texts", "marriage growth texts", "marriage partnership texts", "marriage understanding texts", "marriage love notes", "LoveVerse marriage wishes"],
    seoSections: [
      { heading: "Beautiful Marriage Wishes for Happy Couples", text: "Celebrate the sacred bond of marriage with beautiful wishes that honor the commitment and love between partners. These messages express blessings for a lifetime of happiness together." },
      { heading: "Marriage Blessings and Congratulations Texts", text: "Send warm congratulations and blessings to married couples with messages that celebrate their union. These texts honor the beautiful journey of marriage." },
      { heading: "Newlywed Messages for the Happy Couple", text: "Welcome newlyweds to married life with heartfelt messages that celebrate their new beginning. These texts offer love, support, and excitement for their future together." },
      { heading: "Why Marriage Wishes Matter", text: "Marriage wishes celebrate one of life's most important commitments. They offer support, blessings, and recognition of the beautiful journey the couple is beginning." },
      { heading: "LoveVerse Marriage Wishes Collection Guide", text: "Our marriage wishes collection features messages for every married couple moment. Find the perfect words to honor and celebrate the bond of marriage." },
    ],
    faqItems: [
      { question: "What do you write in a marriage wish?", answer: "Express your happiness for the couple, offer blessings for their future, and share your joy at their commitment to each other." },
      { question: "How do I congratulate a married couple?", answer: "Share your excitement, compliment their love, and offer warm wishes for a lifetime of happiness and togetherness." },
      { question: "What are good marriage captions?", answer: "Marriage captions celebrate the union, share joy, and express love and blessings for the married couple." },
      { question: "How do I write a marriage message for my child?", answer: "Express your pride and joy, welcome their spouse to the family, and offer heartfelt blessings for their married life." },
      { question: "What should I avoid in marriage wishes?", answer: "Avoid negative comments about marriage or unsolicited advice. Focus on celebrating the couple and their commitment." },
      { question: "Can marriage wishes be short?", answer: "Short marriage wishes can be just as meaningful. A brief heartfelt congratulations and blessing is always appreciated." },
      { question: "What are religious marriage blessings?", answer: "Religious marriage blessings invoke divine guidance for the couple's marriage, asking for love, peace, and happiness." },
      { question: "How do I wish a happy married life?", answer: "Express your joy for their union, offer blessings for their journey, and share your excitement for their future together." },
    ],
    internalLinks: [
      { name: "Wedding Wishes", href: "/messages/wedding-wishes/1" },
      { name: "Engagement Messages", href: "/messages/engagement-messages/1" },
      { name: "Wedding Anniversary Messages", href: "/messages/wedding-anniversary-messages/1" },
      { name: "Marriage Quotes", href: "/quotes/marriage-quotes/1" },
      { name: "Wedding Quotes", href: "/quotes/wedding-quotes/1" },
      { name: "Proposal Messages", href: "/messages/proposal-messages/1" },
    ],
    peopleAlsoSearch: [
      { name: "Wedding Wishes", href: "/messages/wedding-wishes/1" },
      { name: "Marriage Quotes", href: "/quotes/marriage-quotes/1" },
      { name: "Wedding Anniversary Messages", href: "/messages/wedding-anniversary-messages/1" },
      { name: "Engagement Messages", href: "/messages/engagement-messages/1" },
      { name: "Marriage Advice", href: "/love-tools/marriage-advice" },
      { name: "Wedding Gifts", href: "/gifts/wedding-gifts" },
      { name: "Anniversary Gifts", href: "/gifts/anniversary-gifts" },
      { name: "Couples Therapy", href: "/love-tools/couples-therapy" },
    ],
    aeo: {
      aiSummary: "LoveVerse's Marriage Wishes collection features over 500 blessings, congratulations texts, and heartfelt messages for married couples and newlyweds.",
      quickAnswer: "The best marriage wishes express genuine happiness and offer blessings for the couple's journey. LoveVerse offers 500+ marriage wishes.",
      keyTakeaways: ["Marriage wishes celebrate the sacred bond of marriage", "Offer genuine blessings for the couple's future", "Celebrate their commitment and love", "Short sincere wishes are always appreciated", "LoveVerse offers marriage wishes for every relationship"],
      voiceSearchAnswer: "LoveVerse has over 500 marriage wishes for happy couples. Find congratulations texts, heartfelt blessings, and celebration messages for newlyweds and married couples.",
      featuredSnippet: "Marriage wishes are heartfelt messages of blessing and celebration shared with married couples. They honor the commitment of marriage and offer hopes for a lifetime of love and happiness.",
    },
    geoEntities: ["marriage", "wedding", "blessings", "love", "couple", "commitment", "joy", "union", "future", "happiness", "togetherness"],
  },
  {
    slug: "wedding-anniversary-messages", name: "Wedding Anniversary", title: "Wedding Anniversary Messages",
    desc: "Discover 500+ wedding anniversary messages, marriage celebration texts and heartfelt wishes for married couples.",
    tag: "Wedding Love", ogSlug: "wedding-anniversary-messages",
    keywords: ["wedding anniversary messages", "marriage anniversary wishes", "anniversary texts for couples", "wedding anniversary quotes", "marriage celebration texts", "anniversary wishes for husband", "anniversary wishes for wife", "wedding anniversary captions", "marriage anniversary SMS", "LoveVerse wedding anniversary"],
    seoSections: [
      { heading: "Romantic Wedding Anniversary Messages for Couples", text: "Celebrate another year of marriage with romantic anniversary messages that honor your journey together. These texts express gratitude for the years shared and excitement for the future." },
      { heading: "Marriage Anniversary Wishes That Touch the Heart", text: "Find the perfect marriage anniversary wishes that capture the beauty of your journey together. Each message celebrates the love that grows stronger with every passing year." },
      { heading: "Wedding Anniversary Texts for Husband and Wife", text: "Send heartfelt anniversary texts to your husband or wife that celebrate your marriage. These messages honor the commitment, love, and partnership you share." },
      { heading: "Why Wedding Anniversary Messages Matter", text: "Wedding anniversary messages reaffirm your commitment and celebrate the journey you have shared. They strengthen the foundation of your marriage and create lasting memories." },
      { heading: "LoveVerse Wedding Anniversary Collection Guide", text: "Our wedding anniversary collection features messages for every marriage milestone. Find the perfect words to celebrate your love and commitment." },
    ],
    faqItems: [
      { question: "What do you write in a wedding anniversary message?", answer: "Express your love and gratitude for the years shared. Mention special memories and look forward to many more years together." },
      { question: "How do I wish my spouse a happy anniversary?", answer: "Celebrate your love, acknowledge the journey, and express your excitement for your future together." },
      { question: "What are romantic anniversary wishes for couples?", answer: "Romantic anniversary wishes express deep love and gratitude. They celebrate the journey and look forward to many more years of marriage." },
      { question: "How long should an anniversary message be?", answer: "Messages can be short or long. The most important thing is that they come from the heart." },
      { question: "What makes an anniversary message special?", answer: "Personal touches like specific memories, inside jokes, or qualities you admire make messages special." },
      { question: "How do I celebrate a milestone wedding anniversary?", answer: "Milestone anniversaries deserve special messages reflecting on years shared and the growth you have experienced." },
      { question: "What should I avoid in anniversary messages?", answer: "Avoid generic phrases and negative memories. Focus on love, gratitude, and celebration." },
      { question: "Can I use anniversary messages in a card?", answer: "Absolutely. Anniversary messages are perfect for cards and become cherished keepsakes." },
    ],
    internalLinks: [
      { name: "Anniversary Messages", href: "/messages/anniversary-messages/1" },
      { name: "Wedding Wishes", href: "/messages/wedding-wishes/1" },
      { name: "Marriage Wishes", href: "/messages/marriage-wishes/1" },
      { name: "Anniversary Quotes", href: "/quotes/anniversary-quotes/1" },
      { name: "Marriage Quotes", href: "/quotes/marriage-quotes/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
    ],
    peopleAlsoSearch: [
      { name: "Anniversary Messages", href: "/messages/anniversary-messages/1" },
      { name: "Anniversary Quotes", href: "/quotes/anniversary-quotes/1" },
      { name: "Wedding Wishes", href: "/messages/wedding-wishes/1" },
      { name: "Marriage Quotes", href: "/quotes/marriage-quotes/1" },
      { name: "Anniversary Gifts", href: "/gifts/anniversary-gifts" },
      { name: "Date Night Ideas", href: "/date-ideas/date-night-ideas" },
      { name: "Romantic Getaways", href: "/travel/romantic-getaways" },
      { name: "Marriage Advice", href: "/love-tools/marriage-advice" },
    ],
    aeo: {
      aiSummary: "LoveVerse's Wedding Anniversary Messages collection features over 500 marriage celebration texts, anniversary wishes, and heartfelt messages for married couples.",
      quickAnswer: "The best wedding anniversary messages express love and gratitude for the years shared. Celebrate your journey together. LoveVerse offers 500+ wedding anniversary messages.",
      keyTakeaways: ["Wedding anniversary messages celebrate your marriage journey", "Personal touches like memories make messages special", "Express gratitude for years shared and excitement for the future", "Milestone anniversaries deserve unique messages", "LoveVerse offers wedding anniversary messages for every milestone"],
      voiceSearchAnswer: "LoveVerse has over 500 wedding anniversary messages for married couples. Find marriage celebration texts, anniversary wishes, and heartfelt messages for husbands and wives.",
      featuredSnippet: "Wedding anniversary messages are heartfelt expressions celebrating the journey of marriage. They honor the commitment, love, and growth shared between married partners.",
    },
    geoEntities: ["marriage", "anniversary", "celebration", "love", "commitment", "couple", "wedding", "memories", "milestones", "togetherness", "joy"],
  },
  {
    slug: "birthday-messages-for-boyfriend", name: "Birthday Boyfriend", title: "Birthday Messages for Boyfriend",
    desc: "Discover 500+ birthday messages for boyfriend, romantic birthday wishes and sweet texts for his special day.",
    tag: "Boyfriend Love", ogSlug: "birthday-messages-for-boyfriend",
    keywords: ["birthday messages for boyfriend", "birthday wishes for boyfriend", "boyfriend birthday texts", "happy birthday boyfriend", "birthday love messages for him", "birthday SMS for boyfriend", "birthday captions for boyfriend", "birthday quotes for boyfriend", "boyfriend birthday paragraphs", "LoveVerse birthday boyfriend"],
    seoSections: [
      { heading: "Sweet Birthday Messages for Your Boyfriend", text: "Make your boyfriend's birthday unforgettable with sweet messages that show how much he means to you. These texts celebrate him and your love on his special day." },
      { heading: "Romantic Birthday Wishes for Him", text: "Send romantic birthday wishes that make your boyfriend feel loved and appreciated. These messages combine birthday joy with heartfelt expressions of your love." },
      { heading: "Boyfriend Birthday Texts That Melt His Heart", text: "From sweet to passionate, find the perfect birthday texts that will make your boyfriend feel special. Each message is designed to show him how much you care." },
      { heading: "Why Birthday Messages Matter in Relationships", text: "Birthday messages show your partner you care enough to make their day special. They create lasting memories and strengthen your emotional connection." },
      { heading: "LoveVerse Birthday Boyfriend Collection Guide", text: "Our boyfriend birthday collection features messages for every type of relationship. Find the perfect words to celebrate your boyfriend's special day." },
    ],
    faqItems: [
      { question: "What do I write in a birthday message for my boyfriend?", answer: "Express your love, wish him happiness, and let him know how special he is to you. Personal touches make it more meaningful." },
      { question: "How do I make my boyfriend feel special on his birthday?", answer: "Combine a heartfelt message with a thoughtful gift or surprise. Make the day about celebrating him." },
      { question: "What are romantic birthday texts for him?", answer: "Romantic birthday texts express love and appreciation while celebrating his special day." },
      { question: "Can birthday messages strengthen your relationship?", answer: "Absolutely. Thoughtful birthday messages show you care and create beautiful memories." },
      { question: "What if I am not good with words?", answer: "Keep it simple and sincere. Your genuine feelings matter more than elaborate words." },
      { question: "Should I post a birthday message on social media?", answer: "If you are comfortable, a social media post can be a sweet public tribute to your boyfriend." },
      { question: "What are cute birthday texts for boyfriend?", answer: "Cute birthday texts are playful and affectionate, mixing birthday wishes with sweet sentiments." },
      { question: "How do I surprise my boyfriend on his birthday?", answer: "Combine a heartfelt message with a surprise party, gift, or special date to make his day unforgettable." },
    ],
    internalLinks: [
      { name: "Birthday Messages for Girlfriend", href: "/messages/birthday-messages-for-girlfriend/1" },
      { name: "Birthday Messages for Husband", href: "/messages/birthday-messages-for-husband/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Birthday Quotes", href: "/quotes/birthday-quotes/1" },
      { name: "I Love You Messages", href: "/messages/i-love-you-messages/1" },
    ],
    peopleAlsoSearch: [
      { name: "Birthday Messages for Girlfriend", href: "/messages/birthday-messages-for-girlfriend/1" },
      { name: "Birthday Messages for Husband", href: "/messages/birthday-messages-for-husband/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Birthday Quotes", href: "/quotes/birthday-quotes/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Gifts for Boyfriend", href: "/gifts/gifts-for-boyfriend" },
      { name: "Date Ideas", href: "/date-ideas" },
      { name: "Paragraphs for Boyfriend", href: "/messages/paragraphs-for-boyfriend/1" },
    ],
    aeo: {
      aiSummary: "LoveVerse's Birthday Messages for Boyfriend collection features over 500 romantic birthday wishes, sweet texts, and heartfelt messages for his special day.",
      quickAnswer: "The best birthday messages for boyfriend express love, appreciation, and birthday joy. Make him feel special and celebrated. LoveVerse offers 500+ birthday messages.",
      keyTakeaways: ["Birthday messages create lasting memories", "Personal touches make messages more meaningful", "Combine words with thoughtful gestures", "Celebrate him and your love together", "LoveVerse offers birthday messages for every relationship style"],
      voiceSearchAnswer: "LoveVerse has over 500 birthday messages for boyfriend. Find romantic birthday wishes, sweet texts, and heartfelt messages to make his special day unforgettable.",
      featuredSnippet: "Birthday messages for boyfriend are loving texts that celebrate his special day while expressing your love and appreciation. The best ones combine birthday joy with genuine affection.",
    },
    geoEntities: ["birthday", "celebration", "love", "boyfriend", "relationship", "joy", "happiness", "romance", "affection", "appreciation", "special"],
  },
  {
    slug: "birthday-messages-for-girlfriend", name: "Birthday Girlfriend", title: "Birthday Messages for Girlfriend",
    desc: "Discover 500+ birthday messages for girlfriend, romantic birthday wishes and sweet texts for her special day.",
    tag: "Girlfriend Love", ogSlug: "birthday-messages-for-girlfriend",
    keywords: ["birthday messages for girlfriend", "birthday wishes for girlfriend", "girlfriend birthday texts", "happy birthday girlfriend", "birthday love messages for her", "birthday SMS for girlfriend", "birthday captions for girlfriend", "birthday quotes for girlfriend", "girlfriend birthday paragraphs", "LoveVerse birthday girlfriend"],
    seoSections: [
      { heading: "Romantic Birthday Messages for Your Girlfriend", text: "Make your girlfriend's birthday magical with romantic messages that celebrate her and your love. These texts show her how deeply you care." },
      { heading: "Sweet Birthday Wishes for Her", text: "Send sweet birthday wishes that make your girlfriend feel adored and cherished. Each message is designed to bring a smile to her face." },
      { heading: "Girlfriend Birthday Texts from the Heart", text: "Express your love on her special day with heartfelt birthday texts. These messages combine celebration with genuine emotion." },
      { heading: "Why Birthday Messages Strengthen Your Bond", text: "Thoughtful birthday messages show your girlfriend she is valued and loved. They create beautiful memories and deepen your emotional connection." },
      { heading: "LoveVerse Birthday Girlfriend Collection Guide", text: "Our girlfriend birthday collection features messages for every relationship stage. Find the perfect words to celebrate her special day." },
    ],
    faqItems: [
      { question: "What do I write in a birthday message for my girlfriend?", answer: "Express your love, compliment her, wish her happiness, and let her know how special she is to you." },
      { question: "How do I make my girlfriend feel special on her birthday?", answer: "Combine a heartfelt message with thoughtful gestures. Make the entire day about celebrating her." },
      { question: "What are romantic birthday texts for her?", answer: "Romantic birthday texts express love and admiration while celebrating her special day." },
      { question: "Can birthday messages improve your relationship?", answer: "Absolutely. Thoughtful messages show you care and create cherished memories." },
      { question: "What if I am not good with romantic words?", answer: "Keep it simple and sincere. Your genuine feelings are what matter most." },
      { question: "Should I post a birthday tribute on social media?", answer: "If she appreciates public displays of affection, a sweet social media post can be wonderful." },
      { question: "What are cute birthday texts for girlfriend?", answer: "Cute birthday texts are playful and sweet, mixing birthday wishes with affectionate words." },
      { question: "How do I surprise my girlfriend on her birthday?", answer: "Combine a heartfelt message with a surprise party, gift, or romantic date." },
    ],
    internalLinks: [
      { name: "Birthday Messages for Boyfriend", href: "/messages/birthday-messages-for-boyfriend/1" },
      { name: "Birthday Messages for Wife", href: "/messages/birthday-messages-for-wife/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Birthday Quotes", href: "/quotes/birthday-quotes/1" },
      { name: "Paragraphs for Girlfriend", href: "/messages/paragraphs-for-girlfriend/1" },
    ],
    peopleAlsoSearch: [
      { name: "Birthday Messages for Boyfriend", href: "/messages/birthday-messages-for-boyfriend/1" },
      { name: "Birthday Messages for Wife", href: "/messages/birthday-messages-for-wife/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Birthday Quotes", href: "/quotes/birthday-quotes/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Gifts for Girlfriend", href: "/gifts/gifts-for-girlfriend" },
      { name: "Date Ideas", href: "/date-ideas" },
      { name: "Romantic Texts", href: "/messages/romantic-messages/1" },
    ],
    aeo: {
      aiSummary: "LoveVerse's Birthday Messages for Girlfriend collection features over 500 romantic birthday wishes, sweet texts, and heartfelt messages for her special day.",
      quickAnswer: "The best birthday messages for girlfriend express love, appreciation, and birthday joy. Make her feel adored. LoveVerse offers 500+ birthday messages.",
      keyTakeaways: ["Birthday messages create cherished memories", "Personal touches make messages more meaningful", "Combine words with thoughtful gestures", "Celebrate her and your love together", "LoveVerse offers birthday messages for every relationship style"],
      voiceSearchAnswer: "LoveVerse has over 500 birthday messages for girlfriend. Find romantic birthday wishes, sweet texts, and heartfelt messages to make her special day unforgettable.",
      featuredSnippet: "Birthday messages for girlfriend are loving texts that celebrate her special day while expressing your love and devotion. The most meaningful ones combine birthday joy with genuine affection.",
    },
    geoEntities: ["birthday", "celebration", "love", "girlfriend", "romance", "joy", "happiness", "affection", "appreciation", "special", "relationship"],
  },
  {
    slug: "birthday-messages-for-husband", name: "Birthday Husband", title: "Birthday Messages for Husband",
    desc: "Discover 500+ birthday messages for husband, loving birthday wishes and heartfelt texts for your life partner.",
    tag: "Husband Love", ogSlug: "birthday-messages-for-husband",
    keywords: ["birthday messages for husband", "birthday wishes for husband", "husband birthday texts", "happy birthday husband", "birthday love messages for husband", "birthday SMS for husband", "birthday captions for husband", "birthday quotes for husband", "husband birthday paragraphs", "LoveVerse birthday husband"],
    seoSections: [
      { heading: "Loving Birthday Messages for Your Husband", text: "Celebrate your husband's birthday with loving messages that honor the amazing man he is. These texts express your gratitude, love, and appreciation for your life partner." },
      { heading: "Heartfelt Birthday Wishes for Your Partner", text: "Send heartfelt birthday wishes that make your husband feel loved and valued. Each message celebrates his role in your life and your marriage." },
      { heading: "Husband Birthday Texts from the Heart", text: "Express your deepest feelings on his birthday with texts that celebrate your journey together. These messages combine birthday joy with marriage love." },
      { heading: "Why Birthday Messages Strengthen Marriage", text: "Thoughtful birthday messages strengthen the marital bond by showing appreciation and love. They create beautiful memories that last a lifetime." },
      { heading: "LoveVerse Birthday Husband Collection Guide", text: "Our husband birthday collection features messages for every marriage stage. Find the perfect words to celebrate your husband's special day." },
    ],
    faqItems: [
      { question: "What do I write in a birthday message for my husband?", answer: "Express your love and appreciation, acknowledge his role in your life, and wish him the happiest birthday." },
      { question: "How do I make my husband feel special on his birthday?", answer: "Combine a heartfelt message with thoughtful gestures that show you know and love him." },
      { question: "What are romantic birthday texts for husband?", answer: "Romantic birthday texts express love and admiration while celebrating his special day and your marriage." },
      { question: "Can birthday messages strengthen marriage?", answer: "Absolutely. Thoughtful messages reinforce your bond and show your husband he is valued." },
      { question: "What if my husband does not like attention?", answer: "Keep the celebration intimate and personal. A sincere private message can mean more than a big celebration." },
      { question: "Should I post a birthday message for my husband?", answer: "If he appreciates it, a social media tribute can be a sweet public declaration of your love." },
      { question: "What are sweet birthday texts for husband?", answer: "Sweet birthday texts mix birthday wishes with loving sentiments that honor your marriage." },
      { question: "How do I surprise my husband on his birthday?", answer: "Combine a heartfelt message with his favorite meal, a thoughtful gift, or a surprise outing." },
    ],
    internalLinks: [
      { name: "Birthday Messages for Wife", href: "/messages/birthday-messages-for-wife/1" },
      { name: "Birthday Messages for Boyfriend", href: "/messages/birthday-messages-for-boyfriend/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Marriage Wishes", href: "/messages/marriage-wishes/1" },
      { name: "Paragraphs for Husband", href: "/messages/paragraphs-for-husband/1" },
    ],
    peopleAlsoSearch: [
      { name: "Birthday Messages for Wife", href: "/messages/birthday-messages-for-wife/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Birthday Quotes", href: "/quotes/birthday-quotes/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Marriage Wishes", href: "/messages/marriage-wishes/1" },
      { name: "Gifts for Husband", href: "/gifts/gifts-for-husband" },
      { name: "Anniversary Messages", href: "/messages/anniversary-messages/1" },
      { name: "Date Ideas for Couples", href: "/date-ideas" },
    ],
    aeo: {
      aiSummary: "LoveVerse's Birthday Messages for Husband collection features over 500 loving birthday wishes, heartfelt texts, and romantic messages for your life partner.",
      quickAnswer: "The best birthday messages for husband express love and appreciation. Celebrate him and your marriage. LoveVerse offers 500+ birthday messages.",
      keyTakeaways: ["Birthday messages strengthen marital bonds", "Celebrate him and your journey together", "Personal touches make messages more meaningful", "Combine words with thoughtful gestures", "LoveVerse offers birthday messages for every marriage"],
      voiceSearchAnswer: "LoveVerse has over 500 birthday messages for husband. Find loving birthday wishes, heartfelt texts, and romantic messages for your life partner's special day.",
      featuredSnippet: "Birthday messages for husband are loving texts that celebrate his special day while honoring your marriage. The best ones combine birthday joy with deep appreciation for your life partner.",
    },
    geoEntities: ["birthday", "marriage", "husband", "love", "celebration", "appreciation", "joy", "partnership", "commitment", "family", "happiness"],
  },
  {
    slug: "birthday-messages-for-wife", name: "Birthday Wife", title: "Birthday Messages for Wife",
    desc: "Discover 500+ birthday messages for wife, romantic birthday wishes and heartfelt texts for your better half.",
    tag: "Wife Love", ogSlug: "birthday-messages-for-wife",
    keywords: ["birthday messages for wife", "birthday wishes for wife", "wife birthday texts", "happy birthday wife", "birthday love messages for wife", "birthday SMS for wife", "birthday captions for wife", "birthday quotes for wife", "wife birthday paragraphs", "LoveVerse birthday wife"],
    seoSections: [
      { heading: "Romantic Birthday Messages for Your Wife", text: "Celebrate your wife's birthday with romantic messages that honor the woman you love. These texts express your gratitude, devotion, and deep love for your better half." },
      { heading: "Heartfelt Birthday Wishes for Your Better Half", text: "Send heartfelt birthday wishes that make your wife feel cherished and adored. Each message celebrates her beauty, love, and the joy she brings to your life." },
      { heading: "Wife Birthday Texts Filled with Love", text: "Express your deepest love on her birthday with texts that celebrate your journey together. These messages combine birthday joy with the romance of your marriage." },
      { heading: "Why Birthday Messages Deepen Your Marriage", text: "Thoughtful birthday messages show your wife she is valued and deeply loved. They strengthen your bond and create beautiful memories." },
      { heading: "LoveVerse Birthday Wife Collection Guide", text: "Our wife birthday collection features messages for every marriage stage. Find the perfect words to celebrate your wife's special day." },
    ],
    faqItems: [
      { question: "What do I write in a birthday message for my wife?", answer: "Express your love, compliment her, thank her for being your partner, and wish her the happiest birthday." },
      { question: "How do I make my wife feel special on her birthday?", answer: "Combine a heartfelt message with romantic gestures. Make the entire day about celebrating her." },
      { question: "What are romantic birthday texts for wife?", answer: "Romantic birthday texts express love and admiration while celebrating her special day and your marriage." },
      { question: "Can birthday messages strengthen marriage?", answer: "Absolutely. Thoughtful messages show your wife she is cherished and deepen your emotional connection." },
      { question: "What if my wife loves surprises?", answer: "Plan a surprise celebration and combine it with a heartfelt message for maximum impact." },
      { question: "Should I post a birthday message for my wife?", answer: "A sweet social media tribute can make her feel publicly cherished if she appreciates it." },
      { question: "What are sweet birthday texts for wife?", answer: "Sweet birthday texts mix birthday wishes with loving sentiments that celebrate your wife." },
      { question: "How do I make my wife's birthday unforgettable?", answer: "Combine heartfelt words with thoughtful gifts, romantic gestures, and quality time together." },
    ],
    internalLinks: [
      { name: "Birthday Messages for Husband", href: "/messages/birthday-messages-for-husband/1" },
      { name: "Birthday Messages for Girlfriend", href: "/messages/birthday-messages-for-girlfriend/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Marriage Wishes", href: "/messages/marriage-wishes/1" },
      { name: "Paragraphs for Wife", href: "/messages/paragraphs-for-wife/1" },
    ],
    peopleAlsoSearch: [
      { name: "Birthday Messages for Husband", href: "/messages/birthday-messages-for-husband/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Birthday Quotes", href: "/quotes/birthday-quotes/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Marriage Wishes", href: "/messages/marriage-wishes/1" },
      { name: "Gifts for Wife", href: "/gifts/gifts-for-wife" },
      { name: "Anniversary Messages", href: "/messages/anniversary-messages/1" },
      { name: "Date Ideas", href: "/date-ideas" },
    ],
    aeo: {
      aiSummary: "LoveVerse's Birthday Messages for Wife collection features over 500 romantic birthday wishes, heartfelt texts, and loving messages for your better half.",
      quickAnswer: "The best birthday messages for wife express love and appreciation. Celebrate her and your marriage. LoveVerse offers 500+ birthday messages.",
      keyTakeaways: ["Birthday messages strengthen marital bonds", "Celebrate her and your journey together", "Personal touches make messages more meaningful", "Combine words with romantic gestures", "LoveVerse offers birthday messages for every marriage"],
      voiceSearchAnswer: "LoveVerse has over 500 birthday messages for wife. Find romantic birthday wishes, heartfelt texts, and loving messages for your better half's special day.",
      featuredSnippet: "Birthday messages for wife are loving texts that celebrate her special day while honoring your marriage. The best ones combine birthday joy with deep appreciation and romantic devotion.",
    },
    geoEntities: ["birthday", "marriage", "wife", "love", "celebration", "romance", "joy", "partnership", "devotion", "family", "happiness"],
  },
  {
    slug: "breakup-messages", name: "Breakup", title: "Breakup Messages",
    desc: "Discover 500+ breakup messages, moving on texts and emotional goodbye notes for finding closure.",
    tag: "Heartbreak", ogSlug: "breakup-messages",
    keywords: ["breakup messages", "moving on texts", "goodbye love messages", "breakup quotes", "ending relationship texts", "heartbreak messages", "breakup texts", "moving on quotes", "closure messages", "letting go texts", "breakup paragraphs", "LoveVerse breakup messages"],
    seoSections: [
      { heading: "Heartfelt Breakup Messages for Finding Closure", text: "Finding the right words to end a relationship with dignity and respect is never easy. These breakup messages help you communicate honestly while honoring the love you shared." },
      { heading: "Moving On Texts That Heal the Heart", text: "Moving on is a journey that starts with honest words. These texts help you express your feelings and begin the healing process with grace and self-respect." },
      { heading: "Goodbye Love Messages for Closure", text: "Sometimes goodbye is the kindest thing we can say. These goodbye messages offer closure while honoring the beautiful moments you shared together." },
      { heading: "How to End a Relationship with Respect", text: "Ending a relationship with respect requires honesty, kindness, and clarity. These messages help you communicate your decision while preserving dignity for both of you." },
      { heading: "LoveVerse Breakup Message Collection Guide", text: "Our breakup message collection helps you find the right words during difficult times. From ending a relationship to finding closure, find messages that honor your journey." },
    ],
    faqItems: [
      { question: "How do I write a breakup message?", answer: "Be honest but kind. Acknowledge the good times, explain your feelings clearly, and give space for healing." },
      { question: "What should I avoid in breakup texts?", answer: "Avoid blame, cruelty, or ambiguity. Be clear and respectful while maintaining kindness." },
      { question: "How do I find closure after a breakup?", answer: "Allow yourself to grieve, reflect on the relationship, and focus on personal growth and healing." },
      { question: "What are moving on messages?", answer: "Moving on messages acknowledge the end of a relationship while expressing hope for the future and personal growth." },
      { question: "How do I know when a relationship is over?", answer: "When you have tried everything and still feel unhappy, when trust is broken, or when you have grown apart." },
      { question: "Can breakup messages be kind?", answer: "Yes. Kind breakup messages express gratitude for the good times while honestly acknowledging the end." },
      { question: "What are goodbye love texts?", answer: "Goodbye love texts are final messages that honor the relationship while clearly ending it with respect." },
      { question: "How do I heal after a breakup?", answer: "Give yourself time, lean on supportive friends, focus on self-care, and allow yourself to feel all emotions." },
    ],
    internalLinks: [
      { name: "Sorry Messages", href: "/messages/sorry-messages/1" },
      { name: "Apology Messages", href: "/messages/apology-messages/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Emotional Messages", href: "/messages/emotional-love-messages/1" },
      { name: "Sad Love Quotes", href: "/quotes/sad-love-quotes/1" },
      { name: "Heartbreak Quotes", href: "/quotes/heartbreak-quotes/1" },
    ],
    peopleAlsoSearch: [
      { name: "Sad Love Quotes", href: "/quotes/sad-love-quotes/1" },
      { name: "Heartbreak Quotes", href: "/quotes/heartbreak-quotes/1" },
      { name: "Moving On Quotes", href: "/quotes/moving-on-quotes/1" },
      { name: "Emotional Messages", href: "/messages/emotional-love-messages/1" },
      { name: "Apology Messages", href: "/messages/apology-messages/1" },
      { name: "Self Love Quotes", href: "/quotes/self-love-quotes/1" },
      { name: "Healing Quotes", href: "/quotes/healing-quotes/1" },
      { name: "New Beginnings", href: "/quotes/new-beginnings-quotes/1" },
    ],
    aeo: {
      aiSummary: "LoveVerse's Breakup Messages collection features over 500 moving on texts, goodbye messages, and heartfelt words for finding closure with dignity.",
      quickAnswer: "The best breakup messages are honest, kind, and clear. Acknowledge the good times while respectfully ending things. LoveVerse offers 500+ breakup messages.",
      keyTakeaways: ["Breakup messages should be honest and kind", "Avoid blame and focus on clarity", "Allow yourself time to heal and grow", "Honor the good times while closing this chapter", "LoveVerse offers breakup messages for finding closure"],
      voiceSearchAnswer: "LoveVerse has over 500 breakup messages to help you find closure. Find moving on texts, goodbye messages, and heartfelt words for ending a relationship with respect.",
      featuredSnippet: "Breakup messages are honest communications that end a relationship with dignity and respect. The most meaningful breakup messages acknowledge the good times while clearly and kindly expressing the need to move on.",
    },
    geoEntities: ["breakup", "heartbreak", "healing", "closure", "moving on", "goodbye", "love", "growth", "self care", "acceptance", "new beginnings"],
  },
  {
    slug: "christmas-love-messages", name: "Christmas", title: "Christmas Love Messages",
    desc: "Discover 500+ Christmas love messages, romantic holiday texts and heartfelt festive wishes for your partner.",
    tag: "Christmas Love", ogSlug: "christmas-love-messages",
    keywords: ["christmas love messages", "christmas texts for partner", "holiday love messages", "christmas wishes for boyfriend", "christmas wishes for girlfriend", "christmas wishes for husband", "christmas wishes for wife", "romantic christmas texts", "christmas love quotes", "christmas captions", "christmas SMS", "LoveVerse christmas messages"],
    seoSections: [
      { heading: "Romantic Christmas Love Messages for Your Partner", text: "Celebrate the holiday season with romantic Christmas messages that warm the heart. These texts combine holiday cheer with deep love and appreciation for your partner." },
      { heading: "Holiday Love Texts to Share This Season", text: "Spread holiday joy with love texts that capture the magic of Christmas. These messages remind your partner they are the greatest gift of all." },
      { heading: "Christmas Wishes for Your Special Someone", text: "Send warm Christmas wishes that express your love and holiday joy. These messages make the season even more magical for your partner." },
      { heading: "Why Christmas Messages Strengthen Your Bond", text: "Christmas messages combine the magic of the season with the warmth of your love. They create cherished holiday memories and deepen your emotional connection." },
      { heading: "LoveVerse Christmas Love Collection Guide", text: "Our Christmas love collection features romantic holiday messages for your partner. Find the perfect words to spread love and joy this holiday season." },
    ],
    faqItems: [
      { question: "What do I write in a Christmas love message?", answer: "Combine holiday wishes with expressions of love. Tell your partner they are the best part of your Christmas." },
      { question: "How do I make a Christmas text romantic?", answer: "Mix holiday cheer with romantic sentiments. Mention how much they mean to you during this special season." },
      { question: "What are good Christmas texts for him?", answer: "Warm messages that combine holiday joy with appreciation for your partner." },
      { question: "What are good Christmas texts for her?", answer: "Romantic messages that celebrate the season and express your love and devotion." },
      { question: "Can Christmas messages strengthen relationships?", answer: "Absolutely. Christmas messages combine seasonal magic with love, creating beautiful holiday memories." },
      { question: "What if we are apart for Christmas?", answer: "Send extra warm messages that bridge the distance. Remind them they are in your heart this holiday season." },
      { question: "What are short Christmas love quotes?", answer: "Short Christmas love quotes combine holiday spirit with romantic sentiments in just a few words." },
      { question: "How do I surprise my partner this Christmas?", answer: "Combine a heartfelt message with a thoughtful gift, a romantic date, or a special holiday tradition." },
    ],
    internalLinks: [
      { name: "New Year Love Messages", href: "/messages/new-year-love-messages/1" },
      { name: "Valentine Messages", href: "/messages/valentine-messages/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Christmas Quotes", href: "/quotes/christmas-quotes/1" },
      { name: "Holiday Gifts", href: "/gifts/christmas-gifts" },
    ],
    peopleAlsoSearch: [
      { name: "New Year Love Messages", href: "/messages/new-year-love-messages/1" },
      { name: "Christmas Quotes", href: "/quotes/christmas-quotes/1" },
      { name: "Valentine Messages", href: "/messages/valentine-messages/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "Christmas Gifts", href: "/gifts/christmas-gifts" },
      { name: "Holiday Date Ideas", href: "/date-ideas/holiday-date-ideas" },
      { name: "New Year Quotes", href: "/quotes/new-year-quotes/1" },
    ],
    aeo: {
      aiSummary: "LoveVerse's Christmas Love Messages collection features over 500 romantic holiday texts, festive wishes, and heartfelt Christmas messages for your partner.",
      quickAnswer: "The best Christmas love messages combine holiday cheer with expressions of love. Make your partner feel special this season. LoveVerse offers 500+ Christmas love messages.",
      keyTakeaways: ["Christmas messages combine holiday magic with love", "Make your partner feel like the greatest gift", "Create cherished holiday memories with words", "Bridge the distance if apart for the holidays", "LoveVerse offers Christmas messages for every relationship"],
      voiceSearchAnswer: "LoveVerse has over 500 Christmas love messages for your partner. Find romantic holiday texts, festive wishes, and heartfelt Christmas messages.",
      featuredSnippet: "Christmas love messages are romantic texts that combine holiday cheer with expressions of love. They create magical holiday memories and remind your partner they are the greatest gift of all.",
    },
    geoEntities: ["christmas", "holiday", "love", "romance", "joy", "celebration", "family", "togetherness", "magic", "peace", "happiness"],
  },
  {
    slug: "new-year-love-messages", name: "New Year", title: "New Year Love Messages",
    desc: "Discover 500+ New Year love messages, fresh start texts and romantic wishes for the coming year.",
    tag: "New Year", ogSlug: "new-year-love-messages",
    keywords: ["new year love messages", "new year texts for partner", "new year wishes for boyfriend", "new year wishes for girlfriend", "new year wishes for husband", "new year wishes for wife", "romantic new year texts", "new year love quotes", "new year captions", "new year SMS", "new year relationship goals", "LoveVerse new year messages"],
    seoSections: [
      { heading: "Romantic New Year Messages for Your Love", text: "Welcome the new year with romantic messages that celebrate your love and look forward to the future. These texts express hope, excitement, and commitment for the year ahead." },
      { heading: "Fresh Start Love Texts for the New Year", text: "The new year is a time for fresh starts and new beginnings. These love texts express your commitment to growing together and making the coming year beautiful." },
      { heading: "New Year Wishes for Your Special Someone", text: "Send warm new year wishes that express your love and excitement for the future. These messages celebrate your journey and the year ahead together." },
      { heading: "Why New Year Messages Matter in Love", text: "New year messages mark a milestone in your relationship journey. They express hope, renewal, and commitment for the year ahead." },
      { heading: "LoveVerse New Year Message Collection Guide", text: "Our new year love collection features romantic messages for celebrating the new year together. Find the perfect words to welcome the coming year with your partner." },
    ],
    faqItems: [
      { question: "What do I write in a New Year love message?", answer: "Express your love, reflect on the past year together, and share your excitement for the year ahead." },
      { question: "How do I make a New Year text romantic?", answer: "Combine new year wishes with romantic sentiments. Mention what you look forward to experiencing together." },
      { question: "What are good New Year texts for him?", answer: "Messages that combine new year excitement with appreciation and love for your partner." },
      { question: "What are good New Year texts for her?", answer: "Romantic messages that celebrate the past year and express excitement for the future together." },
      { question: "Can New Year messages strengthen relationships?", answer: "Absolutely. They mark milestones, express commitment, and set a positive tone for the year ahead." },
      { question: "What are New Year relationship goals?", answer: "New Year relationship goals express your hopes and intentions for growing together in the coming year." },
      { question: "What if we have different New Year plans?", answer: "Send a message that bridges the distance and expresses your love regardless of where you are." },
      { question: "How do I start the new year with my partner?", answer: "Share a midnight message, reflect on your journey, and express excitement for another year together." },
    ],
    internalLinks: [
      { name: "Christmas Love Messages", href: "/messages/christmas-love-messages/1" },
      { name: "Valentine Messages", href: "/messages/valentine-messages/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "New Year Quotes", href: "/quotes/new-year-quotes/1" },
      { name: "Relationship Goals", href: "/love-tools/relationship-goals" },
    ],
    peopleAlsoSearch: [
      { name: "Christmas Love Messages", href: "/messages/christmas-love-messages/1" },
      { name: "New Year Quotes", href: "/quotes/new-year-quotes/1" },
      { name: "Valentine Messages", href: "/messages/valentine-messages/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Romantic Messages", href: "/messages/romantic-messages/1" },
      { name: "New Year Resolutions", href: "/new-year-resolutions" },
      { name: "Relationship Goals", href: "/love-tools/relationship-goals" },
      { name: "Date Ideas", href: "/date-ideas" },
    ],
    aeo: {
      aiSummary: "LoveVerse's New Year Love Messages collection features over 500 fresh start texts, romantic wishes, and heartfelt messages for the coming year.",
      quickAnswer: "The best New Year love messages express hope and commitment. Reflect on your journey and look forward together. LoveVerse offers 500+ New Year messages.",
      keyTakeaways: ["New Year messages mark relationship milestones", "Express hope and excitement for the year ahead", "Reflect on your journey and growth together", "Set a positive tone for the coming year", "LoveVerse offers New Year messages for every couple"],
      voiceSearchAnswer: "LoveVerse has over 500 New Year love messages for your partner. Find romantic fresh start texts, new year wishes, and heartfelt messages.",
      featuredSnippet: "New Year love messages are romantic texts that celebrate the past year and express hope for the future. They mark milestones in the relationship and set a positive tone for the year ahead.",
    },
    geoEntities: ["new year", "fresh start", "love", "romance", "hope", "celebration", "future", "goals", "renewal", "commitment", "happiness"],
  },
  {
    slug: "congratulations-messages", name: "Congratulations", title: "Congratulations Messages",
    desc: "Discover 500+ congratulations messages, proud partner texts and celebration wishes for achievements and milestones.",
    tag: "Celebration", ogSlug: "congratulations-messages",
    keywords: ["congratulations messages", "proud partner texts", "celebration wishes", "congratulations texts for boyfriend", "congratulations texts for girlfriend", "congratulations texts for husband", "congratulations texts for wife", "achievement messages", "success quotes for partner", "proud of you texts", "celebration captions", "well done messages", "LoveVerse congratulations messages"],
    seoSections: [
      { heading: "Heartfelt Congratulations Messages for Your Partner", text: "Celebrate your partner's achievements with heartfelt congratulations messages that show your pride and support. These texts honor their hard work and success." },
      { heading: "Proud Partner Texts for Every Achievement", text: "Let your partner know how proud you are with messages that celebrate their accomplishments. Your support and pride mean the world to them." },
      { heading: "Success Messages to Encourage and Inspire", text: "Send encouraging messages that celebrate success and inspire future achievements. Your belief in your partner fuels their continued growth." },
      { heading: "Why Celebrating Achievements Strengthens Love", text: "Celebrating your partner's successes strengthens your bond. It shows you are their biggest supporter and believe in their potential." },
      { heading: "LoveVerse Congratulations Message Collection Guide", text: "Our congratulations collection features messages for every achievement. Find the perfect words to celebrate your partner's success." },
    ],
    faqItems: [
      { question: "What do I write in a congratulations message?", answer: "Express your pride, acknowledge their hard work, and celebrate their achievement warmly." },
      { question: "How do I show pride in my partner?", answer: "Be specific about what they accomplished and why you are proud. Your genuine enthusiasm will mean everything." },
      { question: "What are good achievement texts?", answer: "Achievement texts celebrate the success and acknowledge the effort that led to it." },
      { question: "How do I encourage my partner after success?", answer: "Celebrate the achievement and express excitement for their continued growth and future successes." },
      { question: "Can celebrating successes improve relationships?", answer: "Absolutely. Celebrating each other's wins creates a supportive, loving partnership." },
      { question: "What if my partner is humble about achievements?", answer: "Celebrate them anyway. Your pride and recognition mean even more when they are humble." },
      { question: "What are short congratulations quotes?", answer: "Short congratulations quotes express pride and celebration in just a few words." },
      { question: "How do I congratulate my partner publicly?", answer: "Share your pride on social media with a heartfelt post that celebrates their achievement." },
    ],
    internalLinks: [
      { name: "Appreciation Messages", href: "/messages/appreciation-messages/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Good Luck Messages", href: "/messages/good-luck-messages/1" },
      { name: "Encouragement Quotes", href: "/quotes/encouragement-quotes/1" },
      { name: "Success Quotes", href: "/quotes/success-quotes/1" },
      { name: "Proud Quotes", href: "/quotes/proud-quotes/1" },
    ],
    peopleAlsoSearch: [
      { name: "Good Luck Messages", href: "/messages/good-luck-messages/1" },
      { name: "Appreciation Messages", href: "/messages/appreciation-messages/1" },
      { name: "Success Quotes", href: "/quotes/success-quotes/1" },
      { name: "Encouragement Quotes", href: "/quotes/encouragement-quotes/1" },
      { name: "Love Messages", href: "/messages/love-messages/1" },
      { name: "Proud Quotes", href: "/quotes/proud-quotes/1" },
      { name: "Motivational Quotes", href: "/quotes/motivational-quotes/1" },
      { name: "Career Success", href: "/career-success" },
    ],
    aeo: {
      aiSummary: "LoveVerse's Congratulations Messages collection features over 500 proud partner texts, celebration wishes, and heartfelt messages for achievements.",
      quickAnswer: "The best congratulations messages express genuine pride and celebrate the achievement. LoveVerse offers 500+ congratulations messages.",
      keyTakeaways: ["Celebrating achievements strengthens your bond", "Be specific about what you are proud of", "Your support and belief fuel their success", "Celebrate both big and small victories", "LoveVerse offers congratulations for every achievement"],
      voiceSearchAnswer: "LoveVerse has over 500 congratulations messages for your partner. Find proud texts, celebration wishes, and heartfelt messages for every achievement.",
      featuredSnippet: "Congratulations messages are proud expressions celebrating your partner's achievements and milestones. They show support, pride, and belief in your partner's success.",
    },
    geoEntities: ["achievement", "success", "pride", "celebration", "love", "support", "encouragement", "growth", "milestone", "happiness", "partnership"],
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
console.log(`\n✅ Updated ${updatedCount} category page files (batch 4)`);