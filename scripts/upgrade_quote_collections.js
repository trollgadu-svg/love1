/**
 * UPGRADE ALL QUOTE COLLECTIONS TO ANNIVERSARY QUOTES STANDARD
 * 
 * This script upgrades every quote collection [page]/page.tsx in /quotes
 * to match the Anniversary Quotes structure with unique SEO content.
 * 
 * Run: node scripts/upgrade_quote_collections.js
 */

const fs = require('fs');
const path = require('path');

const QUOTES_DIR = path.join(__dirname, '..', 'src', 'app', 'quotes');

// ===== COLLECTION-SPECIFIC DATA =====

const collections = [
  // --- QUOTES FOR WIFE ---
  {
    slug: 'quotes-for-wife',
    importName: 'quotesForWife',
    importFile: 'quotesForWife',
    title: 'Quotes For Wife',
    tag: 'Wife Collection',
    heroImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1200&h=500&fit=crop',
    ogImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=1200&h=630&fit=crop',
    description: 'Discover heartfelt quotes for wife, love messages for your wife, romantic wife quotes, emotional husband to wife sayings, and beautiful words to express your love.',
    pageTitles: {
      1: "500+ Romantic Quotes For Wife | LoveVerse",
      2: "Heartfelt Love Quotes For Wife | LoveVerse",
      3: "Emotional Husband to Wife Quotes | LoveVerse",
      4: "Deep Romantic Wife Quotes | LoveVerse",
    },
    pageDescriptions: {
      1: "Discover heartfelt quotes for wife, love messages for your wife, romantic wife quotes, emotional husband to wife sayings, and beautiful words to express your love.",
      2: "Heartfelt love quotes for wife that express deep gratitude, appreciation, and the beautiful bond you share with your life partner.",
      3: "Emotional husband to wife quotes that capture the deepest feelings of love, commitment, and the joy of being married to your best friend.",
      4: "Deep romantic wife quotes celebrating the strength of your marriage, the beauty of growing together, and the forever love you share.",
    },
    keywords: ["quotes for wife","love quotes for wife","wife quotes","romantic quotes for wife","husband to wife quotes","love messages for wife","heartfelt wife quotes","emotional quotes for wife","romantic wife sayings","appreciation quotes for wife","marriage quotes for wife","soulmate wife quotes"],
    seoSections: [
      { heading: "Romantic Quotes For Wife", text: "Find beautiful romantic quotes for wife that express your deepest love and appreciation. These heartfelt messages celebrate the bond you share with your life partner and the joy of being married to your best friend." },
      { heading: "Appreciation Quotes For Wife", text: "Appreciation quotes for wife remind her how much she means to you every single day. Express gratitude for her love, her sacrifices, and the beautiful way she completes your life with her presence." },
      { heading: "Thank You Messages For Wife", text: "Thank you messages for wife are powerful ways to show gratitude for her unwavering support, unconditional love, and the countless ways she makes life better. A few heartfelt words can deepen your connection instantly." },
      { heading: "Forever Love Quotes For Wife", text: "Forever love quotes for wife celebrate the eternal bond you share. These expressions of lasting commitment honor the journey you've walked together and the beautiful future that still awaits you both." },
      { heading: "Marriage Quotes For Wife", text: "Marriage quotes for wife capture the sacred beauty of your union. They speak to the vows you took, the life you've built, and the deep respect and admiration you feel for the woman who stands by your side." },
      { heading: "Emotional Wife Messages", text: "Emotional wife messages reach the deepest corners of her heart. Use these touching words to remind her that your love grows stronger with each passing day and that she remains the most precious part of your world." },
    ],
    faqItems: [
      { question: "What are the best quotes for wife?", answer: "The best quotes for wife are heartfelt, sincere, and reflect the unique bond you share. Choose quotes that honor her role in your life, celebrate her love, and express gratitude for the memories you've created together." },
      { question: "How do I express love to my wife through words?", answer: "Express love to your wife through words by choosing quotes that resonate with your relationship. Whether it's appreciation for her support, admiration for her character, or gratitude for her love, heartfelt words strengthen your bond." },
      { question: "What are romantic wife quotes for anniversary?", answer: "Romantic wife quotes for anniversary celebrate the journey you've shared, the love that has grown, and the future you look forward to building together. They express deep appreciation and commitment." },
      { question: "Can wife quotes be used in everyday messages?", answer: "Absolutely. Sending a thoughtful wife quote in an everyday text or note can brighten her day and remind her of your love. Small gestures of appreciation go a long way in a marriage." },
      { question: "What makes a wife quote memorable?", answer: "The most memorable wife quotes combine emotional honesty with relatable experiences. Quotes that reflect your unique story and genuine feelings will resonate deeply and be remembered." },
      { question: "How can I make my wife feel special with words?", answer: "Choose quotes that speak to her specific qualities—her grace, kindness, beauty, or dedication. Personalize the message to reflect what you love most about her for a truly special touch." },
      { question: "Are there short quotes for wife?", answer: "Yes, short wife quotes are perfect for quick messages, social media captions, or adding a loving touch to a simple note. Even a few words can carry deep meaning." },
      { question: "What are emotional quotes for wife from husband?", answer: "Emotional quotes for wife from husband express gratitude, appreciation, and the deep love that grows through years of marriage. They honor the journey and the bond you share." },
    ],
  },

  // --- QUOTES FOR HUSBAND ---
  {
    slug: 'quotes-for-husband',
    importName: 'quotesForHusband',
    importFile: 'quotesForHusband',
    title: 'Quotes For Husband',
    tag: 'Husband Collection',
    heroImage: 'https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?w=1200&h=500&fit=crop',
    ogImage: 'https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?w=1200&h=630&fit=crop',
    description: 'Discover heartfelt quotes for husband, love messages for your husband, romantic wife to husband sayings, appreciation quotes, and beautiful words to celebrate your marriage.',
    pageTitles: {
      1: "500+ Romantic Quotes For Husband | LoveVerse",
      2: "Heartfelt Love Quotes For Husband | LoveVerse",
      3: "Wife to Husband Appreciation Quotes | LoveVerse",
      4: "Deep Emotional Husband Quotes | LoveVerse",
    },
    pageDescriptions: {
      1: "Discover heartfelt quotes for husband, love messages for your husband, romantic wife to husband sayings, appreciation quotes, and beautiful words to celebrate your marriage.",
      2: "Heartfelt love quotes for husband that express deep gratitude, admiration, and the beautiful bond you share with the man who holds your heart.",
      3: "Wife to husband appreciation quotes that honor his love, his strength, and the beautiful life you have built together as partners and soulmates.",
      4: "Deep emotional husband quotes celebrating the strength of your marriage, the beauty of growing together, and the forever love you share.",
    },
    keywords: ["quotes for husband","love quotes for husband","husband quotes","romantic quotes for husband","wife to husband quotes","appreciation quotes husband","heartfelt husband quotes","emotional husband messages","anniversary quotes for husband","love messages for husband","soulmate husband quotes","marriage quotes for husband"],
    seoSections: [
      { heading: "Romantic Quotes For Husband", text: "Find romantic quotes for husband that celebrate the man you love and the life you share together. These heartfelt messages express deep affection, gratitude, and the beautiful bond that makes your marriage special." },
      { heading: "Appreciation Quotes For Husband", text: "Appreciation quotes for husband honor his love, his dedication, and the countless ways he makes your life better. Expressing gratitude strengthens your connection and reminds him how valued he truly is." },
      { heading: "Anniversary Messages For Husband", text: "Anniversary messages for husband celebrate your journey together, the memories you've created, and the love that grows deeper with every passing year. These words honor your commitment and your beautiful future." },
      { heading: "Deep Love Messages For Husband", text: "Deep love messages for husband reach beyond surface-level romance to touch the soul. They speak to the trust you've built, the challenges you've overcome, and the unbreakable bond you share as life partners." },
      { heading: "Thank You Husband Quotes", text: "Thank you husband quotes express gratitude for his unwavering support, his strength during hard times, and the joy he brings to your everyday life. A simple thank you can mean the world to him." },
      { heading: "Forever Together Quotes", text: "Forever together quotes celebrate your commitment to a lifetime of love. These expressions of lasting devotion honor your marriage vows and the beautiful future you continue to build hand in hand." },
    ],
    faqItems: [
      { question: "What are the best quotes for husband?", answer: "The best quotes for husband are heartfelt, sincere, and reflect your unique relationship. Choose quotes that celebrate his role in your life, express your love, and honor the bond you share." },
      { question: "How do I express love to my husband through words?", answer: "Express love to your husband through words by choosing quotes that resonate with your journey together. Whether it's admiration for his strength or gratitude for his love, heartfelt words deepen your connection." },
      { question: "What are romantic husband quotes for anniversary?", answer: "Romantic husband quotes for anniversary celebrate the years you've shared, the love that has deepened, and the future you anticipate together. They express deep appreciation and lasting commitment." },
      { question: "Can husband quotes be used in greeting cards?", answer: "Absolutely. A well-chosen quote can make a greeting card more meaningful by capturing your feelings in beautiful words that resonate with your husband and honor your relationship." },
      { question: "What makes a husband quote special?", answer: "The most special husband quotes combine emotional honesty with personal meaning. Quotes that reflect your unique journey and genuine feelings will touch his heart deeply." },
      { question: "How can I make my husband feel appreciated with words?", answer: "Choose quotes that speak to his specific qualities—his strength, kindness, dedication, or sense of humor. Personalize the message to reflect what you admire most about him." },
      { question: "Are there short quotes for husband?", answer: "Yes, short husband quotes are perfect for text messages, social media captions, or adding a loving touch to a surprise note. Even brief words can carry profound meaning." },
      { question: "What are emotional quotes for husband from wife?", answer: "Emotional quotes for husband from wife express deep gratitude, admiration, and the profound love that grows through years of marriage. They honor his presence and your shared journey." },
    ],
  },

  // --- SAD LOVE QUOTES ---
  {
    slug: 'sad-love-quotes',
    importName: 'sadQuotes',
    importFile: 'sadQuotes',
    title: 'Sad Love Quotes',
    tag: 'Emotional Collection',
    heroImage: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&h=500&fit=crop',
    ogImage: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&h=630&fit=crop',
    description: 'Discover sad love quotes, heartbreak quotes, emotional missing someone messages, broken heart sayings, and healing words for moving on from love and loss.',
    pageTitles: {
      1: "500+ Sad Love Quotes for Healing Hearts | LoveVerse",
      2: "Heartbreak Quotes That Make You Cry | LoveVerse",
      3: "Deep Emotional Sad Love Messages | LoveVerse",
      4: "Moving On Quotes After Heartbreak | LoveVerse",
    },
    pageDescriptions: {
      1: "Discover sad love quotes, heartbreak quotes, emotional missing someone messages, broken heart sayings, and healing words for moving on from love and loss.",
      2: "Heartbreak quotes that express the pain of lost love, the ache of separation, and the raw emotions of a broken heart searching for healing and hope.",
      3: "Deep emotional sad love messages that capture the complexity of heartache, the beauty of memories, and the strength found in letting go and moving forward.",
      4: "Moving on quotes after heartbreak that offer comfort, perspective, and the gentle reminder that healing takes time and every ending leads to a new beginning.",
    },
    keywords: ["sad love quotes","heartbreak quotes","missing someone quotes","broken heart quotes","emotional sad messages","moving on quotes","healing quotes after breakup","crying love quotes","sad relationship quotes","painful love sayings","emotional heartbreak captions","letting go quotes"],
    seoSections: [
      { heading: "Heartbreak Quotes", text: "Heartbreak quotes give voice to the pain of lost love and the ache of a heart learning to heal. These emotional words validate your feelings and remind you that heartbreak, though painful, is a natural part of love's journey." },
      { heading: "Missing Someone Quotes", text: "Missing someone quotes capture the deep longing for a person who was once your everything. Whether it's a recent separation or an old wound, these words honor the love that still lives in your heart." },
      { heading: "Emotional Sad Love Messages", text: "Emotional sad love messages express the rawness of heartache with honesty and depth. These heartfelt words help you process grief, find solace, and feel understood during your most vulnerable moments." },
      { heading: "Healing Quotes", text: "Healing quotes offer comfort and perspective when your heart is mending. They remind you that pain is temporary, growth comes from struggle, and every broken heart eventually learns to love again." },
      { heading: "Broken Heart Quotes", text: "Broken heart quotes articulate the indescribable feeling of love turned to loss. They speak to the emptiness, the memories that linger, and the quiet strength it takes to wake up and try again each day." },
      { heading: "Moving On Quotes", text: "Moving on quotes encourage you to release what no longer serves you and embrace the possibility of new love. These powerful words inspire hope, resilience, and the courage to close one chapter and begin another." },
    ],
    faqItems: [
      { question: "What are the best sad love quotes?", answer: "The best sad love quotes express genuine emotion without being overly dramatic. They capture the complexity of heartbreak, the beauty of memories, and the hope that healing will come with time." },
      { question: "How do sad love quotes help with healing?", answer: "Sad love quotes validate your feelings and let you know you're not alone in your pain. Reading words that mirror your emotions can be deeply therapeutic and help you process heartbreak." },
      { question: "What are heartbreak quotes for Instagram?", answer: "Heartbreak quotes for Instagram are short, emotional, and relatable. They pair well with moody photos and help express feelings when words don't come easily." },
      { question: "Can sad quotes help me move on?", answer: "Yes, sad quotes can help you move on by giving voice to your emotions and offering perspective. They remind you that heartache is universal and that healing is possible with time and self-care." },
      { question: "What are broken heart quotes for him?", answer: "Broken heart quotes for him express the pain of losing someone you loved deeply. They honor the relationship while acknowledging the need to heal and grow stronger from the experience." },
      { question: "How do I use sad love quotes in messages?", answer: "Use sad love quotes in messages when you want to express your feelings honestly. A carefully chosen quote can communicate emotions that are hard to put into your own words." },
      { question: "What are crying love quotes?", answer: "Crying love quotes capture moments of overwhelming emotion when tears become the only release. They speak to the depth of your feelings and the pain of loving someone you can no longer have." },
      { question: "Are there positive moving on quotes?", answer: "Yes, moving on quotes focus on hope, growth, and new beginnings. They acknowledge the pain while encouraging you to look forward to the love and happiness that still await you." },
    ],
  },

  // --- LONG DISTANCE LOVE QUOTES ---
  {
    slug: 'long-distance-love-quotes',
    importName: 'longDistanceLoveQuotes',
    importFile: 'longDistanceLoveQuotes',
    title: 'Long Distance Love Quotes',
    tag: 'Distance Romantic Collection',
    heroImage: 'https://images.unsplash.com/photo-1463100099107-aa0980c362e6?w=1200&h=500&fit=crop',
    ogImage: 'https://images.unsplash.com/photo-1463100099107-aa0980c362e6?w=1200&h=630&fit=crop',
    description: 'Discover emotional long distance love quotes, missing you messages, distance relationship captions, forever love sayings, and romantic words for couples separated by miles.',
    pageTitles: {
      1: "500+ Long Distance Love Quotes for Couples | LoveVerse",
      2: "Missing You Quotes for Distance Relationships | LoveVerse",
      3: "Heartfelt Distance Love Messages | LoveVerse",
      4: "Forever Love Across Distance Quotes | LoveVerse",
    },
    pageDescriptions: {
      1: "Discover emotional long distance love quotes, missing you messages, distance relationship captions, forever love sayings, and romantic words for couples separated by miles.",
      2: "Missing you quotes for distance relationships that express the ache of separation and the beautiful promise of reunion that keeps love strong across the miles.",
      3: "Heartfelt distance love messages that capture the unique bond of couples separated by geography but connected by an unbreakable love that transcends time and space.",
      4: "Forever love across distance quotes celebrating couples who prove that true love doesn't count miles, it measures moments and cherishes every second together.",
    },
    keywords: ["long distance love quotes","long distance relationship quotes","missing you quotes","distance relationship captions","forever love quotes","love across distance","longing love messages","distance romance quotes","soulmate distance quotes","missing him quotes","emotional distance messages","love knows no distance"],
    seoSections: [
      { heading: "Missing You Quotes", text: "Missing you quotes express the deep longing for someone who is far away but never far from your heart. These emotional words capture the bittersweet ache of loving someone across the miles." },
      { heading: "Long Distance Relationship Quotes", text: "Long distance relationship quotes honor the unique strength required to love someone from afar. They celebrate the patience, trust, and unwavering commitment that make distance relationships truly special." },
      { heading: "Love Across Distance", text: "Love across distance proves that true connection transcends physical separation. These beautiful words remind couples that the heart doesn't recognize miles and that real love grows stronger through every challenge." },
      { heading: "Emotional Reunion Quotes", text: "Emotional reunion quotes celebrate that magical moment when distance disappears and two hearts come together again. They capture the joy, relief, and overwhelming love of finally being in each other's arms." },
      { heading: "Forever Love Messages", text: "Forever love messages for distance couples declare that no amount of miles can diminish true love. They speak to the promise of a future together and the unshakeable bond that keeps hearts connected." },
      { heading: "Distance Makes Love Stronger Quotes", text: "Distance makes love stronger quotes reassure couples that separation is temporary but your bond is permanent. These powerful words transform longing into hope and doubt into unwavering faith in your love." },
    ],
    faqItems: [
      { question: "What are the best long distance love quotes?", answer: "The best long distance love quotes are heartfelt, encouraging, and acknowledge the challenges while celebrating the strength of your bond. Choose quotes that resonate with your unique journey and give you hope." },
      { question: "How do I express missing someone through quotes?", answer: "Express missing someone through quotes that capture the specific feelings you experience—the emptiness, the memories, and the anticipation of being together again. Honest words resonate most deeply." },
      { question: "What are good morning quotes for long distance?", answer: "Good morning quotes for long distance relationships remind your partner they are the first thought on your mind. These sweet messages bridge the gap and start their day with love." },
      { question: "Can long distance quotes help strengthen a relationship?", answer: "Yes, sharing meaningful long distance quotes can strengthen your bond by reminding both partners of their commitment, love, and the beautiful future they are building together despite the distance." },
      { question: "What are emotional distance relationship captions?", answer: "Emotional distance relationship captions express the complex feelings of loving someone far away—the longing, the hope, the tears, and the joy of knowing your love is worth the wait." },
      { question: "How do I survive a long distance relationship?", answer: "Surviving a long distance relationship requires trust, consistent communication, shared goals, and a positive mindset. Remind each other why the distance is worth it and plan for your future together." },
      { question: "What are reunion quotes for long distance couples?", answer: "Reunion quotes for long distance couples celebrate that incredible moment when the waiting ends and you're finally together again. They capture the relief, joy, and overwhelming happiness of being reunited." },
      { question: "Are there romantic night messages for distance couples?", answer: "Yes, romantic night messages for distance couples help end the day on a loving note. They express how much you miss them and look forward to the day when distance is just a memory." },
    ],
  },

  // --- CUTE LOVE QUOTES ---
  {
    slug: 'cute-love-quotes',
    importName: 'cuteLoveQuotes',
    importFile: 'cuteLoveQuotes',
    title: 'Cute Love Quotes',
    tag: 'Cute Romantic Collection',
    heroImage: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=1200&h=500&fit=crop',
    ogImage: 'https://www.myloveverse.com/images/cute-love-og.jpg',
    description: 'Explore adorable cute love quotes, sweet couple messages, romantic relationship captions, and beautiful words written for couples deeply in love.',
    pageTitles: {
      1: "500+ Cute Love Quotes for Couples | LoveVerse",
      2: "Sweet Romantic Sayings for Him and Her | LoveVerse",
      3: "Adorable Love Messages for Your Boyfriend | LoveVerse",
      4: "Cute Relationship Quotes for New Couples | LoveVerse",
    },
    pageDescriptions: {
      1: "Explore adorable cute love quotes, sweet couple messages, romantic relationship captions, and beautiful words written for couples deeply in love.",
      2: "Sweet romantic sayings for him and her that capture the joy of young love, the excitement of new relationships, and the beautiful feeling of finding your person.",
      3: "Adorable love messages for your boyfriend or girlfriend that express your affectionate feelings, playful romance, and the sweet moments that make your relationship special.",
      4: "Cute relationship quotes for new couples that celebrate the butterflies, the first milestones, and the beautiful beginning of a love story filled with promise and joy.",
    },
    keywords: ["cute love quotes","adorable relationship quotes","sweet couple captions","cute romantic sayings","relationship messages","cute couple quotes","romantic captions","love sayings","heart touching love quotes","sweet romantic messages","couple relationship quotes","love captions","cute boyfriend quotes","cute girlfriend quotes"],
    seoSections: [
      { heading: "Sweet Love Quotes For Him", text: "Sweet love quotes for him capture the joy, excitement, and tenderness of loving someone special. These adorable messages make your partner smile and remind them how much they mean to you every single day." },
      { heading: "Adorable Couple Quotes", text: "Adorable couple quotes celebrate the playful, loving, and heartwarming moments that make relationships beautiful. They speak to inside jokes, stolen glances, and the simple happiness of being together." },
      { heading: "Romantic Cute Sayings", text: "Romantic cute sayings strike the perfect balance between sweet and passionate. They express love in a lighthearted yet meaningful way, making your partner feel cherished without being overly serious." },
      { heading: "Cute Relationship Captions", text: "Cute relationship captions are perfect for sharing your love story on social media. These short, charming phrases capture your happiness and let the world know how blessed you feel to have found your person." },
      { heading: "How Cute Quotes Strengthen Bonds", text: "Cute quotes strengthen bonds by creating moments of shared joy and affection. When couples exchange playful, loving words, they reinforce their connection and build a foundation of warmth and happiness together." },
      { heading: "Using Cute Quotes In Everyday Love Notes", text: "Cute quotes shine in surprise text messages, sticky notes on the mirror, or sweet good morning greetings. These small gestures of love keep romance alive and remind your partner they are on your mind." },
    ],
    faqItems: [
      { question: "What are the best cute love quotes?", answer: "The best cute love quotes are simple, heartfelt, and instantly make you smile. They capture the innocent joy of loving someone and remind couples why their relationship is so special." },
      { question: "How do I use cute love quotes in texts?", answer: "Send a cute love quote as a good morning text, a midday surprise, or a goodnight message. Pair it with a heartfelt emoji to make it even more adorable and personal." },
      { question: "What are cute couple captions for Instagram?", answer: "Cute couple captions for Instagram are short, sweet, and visually pair well with your photos. They express happiness, love, and the special bond you share with your partner." },
      { question: "Can cute quotes make my relationship stronger?", answer: "Yes, sharing cute quotes can strengthen your relationship by creating moments of shared affection and reminding both of you of the joy you find in each other." },
      { question: "What are romantic but not cheesy quotes?", answer: "Romantic but not cheesy quotes strike a balance between expressing deep feelings and keeping it light. Focus on quotes that feel authentic to your relationship and genuine in their emotion." },
      { question: "How do I make my partner smile with quotes?", answer: "Choose quotes that reflect your inside jokes, shared moments, or the things you love most about them. Personalized quotes always create the biggest smiles." },
      { question: "Are there cute quotes for new relationships?", answer: "Yes, cute quotes for new relationships celebrate the excitement of falling in love, the butterflies of early dating, and the beautiful promise of a future together." },
      { question: "What are adorable boyfriend and girlfriend quotes?", answer: "Adorable boyfriend and girlfriend quotes capture the sweetness of young love, the excitement of being together, and the simple joy of having found your perfect match." },
    ],
  },

  // --- FRIENDSHIP LOVE QUOTES ---
  {
    slug: 'friendship-love-quotes',
    importName: 'friendshipQuotes',
    importFile: 'friendshipQuotes',
    title: 'Beautiful Friendship Quotes',
    tag: 'Friendship Collection',
    heroImage: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&h=500&fit=crop',
    ogImage: 'https://www.myloveverse.com/images/friendship-og.jpg',
    description: 'Explore beautiful friendship quotes, heart touching best friend messages, emotional friendship captions, deep true friend sayings, and meaningful words for your bestie.',
    pageTitles: {
      1: "500+ Beautiful Friendship Quotes for Friends | LoveVerse",
      2: "Heart Touching Best Friend Quotes That Make You Cry | LoveVerse",
      3: "Emotional Friendship Messages for Your Bestie | LoveVerse",
      4: "Deep Friendship Quotes About True Bonds | LoveVerse",
    },
    pageDescriptions: {
      1: "Explore beautiful friendship quotes, heart touching best friend messages, emotional friendship captions, deep true friend sayings, and meaningful words for your bestie.",
      2: "Heart touching best friend quotes that express the depth of your bond, the gratitude for their presence, and the beautiful truth that some friends are truly soulmates.",
      3: "Emotional friendship messages for your bestie that celebrate the laughs, the tears, and the unwavering support that defines a friendship strong enough to last a lifetime.",
      4: "Deep friendship quotes about true bonds that honor the rare connection between souls who found each other and became chosen family, standing by each other through everything.",
    },
    keywords: ["friendship quotes","best friend quotes","friendship captions","heart touching friendship quotes","meaningful friendship sayings","bestie quotes","deep friendship messages","friendship love quotes","emotional friendship words","true friend quotes","friendship day quotes","quotes for best friends"],
    seoSections: [
      { heading: "True Friendship Quotes", text: "True friendship quotes celebrate the rare and beautiful bond between souls who choose each other. These heartfelt words honor the trust, loyalty, and unconditional love that define a friendship built to last forever." },
      { heading: "Best Friend Quotes From The Heart", text: "Best friend quotes from the heart express the gratitude you feel for having someone who knows you completely and loves you anyway. They speak to the laughter, the secrets, and the beautiful chaos of true friendship." },
      { heading: "Emotional Friendship Messages", text: "Emotional friendship messages capture the depth of a bond that goes beyond words. They honor the late-night conversations, the shoulder to cry on, and the unwavering presence of a friend who feels like home." },
      { heading: "Heart Touching Bestie Quotes", text: "Heart touching bestie quotes remind your best friend how much they mean to you. These emotional words express appreciation for their support, their honesty, and the beautiful way they make life better." },
      { heading: "How Friendship Quotes Deepen Bonds", text: "Friendship quotes deepen bonds by giving voice to feelings we often keep inside. Sharing meaningful words with your friend reinforces your connection and reminds them that their presence in your life is cherished." },
      { heading: "Using Friendship Quotes In Cards And Letters", text: "Friendship quotes shine in birthday cards, thank you notes, and surprise letters to your best friend. A carefully chosen quote can express emotions that are hard to put into your own words." },
    ],
    faqItems: [
      { question: "What are the best friendship quotes?", answer: "The best friendship quotes are genuine, emotional, and reflect the unique bond you share with your best friend. Choose quotes that celebrate your history, your connection, and your future together." },
      { question: "How do I express love for my best friend?", answer: "Express love for your best friend through words that acknowledge their importance in your life. Share memories, express gratitude, and let them know they are cherished beyond measure." },
      { question: "What are emotional friendship quotes for Instagram?", answer: "Emotional friendship quotes for Instagram pair beautifully with photos of you and your best friend. They capture your bond in a way that resonates with others and celebrates your special connection." },
      { question: "Can friendship quotes make someone cry happy tears?", answer: "Absolutely. A heartfelt friendship quote that reflects your shared journey and deep bond can move your best friend to tears of joy and gratitude." },
      { question: "What makes a friendship quote memorable?", answer: "The most memorable friendship quotes combine emotional truth with personal meaning. Quotes that reflect your unique experiences and genuine feelings will resonate deeply." },
      { question: "How do I choose the right friendship quote?", answer: "Choose a friendship quote that matches your friend's personality and your shared story. The right quote feels authentic and speaks directly to the bond you've built together." },
      { question: "What are short friendship captions?", answer: "Short friendship captions are perfect for social media posts, quick messages, or adding a meaningful touch to a simple photo. Even a few words can express deep appreciation." },
      { question: "What are deep friendship quotes?", answer: "Deep friendship quotes explore the profound connection between true friends—the trust, the understanding, and the beautiful reality that some friends are soulmates in every sense." },
    ],
  },

  // --- HEART TOUCHING LOVE QUOTES ---
  {
    slug: 'heart-touching-love-quotes',
    importName: 'heartTouchingLoveQuotes',
    importFile: 'heartTouchingLoveQuotes',
    title: 'Heart Touching Love Quotes',
    tag: 'Emotional Romantic Collection',
    heroImage: 'https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=1200&h=500&fit=crop',
    ogImage: 'https://www.myloveverse.com/images/heart-touching-og.jpg',
    description: 'Discover emotional heart touching love quotes, deep romantic feelings, unforgettable relationship words, soulful messages, and beautiful captions for couples deeply in love.',
    pageTitles: {
      1: "500+ Heart Touching Love Quotes for Couples | LoveVerse",
      2: "Deep Emotional Love Quotes That Make You Cry | LoveVerse",
      3: "Soulful Relationship Sayings for True Love | LoveVerse",
      4: "Unforgettable Love Messages for Your Soulmate | LoveVerse",
    },
    pageDescriptions: {
      1: "Discover emotional heart touching love quotes, deep romantic feelings, unforgettable relationship words, soulful messages, and beautiful captions for couples deeply in love.",
      2: "Deep emotional love quotes that make you cry with their beauty and truth. These soul-stirring words capture the profound depth of loving someone with your whole heart.",
      3: "Soulful relationship sayings for true love that express the spiritual connection between two souls destined to find each other and share a love that transcends ordinary romance.",
      4: "Unforgettable love messages for your soulmate that speak to the core of your bond—the trust, the vulnerability, and the beautiful surrender of giving your heart completely.",
    },
    keywords: ["heart touching love quotes","deep emotional love quotes","romantic emotional sayings","soul touching relationship quotes","deep love captions","emotional romantic messages","heartfelt love quotes","true love sayings","relationship feelings quotes","unforgettable love words","soulful romantic captions","deep love messages","touching relationship words"],
    seoSections: [
      { heading: "Deep Emotional Love Quotes", text: "Deep emotional love quotes reach into the soul and express feelings that ordinary words cannot capture. These profound messages speak to the vulnerability, passion, and beautiful intensity of true romantic love." },
      { heading: "Soul Touching Relationship Sayings", text: "Soul touching relationship sayings honor the spiritual connection between two people who are meant to be together. They celebrate the synchronicity, the understanding, and the peace of finding your home in another heart." },
      { heading: "Unforgettable Love Words For Soulmates", text: "Unforgettable love words for soulmates capture the magic of recognizing your other half. They speak to the moment you knew, the journey that confirmed it, and the beautiful certainty of a love destined to last." },
      { heading: "Emotional Romantic Captions", text: "Emotional romantic captions express the depth of your feelings in beautifully crafted words. Perfect for sharing your love story, these captions resonate with authenticity and touch the hearts of everyone who reads them." },
      { heading: "How Deep Words Transform Relationships", text: "Deep emotional words transform relationships by creating moments of profound connection and understanding. When couples share their innermost feelings, they build trust and intimacy that strengthens their bond." },
      { heading: "Writing Heart Touching Love Letters", text: "Heart touching love letters combine vulnerability with eloquence to create messages that are cherished forever. These words help you express the deepest corners of your heart in a way that feels authentic and timeless." },
    ],
    faqItems: [
      { question: "What are the most heart touching love quotes?", answer: "The most heart touching love quotes combine emotional depth with beautiful language. They capture the universal experience of love while feeling personally meaningful to every reader." },
      { question: "How do I express deep feelings through quotes?", answer: "Express deep feelings through quotes that reflect your authentic emotions. Choose words that resonate with your experience and share them in moments of vulnerability and connection." },
      { question: "What are soul touching relationship quotes?", answer: "Soul touching relationship quotes explore the spiritual dimension of love—the feeling of recognizing your soulmate, the peace of being truly understood, and the magic of a connection that defies explanation." },
      { question: "Can emotional quotes help couples connect?", answer: "Yes, emotional quotes help couples connect by giving words to feelings that are often left unspoken. Sharing deep quotes creates moments of intimacy and mutual understanding." },
      { question: "What makes a love quote unforgettable?", answer: "Unforgettable love quotes combine honesty, beauty, and universal truth. They capture something essential about love that resonates across time and speaks directly to the heart." },
      { question: "How do deep romantic sayings strengthen bonds?", answer: "Deep romantic sayings strengthen bonds by encouraging vulnerability and emotional expression. When partners share meaningful words, they create a foundation of trust and deep connection." },
      { question: "What are emotional captions for couple photos?", answer: "Emotional captions for couple photos express the love, joy, and gratitude you feel for your partner. They transform a simple picture into a meaningful declaration of your bond." },
      { question: "Are there quotes for true love and soulmates?", answer: "Yes, quotes for true love and soulmates celebrate the extraordinary connection between two people destined to find each other. They honor the rarity and beauty of a love that feels written in the stars." },
    ],
  },

  // --- GOOD MORNING LOVE QUOTES ---
  {
    slug: 'good-morning-love-quotes',
    importName: 'goodMorningLoveQuotes',
    importFile: 'goodMorningLoveQuotes',
    title: 'Good Morning Love Quotes',
    tag: 'Morning Romantic Collection',
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=500&fit=crop',
    ogImage: 'https://www.myloveverse.com/images/good-morning-og.jpg',
    description: 'Discover sweet good morning love quotes, romantic wake-up messages, beautiful sunrise captions, emotional morning wishes, and heartfelt words to start your partner\'s day with love.',
    pageTitles: {
      1: "500+ Good Morning Love Quotes for Couples | LoveVerse",
      2: "Sweet Good Morning Messages for Him and Her | LoveVerse",
      3: "Romantic Sunrise Quotes to Start Your Day | LoveVerse",
      4: "Cute Morning Love Notes for Your Partner | LoveVerse",
    },
    pageDescriptions: {
      1: "Discover sweet good morning love quotes, romantic wake-up messages, beautiful sunrise captions, emotional morning wishes, and heartfelt words to start your partner's day with love.",
      2: "Sweet good morning messages for him and her that make waking up feel magical. These romantic words fill the start of each day with warmth, affection, and the promise of love.",
      3: "Romantic sunrise quotes to start your day with intention and love. These beautiful messages pair perfectly with morning photos and express the joy of loving someone from the moment you wake.",
      4: "Cute morning love notes for your partner that surprise them with affection and make their day brighter from the very first moment they read your words.",
    },
    keywords: ["good morning love quotes","romantic morning quotes","sweet wake up messages","morning love captions","cute morning relationship quotes","good morning romantic sayings","heart touching morning messages","morning wishes for couples","sunrise love quotes","beautiful morning messages","morning love greetings","romantic wake up quotes"],
    seoSections: [
      { heading: "Sweet Good Morning Messages", text: "Sweet good morning messages are the perfect way to let your partner know they are the first thought on your mind. These heartfelt words create a beautiful start to the day and fill their heart with love." },
      { heading: "Romantic Wake Up Quotes", text: "Romantic wake up quotes transform an ordinary morning into a moment of connection. They express the joy of waking up to the thought of your loved one and the gratitude of having them in your life." },
      { heading: "Beautiful Sunrise Captions", text: "Beautiful sunrise captions pair the magic of a new day with the warmth of love. These poetic words capture the promise of fresh beginnings and the blessing of sharing another day with someone special." },
      { heading: "Heartfelt Morning Wishes For Couples", text: "Heartfelt morning wishes for couples strengthen your bond before the day even begins. A simple good morning message with love and intention sets a positive tone and reminds your partner they are cherished." },
      { heading: "How Morning Messages Strengthen Relationships", text: "Morning messages strengthen relationships by creating a daily ritual of connection and affection. This simple habit keeps your bond strong, even on busy days, and reminds your partner they are a priority." },
      { heading: "Morning Love Notes For Text Messages", text: "Morning love notes for text messages are quick, sweet, and incredibly meaningful. A few thoughtful words sent early in the day can make your partner feel loved, valued, and excited to start their morning." },
    ],
    faqItems: [
      { question: "What are the best good morning love quotes?", answer: "The best good morning love quotes are warm, sincere, and make your partner feel special. Choose quotes that express your love in a way that feels personal and genuine to your relationship." },
      { question: "How do I send a romantic good morning text?", answer: "Send a romantic good morning text by combining a beautiful quote with a personal message. Mention something you love about them or look forward to sharing with them that day." },
      { question: "What are sweet wake up messages for him?", answer: "Sweet wake up messages for him express your love in a way that makes him feel appreciated and desired. Keep them warm, genuine, and reflective of your unique connection." },
      { question: "What are cute morning captions for Instagram?", answer: "Cute morning captions for Instagram pair beautifully with sunrise photos or couple pictures. They express the joy of a new day and the happiness of being in love." },
      { question: "Can good morning quotes improve my relationship?", answer: "Yes, sending good morning quotes regularly creates a habit of daily affection that strengthens your emotional connection. Small consistent gestures of love have a powerful cumulative effect." },
      { question: "What are romantic sunrise quotes?", answer: "Romantic sunrise quotes capture the beauty of a new day dawning and the blessing of sharing it with someone you love. They symbolize hope, fresh starts, and endless love." },
      { question: "How do I make my partner feel special in the morning?", answer: "Make your partner feel special in the morning with a personalized message that shows you're thinking of them. Include a specific compliment or memory to make it uniquely meaningful." },
      { question: "Are there short good morning wishes for couples?", answer: "Yes, short good morning wishes are perfect for busy mornings when you still want to express your love. Even a few heartfelt words can make a significant impact on your partner's day." },
    ],
  },

  // --- LOVE PROPOSAL QUOTES ---
  {
    slug: 'love-proposal-quotes',
    importName: 'proposalQuotes',
    importFile: 'proposalQuotes',
    title: 'Love Proposal Quotes',
    tag: 'Proposal Romantic Collection',
    heroImage: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=1200&h=500&fit=crop',
    ogImage: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?w=1200&h=630&fit=crop',
    description: 'Discover beautiful love proposal quotes, romantic marriage proposal messages, emotional confessional sayings, engagement captions, and heartfelt words for the perfect proposal.',
    pageTitles: {
      1: "500+ Love Proposal Quotes for Couples | LoveVerse",
      2: "Romantic Marriage Proposal Messages | LoveVerse",
      3: "Emotional Confession Quotes for Him and Her | LoveVerse",
      4: "Beautiful Engagement Captions for Couples | LoveVerse",
    },
    pageDescriptions: {
      1: "Discover beautiful love proposal quotes, romantic marriage proposal messages, emotional confessional sayings, engagement captions, and heartfelt words for the perfect proposal.",
      2: "Romantic marriage proposal messages that capture the life-changing moment of asking the person you love to be yours forever, filled with hope, joy, and beautiful promises.",
      3: "Emotional confession quotes for him and her that help you express your deepest feelings and ask the most important question with sincerity, passion, and unforgettable romance.",
      4: "Beautiful engagement captions for couples celebrating the joyous moment when love reaches a new milestone and two hearts commit to a lifetime of togetherness.",
    },
    keywords: ["love proposal quotes","proposal messages","engagement quotes","marriage proposal sayings","romantic confession quotes","proposal captions","engagement captions","proposal romantic words","will you marry me quotes","proposal love messages","engagement love quotes","romantic proposal sayings"],
    seoSections: [
      { heading: "Romantic Proposal Quotes", text: "Romantic proposal quotes capture the life-changing moment when you decide to ask the person you love to be yours forever. These beautiful words express the hope, joy, and commitment of taking the next step together." },
      { heading: "Engagement Captions For Social Media", text: "Engagement captions for social media help you share your wonderful news with the world. These celebratory words capture your joy, your love story, and the exciting journey that lies ahead." },
      { heading: "Emotional Confession Words", text: "Emotional confession words help you express the depth of your feelings when you're ready to take the next step. They speak to the certainty in your heart and the beautiful future you envision together." },
      { heading: "Will You Marry Me Quotes", text: "Will you marry me quotes are timeless expressions of love and commitment. They capture the courage it takes to ask, the hope of a positive answer, and the beautiful life you dream of building together." },
      { heading: "How To Pop The Question With Words", text: "Popping the question with the right words can make your proposal unforgettable. Combining heartfelt quotes with your own emotions creates a moment that captures the essence of your unique love story." },
      { heading: "Planning The Perfect Proposal Speech", text: "The perfect proposal speech blends personal memories with sincere emotions. These quotes can inspire your own words and help you express the depth of your love on the most important day of your relationship." },
    ],
    faqItems: [
      { question: "What are the best love proposal quotes?", answer: "The best love proposal quotes are heartfelt, sincere, and reflect the unique love story you share. Choose words that capture your emotions and the commitment you're ready to make." },
      { question: "How do I write a proposal message?", answer: "Write a proposal message by combining personal memories with your deepest feelings. Share what you love about your partner, the moment you knew they were the one, and your hopes for your future together." },
      { question: "What are romantic engagement captions?", answer: "Romantic engagement captions celebrate your commitment in a way that feels authentic and joyful. They share your happiness with the world while honoring the intimacy of your special moment." },
      { question: "Can quotes help with marriage proposals?", answer: "Absolutely. Well-chosen quotes can inspire your proposal speech, help you articulate your feelings, and add a touch of timeless romance to one of the most important moments of your life." },
      { question: "What are emotional proposal sayings?", answer: "Emotional proposal sayings capture the vulnerability, hope, and certainty of asking someone to marry you. They honor the journey that brought you here and the beautiful future you're ready to build." },
      { question: "How do I make my proposal memorable?", answer: "Make your proposal memorable by personalizing it to your love story. Choose a meaningful location, include personal details, and speak from your heart with words that reflect your unique bond." },
      { question: "What are short proposal captions for Instagram?", answer: "Short proposal captions for Instagram let your ring photo shine while expressing your joy in a few beautiful words. Keep it simple, heartfelt, and celebratory." },
      { question: "Are there quotes for surprise proposals?", answer: "Yes, quotes for surprise proposals capture the magic of an unexpected romantic moment. They emphasize the spontaneity, excitement, and beautiful shock of a love that keeps surprising you." },
    ],
  },

  // --- MARRIAGE QUOTES ---
  {
    slug: 'marriage-quotes',
    importName: 'marriageQuotes',
    importFile: 'marriageQuotes',
    title: 'Marriage Quotes',
    tag: 'Marriage Romantic Collection',
    heroImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&h=500&fit=crop',
    ogImage: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1200&h=630&fit=crop',
    description: 'Discover timeless marriage quotes, forever love sayings, wedding captions, emotional couple messages, and beautiful words that celebrate the sacred bond of marriage.',
    pageTitles: {
      1: "500+ Marriage Quotes for Couples | LoveVerse",
      2: "Forever Love Quotes for Married Couples | LoveVerse",
      3: "Heartfelt Wedding Anniversary Messages | LoveVerse",
      4: "Deep Marriage Quotes About Lasting Love | LoveVerse",
    },
    pageDescriptions: {
      1: "Discover timeless marriage quotes, forever love sayings, wedding captions, emotional couple messages, and beautiful words that celebrate the sacred bond of marriage.",
      2: "Forever love quotes for married couples that honor commitment, celebrate partnership, and express the beautiful truth that true love only grows stronger with time.",
      3: "Heartfelt wedding anniversary messages that celebrate the milestones, the memories, and the deepening love that comes from a lifetime of choosing each other every single day.",
      4: "Deep marriage quotes about lasting love that explore the beauty of growing old together, the wisdom gained through years of partnership, and the sacred bond that holds two souls as one.",
    },
    keywords: ["marriage quotes","forever love quotes","wedding captions","married couple quotes","romantic marriage sayings","husband and wife quotes","marriage captions","love and marriage quotes","wedding love quotes","timeless marriage sayings","commitment quotes","forever together quotes","marriage blessings"],
    seoSections: [
      { heading: "Beautiful Wedding Captions", text: "Beautiful wedding captions celebrate the joy and romance of your special day. These heartfelt words capture the magic of your wedding and express the depth of your commitment in a way that feels timeless and true." },
      { heading: "Forever Love Sayings", text: "Forever love sayings honor the eternal bond of marriage and the beautiful commitment to a lifetime together. They speak to the promises made, the life built, and the love that grows deeper with every passing year." },
      { heading: "Marriage Quotes About Commitment", text: "Marriage quotes about commitment celebrate the choice to love someone through every season of life. They honor the dedication, the growth, and the beautiful resilience of a love that refuses to give up." },
      { heading: "Husband And Wife Quotes", text: "Husband and wife quotes capture the unique beauty of a married partnership. They celebrate the friendship, the romance, and the sacred bond between two people who have chosen to walk through life as one." },
      { heading: "How Marriage Quotes Inspire Couples", text: "Marriage quotes inspire couples by reminding them of the beauty of their commitment. In challenging times, these words offer perspective, hope, and the reassurance that every marriage is a journey worth taking." },
      { heading: "Using Marriage Quotes In Vows And Speeches", text: "Marriage quotes are perfect for wedding vows, anniversary speeches, and love letters. They add elegance and depth to your words, helping you express feelings that come straight from the heart." },
    ],
    faqItems: [
      { question: "What are the best marriage quotes?", answer: "The best marriage quotes are timeless, heartfelt, and reflect the beauty of a committed partnership. Choose quotes that honor your journey and celebrate the love you continue to build together." },
      { question: "How do I express love through marriage quotes?", answer: "Express love through marriage quotes by choosing words that reflect your unique relationship. Whether it's gratitude, admiration, or playful affection, the right quote captures your feelings beautifully." },
      { question: "What are romantic wedding captions?", answer: "Romantic wedding captions celebrate your special day with words that are as beautiful as your memories. They capture the joy, the tears, and the overwhelming love of your wedding celebration." },
      { question: "Can marriage quotes strengthen a relationship?", answer: "Yes, sharing marriage quotes can strengthen a relationship by reminding couples of their commitment and the beauty of their bond. Meaningful words inspire appreciation and deepen emotional connection." },
      { question: "What are forever together quotes?", answer: "Forever together quotes celebrate your commitment to a lifetime of love and partnership. They honor the vows you made and the beautiful future you continue to build hand in hand." },
      { question: "How do I use marriage quotes in anniversary cards?", answer: "Use marriage quotes in anniversary cards to express your feelings with elegance and depth. Pair a meaningful quote with your own words to create a message that touches your partner's heart." },
      { question: "What are short marriage captions for Instagram?", answer: "Short marriage captions for Instagram are perfect for sharing wedding photos or anniversary celebrations. They express your love in a concise, beautiful way that resonates with your followers." },
      { question: "Are there quotes for husband and wife?", answer: "Yes, quotes for husband and wife celebrate the beautiful partnership of marriage. They honor the roles, the love, and the sacred bond between two people committed to a lifetime together." },
    ],
  },

  // --- FUNNY ANNIVERSARY QUOTES ---
  {
    slug: 'funny-anniversary-quotes',
    importName: 'funnyAnniversaryQuotes',
    importFile: 'funnyAnniversaryQuotes',
    title: 'Funny Anniversary Quotes',
    tag: 'Humorous Collection',
    heroImage: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&h=500&fit=crop',
    ogImage: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200&h=630&fit=crop',
    description: 'Discover funny anniversary quotes, hilarious marriage sayings, humorous couple captions, witty love messages, and playful anniversary wishes to make your partner smile and laugh.',
    pageTitles: {
      1: "500+ Funny Anniversary Quotes for Couples | LoveVerse",
      2: "Hilarious Marriage Sayings for Him and Her | LoveVerse",
      3: "Witty Love Messages for Anniversaries | LoveVerse",
      4: "Playful Couple Captions for Celebration | LoveVerse",
    },
    pageDescriptions: {
      1: "Discover funny anniversary quotes, hilarious marriage sayings, humorous couple captions, witty love messages, and playful anniversary wishes to make your partner smile and laugh.",
      2: "Hilarious marriage sayings that celebrate the joy of growing old together with humor, laughter, and the beautiful realization that your partner is still your favorite person to annoy.",
      3: "Witty love messages for anniversaries that prove romance and humor are the perfect couple. These clever words celebrate your bond with laughter and show that love is always better with a smile.",
      4: "Playful couple captions for celebration that capture the fun side of your relationship. Perfect for social media, these lighthearted words share your joy with the world.",
    },
    keywords: ["funny anniversary quotes","hilarious marriage sayings","humorous couple captions","witty anniversary messages","playful love quotes","funny marriage quotes","anniversary jokes","funny couple captions","silly love sayings","comedy relationship quotes","funny husband wife quotes","anniversary humor"],
    seoSections: [
      { heading: "Funny Marriage Quotes", text: "Funny marriage quotes celebrate the beautiful chaos of sharing your life with someone who knows all your quirks and loves you anyway. These humorous words capture the joy, laughter, and delightful imperfections of married life." },
      { heading: "Hilarious Couple Captions", text: "Hilarious couple captions are perfect for sharing your fun side on social media. These witty phrases celebrate the inside jokes, the playful teasing, and the laughter that makes your relationship truly special." },
      { heading: "Witty Anniversary Wishes", text: "Witty anniversary wishes prove that humor and romance go hand in hand. These clever messages make your partner smile while expressing your love in a refreshingly honest and entertaining way." },
      { heading: "Playful Love Messages", text: "Playful love messages keep the spark alive by reminding your partner that love doesn't have to be serious all the time. A little humor goes a long way in creating a joyful and lasting relationship." },
      { heading: "How Humor Strengthens Marriages", text: "Humor strengthens marriages by creating resilience, reducing conflict, and building a foundation of shared joy. Couples who laugh together navigate challenges more easily and enjoy a deeper, more fulfilling bond." },
      { heading: "Using Funny Quotes In Anniversary Cards", text: "Funny quotes add a personal and joyful touch to anniversary cards. They show your partner that you don't take yourselves too seriously and that your love is filled with laughter as well as romance." },
    ],
    faqItems: [
      { question: "What are the best funny anniversary quotes?", answer: "The best funny anniversary quotes are witty, relatable, and capture the humorous side of long-term relationships. They celebrate the joy of growing old together with laughter and love." },
      { question: "How do I use funny quotes for anniversary?", answer: "Use funny anniversary quotes in cards, social media posts, or as part of your anniversary speech. They add a lighthearted touch to your celebration and show your partner you can laugh together." },
      { question: "What are hilarious marriage captions for Instagram?", answer: "Hilarious marriage captions for Instagram pair perfectly with fun couple photos. They share your joy with humor and let your followers see the playful side of your relationship." },
      { question: "Can humor improve a marriage?", answer: "Yes, humor improves marriage by reducing stress, increasing connection, and creating positive shared experiences. Couples who laugh together tend to have stronger and more resilient relationships." },
      { question: "What are witty anniversary wishes?", answer: "Witty anniversary wishes balance humor with heart. They acknowledge the challenges of marriage while celebrating the joy of facing them together with laughter and love." },
      { question: "How do I write a funny anniversary message?", answer: "Write a funny anniversary message by reflecting on shared experiences, inside jokes, and the amusing realities of your life together. Keep it loving, lighthearted, and authentic to your relationship." },
      { question: "What are playful couple quotes?", answer: "Playful couple quotes celebrate the fun, adventurous side of your relationship. They capture the laughter, the teasing, and the joy of having a partner who is also your best friend." },
      { question: "Are there funny quotes for husband and wife?", answer: "Yes, funny quotes for husband and wife celebrate the humor found in everyday married life. From navigating chores to sharing space, these quotes find the laughter in every situation." },
    ],
  },

  // --- INSTAGRAM ANNIVERSARY CAPTIONS ---
  {
    slug: 'instagram-anniversary-captions',
    importName: 'instagramAnniversaryCaptions',
    importFile: 'instagramAnniversaryCaptions',
    title: 'Instagram Anniversary Captions',
    tag: 'Social Media Collection',
    heroImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&h=500&fit=crop',
    ogImage: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&h=630&fit=crop',
    description: 'Discover Instagram anniversary captions, social media love quotes, hashtag-ready romantic messages, couple captions for Instagram, and beautiful anniversary posts for your feed.',
    pageTitles: {
      1: "500+ Instagram Anniversary Captions | LoveVerse",
      2: "Social Media Love Quotes for Couples | LoveVerse",
      3: "Hashtag-Ready Anniversary Captions | LoveVerse",
      4: "Romantic Instagram Posts for Anniversary | LoveVerse",
    },
    pageDescriptions: {
      1: "Discover Instagram anniversary captions, social media love quotes, hashtag-ready romantic messages, couple captions for Instagram, and beautiful anniversary posts for your feed.",
      2: "Social media love quotes for couples that pair perfectly with your anniversary photos and express your joy in a way that resonates with your followers and celebrates your love.",
      3: "Hashtag-ready anniversary captions designed to increase engagement while sharing your beautiful love story. These captions combine romance with social media savvy for the perfect post.",
      4: "Romantic Instagram posts for anniversary celebrations that capture your love story in words as beautiful as your photos together.",
    },
    keywords: ["Instagram anniversary captions","anniversary captions for Instagram","social media love quotes","couple captions for Instagram","romantic Instagram posts","anniversary hashtags","love captions for Instagram","anniversary photo captions","couple anniversary posts","romantic social media captions","Instagram love messages","anniversary Instagram captions"],
    seoSections: [
      { heading: "Best Anniversary Captions For Instagram", text: "Best anniversary captions for Instagram help you share your love story with style and elegance. These carefully crafted words pair beautifully with your photos and express the depth of your celebration." },
      { heading: "Romantic Social Media Love Quotes", text: "Romantic social media love quotes let the world witness your beautiful bond. These captions are designed to resonate with your followers while honoring the intimate joy of your anniversary celebration." },
      { heading: "Couple Captions With Hashtags", text: "Couple captions with hashtags increase your post's reach while celebrating your love. Strategic hashtags combined with heartfelt words create the perfect anniversary post for maximum engagement and meaning." },
      { heading: "Short Anniversary Posts For Instagram", text: "Short anniversary posts for Instagram prove that you don't need many words to express deep love. A concise, beautiful caption paired with your favorite photo creates a timeless memory." },
      { heading: "How To Choose The Perfect Anniversary Caption", text: "Choosing the perfect anniversary caption depends on your relationship style, the photo you're sharing, and the emotion you want to convey. The best captions feel authentic and reflect your unique bond." },
      { heading: "Anniversary Caption Ideas For Every Couple", text: "Whether you're romantic, funny, or sentimental, there's an anniversary caption that fits your style. These diverse options help every couple find the perfect words for their celebration." },
    ],
    faqItems: [
      { question: "What are the best Instagram anniversary captions?", answer: "The best Instagram anniversary captions are heartfelt, visually complementary, and express your unique love story in a way that resonates with your followers and celebrates your bond." },
      { question: "How do I write an anniversary caption?", answer: "Write an anniversary caption by reflecting on your journey, expressing gratitude for your partner, and choosing words that capture the emotion of your celebration in an authentic way." },
      { question: "What are popular anniversary hashtags?", answer: "Popular anniversary hashtags include #AnniversaryGoals, #CoupleGoals, #LoveAnniversary, #MarriageMilestones, #ForeverLove, #AnniversaryCelebration, and #CoupleLove." },
      { question: "Can captions make my anniversary post more engaging?", answer: "Yes, well-written captions with relevant hashtags significantly increase engagement by making your post more relatable, searchable, and shareable among your followers." },
      { question: "What are short anniversary quotes for Instagram?", answer: "Short anniversary quotes for Instagram are perfect for minimalistic posts. They deliver maximum emotion in just a few words, letting your photos take center stage." },
      { question: "How do I choose the right caption for my photo?", answer: "Choose a caption that matches the mood of your photo and the message you want to convey. Consider whether your post is romantic, funny, sentimental, or celebratory." },
      { question: "What are romantic captions for couple photos?", answer: "Romantic captions for couple photos express the love, joy, and gratitude you feel for your partner. They transform a simple picture into a meaningful celebration of your bond." },
      { question: "Are there captions for milestone anniversaries?", answer: "Yes, milestone anniversaries deserve special captions that honor the significance of the occasion—whether it's your 1st, 10th, 25th, or 50th year together." },
    ],
  },

  // --- INSTAGRAM CAPTIONS (general) ---
  {
    slug: 'instagram-captions',
    importName: 'instagramCaptions',
    importFile: 'instagramCaptions',
    title: 'Instagram Captions',
    tag: 'Social Media Collection',
    heroImage: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=1200&h=500&fit=crop',
    ogImage: 'https://images.unsplash.com/photo-1552058544-f2b08422138a?w=1200&h=630&fit=crop',
    description: 'Discover Instagram captions for love, romantic social media quotes, beautiful couple captions, hashtag-ready love messages, and stunning caption ideas for your posts.',
    pageTitles: {
      1: "500+ Romantic Instagram Captions | LoveVerse",
      2: "Instagram Love Quotes for Couples | LoveVerse",
      3: "Hashtag-Ready Couple Captions | LoveVerse",
      4: "Beautiful Instagram Posts About Love | LoveVerse",
    },
    pageDescriptions: {
      1: "Discover Instagram captions for love, romantic social media quotes, beautiful couple captions, hashtag-ready love messages, and stunning caption ideas for your posts.",
      2: "Instagram love quotes for couples that capture the beauty of your relationship and pair perfectly with your most cherished photos together.",
      3: "Hashtag-ready couple captions designed to boost your social media presence while celebrating your unique love story in an authentic and engaging way.",
      4: "Beautiful Instagram posts about love that express your feelings with elegance and style. Perfect for sharing your happiest moments with the world.",
    },
    keywords: ["Instagram captions","love captions for Instagram","romantic Instagram quotes","couple captions","Instagram love messages","social media love captions","romantic captions for Instagram","Instagram couple quotes","love Instagram posts","Instagram romance captions","Insta captions for couples","relationship Instagram captions"],
    seoSections: [
      { heading: "Romantic Instagram Love Captions", text: "Romantic Instagram love captions transform your photos into beautiful love stories. These carefully chosen words add depth and emotion to your posts, making every shared moment even more meaningful." },
      { heading: "Couple Captions For Social Media", text: "Couple captions for social media celebrate your relationship in a way that feels both personal and relatable. They capture your unique bond while inspiring others with your beautiful love story." },
      { heading: "Hashtag-Ready Love Messages", text: "Hashtag-ready love messages combine romance with social media strategy. These captions are designed to be discoverable, engaging, and shareable while expressing the depth of your feelings." },
      { heading: "Short And Sweet Instagram Quotes", text: "Short and sweet Instagram quotes prove that brevity can be beautiful. A few carefully chosen words can express more than paragraphs, letting your photos shine while your message resonates." },
      { heading: "How Captions Enhance Your Love Posts", text: "Captions enhance your love posts by providing context, emotion, and personality to your photos. The right words turn a simple image into a treasured memory that tells your unique story." },
      { heading: "Choosing The Perfect Couple Caption", text: "Choosing the perfect couple caption means finding words that reflect your relationship's authentic energy—whether that's romantic, playful, adventurous, or beautifully ordinary." },
    ],
    faqItems: [
      { question: "What are the best Instagram captions for couples?", answer: "The best Instagram captions for couples are authentic, emotional, and pair beautifully with your photos. Choose words that reflect your unique relationship and the joy you share." },
      { question: "How do I write a love caption for Instagram?", answer: "Write a love caption by focusing on genuine emotions, including personal details, and keeping your tone authentic. The most engaging captions feel real and relatable to your audience." },
      { question: "What are popular hashtags for couple photos?", answer: "Popular hashtags for couple photos include #CoupleGoals, #RelationshipGoals, #LoveWins, #CoupleOfTheDay, #TrueLove, #BetterTogether, and #CouplePhotography." },
      { question: "Can Instagram captions strengthen my relationship?", answer: "While captions themselves don't replace real connection, publicly celebrating your partner can make them feel valued and appreciated. It's a small gesture that contributes to a positive dynamic." },
      { question: "What are romantic Instagram quotes?", answer: "Romantic Instagram quotes are short, beautiful expressions of love that capture the essence of your feelings. They're designed to resonate emotionally and complement your visual content." },
      { question: "How do I choose the right hashtags?", answer: "Choose hashtags that are relevant to your post, popular enough to be discoverable, and specific enough to connect with your target audience. Mix broad and niche hashtags for best results." },
      { question: "What are short love captions for Instagram?", answer: "Short love captions deliver maximum emotion in minimal words. They're perfect for letting your photos speak while adding a touch of romance to your post." },
      { question: "Are there captions for new relationships on Instagram?", answer: "Yes, captions for new relationships capture the excitement, butterflies, and beautiful uncertainty of falling in love. They celebrate the beginning of a beautiful journey together." },
    ],
  },
];

// ===== GENERATE PAGE FUNCTION =====

function generatePage(collection) {
  const {
    slug, importName, importFile, title, tag, heroImage, ogImage,
    description, pageTitles, pageDescriptions, keywords, seoSections, faqItems
  } = collection;

  const pageTitlesStr = JSON.stringify(pageTitles);
  const pageDescsStr = JSON.stringify(pageDescriptions);
  const keywordsStr = JSON.stringify(keywords);
  const seoStr = JSON.stringify(seoSections);
  const faqStr = JSON.stringify(faqItems);

  // Determine import path
  const importPath = slug === importFile ? `../${importFile}` : `../${importFile}`;

  // Build related collections - each collection shows the other 12
  const allCollections = [
    { title: "Anniversary Quotes", label: "Romantic Collection", href: "/quotes/anniversary-quotes/1", desc: "Celebrate relationship milestones, forever moments and romantic memories with the most beautiful anniversary quotes." },
    { title: "Quotes For Wife", label: "Wife Collection", href: "/quotes/quotes-for-wife/1", desc: "Romantic quotes for wife, heartfelt love messages, and emotional husband to wife sayings." },
    { title: "Quotes For Husband", label: "Husband Collection", href: "/quotes/quotes-for-husband/1", desc: "Romantic quotes for husband, appreciation messages, and deep love words from wife to husband." },
    { title: "Cute Love Quotes", label: "Cute Collection", href: "/quotes/cute-love-quotes/1", desc: "Adorable cute love quotes, sweet couple messages, and romantic relationship captions." },
    { title: "Heart Touching Quotes", label: "Emotional Collection", href: "/quotes/heart-touching-love-quotes/1", desc: "Deep emotional love messages, soulmate feelings, forever-love words and heartfelt romantic quotes." },
    { title: "Love Proposal Quotes", label: "Proposal Collection", href: "/quotes/love-proposal-quotes/1", desc: "Beautiful proposal quotes, romantic confession lines, and emotional words for unforgettable moments." },
    { title: "Long Distance Quotes", label: "Distance Collection", href: "/quotes/long-distance-love-quotes/1", desc: "Emotional long-distance relationship quotes, missing-you captions and soulmate connection messages." },
    { title: "Good Morning Quotes", label: "Morning Collection", href: "/quotes/good-morning-love-quotes/1", desc: "Sweet good morning love quotes, romantic sunrise wishes and heartfelt morning captions." },
    { title: "Marriage Quotes", label: "Forever Collection", href: "/quotes/marriage-quotes/1", desc: "Timeless marriage quotes, forever-love sayings, wedding captions and emotional couple messages." },
    { title: "Sad Love Quotes", label: "Heartfelt Collection", href: "/quotes/sad-love-quotes/1", desc: "Sad love quotes, heartbreak messages, emotional missing someone sayings and healing words." },
    { title: "Funny Anniversary Quotes", label: "Humorous Collection", href: "/quotes/funny-anniversary-quotes/1", desc: "Funny anniversary quotes, hilarious marriage sayings and witty couple captions." },
    { title: "Friendship Quotes", label: "Friendship Collection", href: "/quotes/friendship-love-quotes/1", desc: "Beautiful friendship quotes, heart touching best friend messages and emotional bestie sayings." },
  ];

  // Filter out the current collection from related links
  const relatedLinks = allCollections.filter(c => 
    c.href.split('/')[2] !== slug && c.href.split('/')[2] !== `/${slug}`
  ).slice(0, 6);

  const relatedLinksStr = JSON.stringify(relatedLinks);

  const siteLinks = [
    { title: "Proposal Ideas", href: "/proposal-ideas", desc: "Romantic proposal inspiration, surprise ideas, engagement plans and luxury proposal moments." },
    { title: "Travel Destinations", href: "/travel", desc: "Romantic getaways, honeymoon guides, proposal destinations and unforgettable travel experiences." },
    { title: "Love Stories", href: "/love-stories", desc: "True love stories, soulmate journeys, romantic memories and emotional relationship reads." },
    { title: "Love Games", href: "/love-games", desc: "Couple quizzes, love challenges and playful activities to deepen your bond." },
  ];
  const siteLinksStr = JSON.stringify(siteLinks);

  const heroImageUrl = heroImage;
  const ogImageUrl = ogImage;
  const pageTitleClean = title;
  const titleTag = tag;
  const descriptionText = description;

  return `import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { QuoteCollectionPage } from "@/components/quotes/QuoteCollectionPage";
import { ${importName} } from "${importPath}";

const QUOTES_PER_PAGE = 40;

const pageTitles: Record<number, string> = ${pageTitlesStr};

const pageDescriptions: Record<number, string> = ${pageDescsStr};

const seoSections = ${seoStr};

const faqItems = ${faqStr};

export async function generateStaticParams() {
  const totalPages = Math.ceil(${importName}.length / QUOTES_PER_PAGE);
  if (totalPages <= 0) return [{ page: "1" }];
  return Array.from({ length: totalPages }, (_, i) => ({ page: String(i + 1) }));
}

export async function generateMetadata({ params }: { params: Promise<{ page: string }> }): Promise<Metadata> {
  const { page } = await params;
  const currentPage = Number(page);
  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const quotesPreview = ${importName}.slice(start, start + 3).join(" • ");
  const pageUrl = \`https://www.myloveverse.com/quotes/${slug}/\${page}\`;
  const title = pageTitles[currentPage] ?? \`${title} - Page \${currentPage} | LoveVerse\`;
  const description = pageDescriptions[currentPage] ?? \`Discover beautiful ${title.toLowerCase()}, romantic messages, and heartfelt wishes. Page \${currentPage} of our collection. Featuring quotes like: \${quotesPreview}\`;

  return {
    title,
    description,
    keywords: ${keywordsStr},
    alternates: { canonical: pageUrl },
    robots: { index: true, follow: true },
    openGraph: { title, description, url: pageUrl, siteName: "LoveVerse", images: [{ url: "${ogImageUrl}", width: 1200, height: 630, alt: "${title} by LoveVerse" }], locale: "en_US", type: "article" },
    twitter: { card: "summary_large_image", title, description, images: ["${ogImageUrl}"] },
  };
}

export default async function QuotesPage({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const currentPage = Number(page);
  if (isNaN(currentPage) || currentPage < 1) notFound();

  const start = (currentPage - 1) * QUOTES_PER_PAGE;
  const end = start + QUOTES_PER_PAGE;
  const quotes = ${importName}.slice(start, end);
  const totalPages = Math.ceil(${importName}.length / QUOTES_PER_PAGE);
  const pageUrl = \`https://www.myloveverse.com/quotes/${slug}/\${page}\`;

  if (quotes.length === 0) notFound();

  const relatedCollections = ${relatedLinksStr};
  const siteLinks = ${siteLinksStr};

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "500+ ${title}",
          description: "${descriptionText}",
          url: pageUrl,
          publisher: { "@type": "Organization", name: "LoveVerse", url: "https://www.myloveverse.com" },
        }),
      }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myloveverse.com" },
            { "@type": "ListItem", position: 2, name: "Quotes", item: "https://www.myloveverse.com/quotes" },
            { "@type": "ListItem", position: 3, name: "${title}", item: pageUrl },
          ],
        }),
      }} />

      <div className="relative overflow-hidden bg-[#FAF8F5]">
        <QuoteCollectionPage
          title="${title}"
          description="${descriptionText}"
          tag="${tag}"
          quotes={quotes}
          currentPage={currentPage}
          totalPages={totalPages}
          routeBase="/quotes/${slug}"
          isFirstPage={currentPage === 1}
          heroImage="${heroImageUrl}"
          seoSections={seoSections}
          faqItems={faqItems}
          pageKeywords={${keywordsStr}}
        />

        {/* RELATED COLLECTIONS */}
        <section className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20 lg:py-28 overflow-hidden">
          <div className="relative z-10 px-1">
            {/* Section Header */}
            <div className="text-center max-w-6xl mx-auto mb-24">
              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/80 backdrop-blur border border-[#D4AF37]/20 shadow-sm text-[#6B7280] text-sm font-medium tracking-[0.15em] uppercase mb-8">
                ♡ More Romantic Collections
              </div>
              <h2 className="text-[32px] sm:text-[48px] md:text-[64px] lg:text-[78px] leading-[1] tracking-[-0.04em] font-serif text-[#1B1B1B] text-center">
                Explore More Love Quotes
              </h2>
              <p className="mt-6 text-[15px] sm:text-[18px] md:text-[22px] text-[#6B7280] leading-[1.8] max-w-4xl mx-auto font-light">
                Discover emotional soulmate messages, deep romantic feelings,
                heartfelt captions, forever-love sayings, and timeless words
                written for couples deeply in love.
              </p>
            </div>

            {/* Collection Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
              {relatedCollections.map((item) => (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group relative rounded-[24px] sm:rounded-[32px] border border-white/40 bg-white/70 backdrop-blur-2xl p-6 sm:p-8 lg:p-10 h-full flex flex-col shadow-sm hover:shadow-lg transition-all duration-700 hover:-translate-y-2"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/30 via-[#FAF8F5] to-[#FAF8F5]/20 opacity-0 group-hover:opacity-100 transition duration-700" />
                  <div className="absolute inset-0 rounded-[38px] border border-[#D4AF37]/20 opacity-0 group-hover:opacity-100 transition duration-700" />
                  <div className="absolute -top-20 -right-20 w-52 h-52 bg-[#D4AF37]/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition duration-700" />
                  <div className="relative z-10 px-1">
                    <div className="inline-flex items-center rounded-full px-5 py-1.5 bg-white/80 backdrop-blur border border-[#D4AF37]/20 text-[#6B7280] text-[10px] sm:text-xs font-medium uppercase tracking-[0.15em] mb-5 ml-1">
                      {item.label}
                    </div>
                    <h3 className="text-[24px] sm:text-[28px] lg:text-[32px] leading-[1.15] tracking-[-0.03em] font-serif text-[#1B1B1B] group-hover:text-[#D4AF37] transition">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-[14px] sm:text-[15px] lg:text-[16px] leading-[1.8] text-[#6B7280] flex-grow font-light">
                      {item.desc}
                    </p>
                    <div className="mt-6 inline-flex items-center gap-2 text-[#D4AF37] font-medium text-sm sm:text-base group-hover:gap-4 transition-all duration-300">
                      Explore Collection
                      <span>→</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* INTERNAL SITE LINKS */}
            <div className="mt-20 rounded-[32px] border border-[#D4AF37]/10 bg-white/90 p-8 sm:p-10 lg:p-12 shadow-sm">
              <div className="max-w-6xl mx-auto">
                <div className="text-center mb-10">
                  <p className="text-[#6B7280] uppercase tracking-[0.2em] text-xs font-medium mb-4">
                    Discover More LoveVerse Sections
                  </p>
                  <h3 className="text-3xl sm:text-4xl font-serif font-medium text-[#1B1B1B]">
                    Explore other ways to celebrate love across the site
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  {siteLinks.map((item) => (
                    <Link
                      key={item.title}
                      href={item.href}
                      className="group rounded-3xl border border-[#EDE8E2] bg-[#FAF8F5] p-6 hover:bg-white transition duration-300"
                    >
                      <h4 className="text-xl sm:text-2xl font-serif font-medium text-[#1B1B1B] mb-3 group-hover:text-[#D4AF37] transition">
                        {item.title}
                      </h4>
                      <p className="text-sm sm:text-base leading-7 text-[#6B7280] font-light">
                        {item.desc}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-2 text-[#D4AF37] font-medium">
                        Visit {item.title}
                        <span>→</span>
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
`;
}

// ===== WRITE ALL FILES =====

let successCount = 0;
let errorCount = 0;

collections.forEach((collection) => {
  const filePath = path.join(QUOTES_DIR, collection.slug, '[page]', 'page.tsx');
  const content = generatePage(collection);
  
  try {
    // Ensure directory exists
    const dir = path.dirname(filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✓ ${collection.slug}/[page]/page.tsx — UPGRADED`);
    successCount++;
  } catch (err) {
    console.error(`✗ ${collection.slug}/[page]/page.tsx — ERROR: ${err.message}`);
    errorCount++;
  }
});

console.log(`\nDone! ${successCount} files upgraded successfully. ${errorCount > 0 ? `${errorCount} errors.` : ''}`);