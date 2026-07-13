import Link from "next/link";
import Image from "next/image";
import { SmartImage } from "@/components/ui/SmartImage";
import { loveLetterCategories } from "@/data/loveLetters";
import {
  Heart,
  Clock3,
  Gift,
  ArrowRight,
  Star,
  Wand2,
  Users,
  Gem,
  Flower2,
  Moon,
  Sun,
  Globe,
  Frown,
  HeartHandshake,
  Infinity,
  ChevronDown,
  TrendingUp,
  Quote,
  Sparkles,
  MessageSquareHeart,
  BookOpen,
  Feather,
  ScrollText,
  PenLine,
  BookMarked,
  Lightbulb,
  FileText,
  CheckCircle2,
  Shield,
  Award,
  PenTool,
  HeartPulse,
  BookmarkCheck,
  Newspaper,
  CalendarDays,
  type LucideIcon,
} from "lucide-react";

const today = new Date();
const isoDate = today.toISOString().split("T")[0];
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const updatedDate = `${months[today.getMonth()]} ${today.getDate()}, ${today.getFullYear()}`;

export const metadata = {
  title: "The Ultimate Guide To Love Letters (2026) | Romantic Letter Examples, Templates & Messages",
  description:
    "Discover the complete guide to love letters — from history and psychology to how-to guides, templates, examples, and expert tips. Explore 400+ romantic letters, heartfelt messages, love notes, and relationship letters for every occasion. Reviewed by relationship experts.",
  keywords: [
    "love letters",
    "romantic letter",
    "heartfelt letter",
    "emotional letter",
    "relationship letter",
    "letter examples",
    "love note",
    "love message",
    "relationship message",
    "romantic message",
    "love confession",
    "proposal message",
    "marriage proposal letter",
    "anniversary message",
    "deep emotional letter",
    "cute love message",
    "love paragraph",
    "long romantic message",
    "how to write a love letter",
    "love letter examples",
    "love letter templates",
    "love letter guide",
    "LoveVerse",
  ],
  alternates: {
    canonical: "https://myloveverse.com/love-letters",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "The Ultimate Guide To Love Letters (2026) | Romantic Letter Examples, Templates & Messages",
    description:
      "Discover the complete guide to love letters — from history and psychology to how-to guides, templates, examples, and expert tips. 400+ romantic letters for every occasion. Reviewed by relationship experts.",
    url: "https://myloveverse.com/love-letters",
    siteName: "LoveVerse",
    type: "website",
    images: ["https://myloveverse.com/og/love-letters.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Ultimate Guide To Love Letters (2026) | Romantic Letter Examples & Templates",
    description:
      "Complete guide to love letters — history, psychology, how-to guides, templates & 400+ examples. Expert-reviewed.",
    images: ["https://myloveverse.com/og/love-letters.jpg"],
  },
};

const categories = loveLetterCategories;

const featuredCollections = [
  {
    title: "For The Hopeless Romantic",
    slug: "romantic-love-letters",
    href: "/love-letters/romantic-love-letters",
  },
  {
    title: "For Milestone Moments",
    slug: "anniversary-love-letters",
    href: "/love-letters/anniversary-love-letters",
  },
  {
    title: "When Miles Separate Hearts",
    slug: "long-distance-love-letters",
    href: "/love-letters/long-distance-love-letters",
  },
];

const trendingLetters = [
  {
    number: "#01",
    title: "Letter To My Girlfriend",
    badge: "Editor's Pick",
    href: "/love-letters/love-letters-for-girlfriend",
  },
  {
    number: "#02",
    title: "Anniversary Letter",
    badge: "Most Shared",
    href: "/love-letters/anniversary-love-letters",
  },
  {
    number: "#03",
    title: "Long Distance Letter",
    badge: "Reader Favorite",
    href: "/love-letters/long-distance-love-letters",
  },
  {
    number: "#04",
    title: "Good Morning Letter",
    badge: "Popular",
    href: "/love-letters/good-morning-love-letters",
  },
];

const popularLetters = [
  {
    number: "01",
    title: "Letter To My Girlfriend",
    readTime: "4 min read",
    excerpt: "A heartfelt romantic letter expressing your deepest feelings for the one who makes your world brighter.",
    href: "/love-letters/love-letters-for-girlfriend",
  },
  {
    number: "02",
    title: "Missing You Letter",
    readTime: "3 min read",
    excerpt: "When distance makes the heart ache, let these emotional words bridge the miles between you.",
    href: "/love-letters/missing-you-love-letters",
  },
  {
    number: "03",
    title: "Anniversary Letter",
    readTime: "5 min read",
    excerpt: "Celebrate your journey together with words that capture the beauty of your love story.",
    href: "/love-letters/anniversary-love-letters",
  },
  {
    number: "04",
    title: "Good Morning Letter",
    readTime: "2 min read",
    excerpt: "Start their day with warmth and love — a beautiful morning love message from the heart.",
    href: "/love-letters/good-morning-love-letters",
  },
  {
    number: "05",
    title: "Long Distance Love Letter",
    readTime: "4 min read",
    excerpt: "Love that knows no distance — powerful relationship words for the one who's far but always close in heart.",
    href: "/love-letters/long-distance-love-letters",
  },
];

const categoryNavigator = [
  { icon: Heart, label: "Romantic", href: "/love-letters/romantic-love-letters" },
  { icon: Globe, label: "Long Distance", href: "/love-letters/long-distance-love-letters" },
  { icon: Gift, label: "Anniversary", href: "/love-letters/anniversary-love-letters" },
  { icon: HeartHandshake, label: "Apology", href: "/love-letters/apology-love-letters" },
  { icon: Gem, label: "Marriage", href: "/love-letters/love-letters-for-wife" },
  { icon: Star, label: "Birthday", href: "/love-letters/birthday-love-letters" },
  { icon: Infinity, label: "Deep Love", href: "/love-letters/deep-love-letters" },
  { icon: Sun, label: "Morning", href: "/love-letters/good-morning-love-letters" },
  { icon: Moon, label: "Night", href: "/love-letters/good-night-love-letters" },
];

const minimalCategories = [
  { slug: "romantic-love-letters", icon: Heart, label: "Romantic", href: "/love-letters/romantic-love-letters" },
  { slug: "anniversary-love-letters", icon: Gift, label: "Anniversary", href: "/love-letters/anniversary-love-letters" },
  { slug: "birthday-love-letters", icon: Star, label: "Birthday", href: "/love-letters/birthday-love-letters" },
  { slug: "proposal-love-letters", icon: Gem, label: "Proposal", href: "/love-letters/proposal-love-letters" },
  { slug: "long-distance-love-letters", icon: Globe, label: "Long Distance", href: "/love-letters/long-distance-love-letters" },
  { slug: "missing-you-love-letters", icon: Frown, label: "Missing You", href: "/love-letters/missing-you-love-letters" },
  { slug: "apology-love-letters", icon: HeartHandshake, label: "Apology", href: "/love-letters/apology-love-letters" },
  { slug: "deep-love-letters", icon: Infinity, label: "Deep Love", href: "/love-letters/deep-love-letters" },
];

const editorNotes = [
  {
    heading: "Editor's Note: The Power Of A Handwritten Letter",
    content: "In an age of instant messages and fleeting digital communication, a handwritten love letter stands as one of the most powerful gestures you can make. It requires time, thought, and vulnerability — three ingredients that modern romance often lacks. When you sit down to write, you're not just composing words; you're creating a keepsake that someone will treasure for years. The smudge of ink, the pressure of your pen, the paper you chose — these details carry meaning that no email can replicate. This is why love letters have survived every technological revolution: because some feelings deserve more than pixels on a screen.",
  },
  {
    heading: "Why Readers Love Handwritten Letters",
    content: "There's a reason why love letters continue to resonate in the digital age. A handwritten letter is tangible proof that someone cares enough to slow down, to think deeply, and to create something permanent. Unlike a text message that can be deleted or lost in a notification feed, a love letter sits on a nightstand, tucked in a book, or saved in a memory box. It becomes a physical anchor for an emotional memory. Readers tell us that the letters they've received — whether romantic, apologetic, or celebratory — become some of their most cherished possessions, revisited during hard times and celebrated during good ones.",
  },
  {
    heading: "Relationship Communication Insights",
    content: "Effective communication is the foundation of every healthy relationship, and love letters are one of the most powerful communication tools available. Relationship research consistently shows that couples who express appreciation, vulnerability, and commitment in writing report higher levels of relationship satisfaction. Writing forces clarity — you can't rely on tone of voice or body language to convey meaning. Every word must be chosen deliberately. This intentionality is what makes love letters so effective: they strip away ambiguity and leave only authentic emotion. Whether you're celebrating a milestone or working through a challenge, putting your feelings into words on paper creates a record of your commitment that both partners can return to.",
  },
];

const faqItems = [
  {
    q: "How do I write a romantic love letter?",
    a: "Start by choosing a quiet moment to reflect on your feelings. Be genuine and specific — mention memories, qualities you love, and how your partner makes you feel. Use one of our templates as inspiration and personalize it with your own experiences. The most important thing is sincerity. A heartfelt letter that comes from your authentic emotions will always resonate more deeply than a perfectly crafted but impersonal one.",
  },
  {
    q: "What should I include in a love letter?",
    a: "Include a warm greeting, specific reasons why you love them, a favorite memory, how they've changed your life, and your hopes for your future together. End with a loving closing and your signature. The best love notes combine emotional honesty with personal details that only your partner would understand.",
  },
  {
    q: "How long should a love letter be?",
    a: "A good love letter is typically 300-500 words, but there's no strict rule. Write enough to express your feelings genuinely but keep it engaging. The most important thing is that it comes from the heart. A short, sincere love message can be just as powerful as a long romantic message.",
  },
  {
    q: "Can I send a love letter digitally?",
    a: "Absolutely! While handwritten letters have a special charm, digital love letters can be just as meaningful. Email, notes apps, or even a thoughtful romantic message can carry your feelings beautifully. The medium matters less than the message.",
  },
  {
    q: "What is the best anniversary love letter?",
    a: "The best anniversary love letter reflects on your journey together — the memories you've created, challenges you've overcome, and your hopes for the future. Be specific about what the past year meant to you and why you're excited for many more. An anniversary message that acknowledges growth and gratitude will always be treasured.",
  },
  {
    q: "How can I make my love letter more emotional?",
    a: "To write a deeper emotional letter, focus on sensory details and specific moments. Instead of saying 'I love you,' describe how you feel when you're with them — the warmth, the safety, the joy. Share a vulnerable memory. Acknowledge how they've changed you. Research shows that emotional specificity in relationship communication strengthens intimacy and bonds.",
  },
  {
    q: "Should I use a love letter template?",
    a: "Absolutely. Love letter templates provide a helpful structure while leaving room for your personal voice. Think of them as a framework — you fill in the specific memories, inside jokes, and authentic emotions that make your relationship unique. The best templates guide you without restricting your genuine expression.",
  },
];

const guideSections = [
  {
    id: "history",
    heading: "The History of Love Letters: A Timeless Tradition",
    content: `Love letters have been an integral part of human relationships for centuries, serving as the primary medium for expressing romantic feelings across distances and time. From the ancient Roman poet Ovid's "Ars Amatoria" — a three-book poem offering advice on love and seduction — to the passionate correspondence of Napoleon Bonaparte and Joséphine de Beauharnais, love letters have captured the deepest emotions of the human heart in every era. Napoleon wrote over 300 letters to Joséphine, many of them during his military campaigns, revealing a vulnerable and passionate side of the famous emperor that history books often overlook.

In the 18th and 19th centuries, letter writing reached its golden age. Literary figures like John Keats, Robert Browning, and Elizabeth Barrett exchanged some of the most beautiful love letters ever written. Keats' letters to Fanny Brawne are considered masterpieces of romantic literature, blending poetic sensibility with raw emotional honesty. Browning and Barrett's correspondence is legendary — they exchanged nearly 600 letters before finally meeting in person, and their letters document one of literature's greatest love stories. These letters weren't just expressions of affection; they were carefully crafted works of art that demonstrated thoughtfulness, devotion, and emotional intelligence.

The Victorian era introduced strict social conventions around courtship, making love letters essential for romantic expression. A well-written letter could win a heart; a poorly crafted one could end a courtship. This period established many traditions we still associate with romantic correspondence — wax seals, elegant stationery, and carefully chosen words. Young lovers would spend hours composing letters, knowing that their words would be read aloud, shared with family, and preserved as keepsakes. The pressure to write well elevated letter writing to an art form.

During the World Wars, love letters took on new significance. Soldiers wrote to their sweethearts from battlefields, and those letters became lifelines — tangible connections to home and hope. Many of these wartime letters survive today in archives and family collections, offering intimate glimpses into the emotional lives of ordinary people during extraordinary times. The famous "Dear John" letter even entered the cultural lexicon during this period, a testament to how central letter writing was to romantic relationships.

Today, while digital communication has largely replaced handwritten letters, the love letter remains a powerful tool for relationship building. Research in relationship psychology shows that writing down feelings activates different neural pathways than speaking them, leading to deeper emotional processing and stronger bonds between partners. The love letter hasn't disappeared — it has evolved, finding new life in emails, long text messages, and even social media posts that capture the same heartfelt spirit. What remains constant is the human need to express love in written form, to create something permanent out of temporary feelings, and to give our partners a tangible reminder of our devotion.`,
  },
  {
    id: "how-to-write",
    heading: "How To Write A Love Letter: Step-by-Step Guide",
    type: "howto",
    steps: [
      "Choose your medium — handwritten paper, a beautiful digital document, or a carefully composed email. Each has its own charm.",
      "Find a quiet space where you can reflect without distractions. Set the mood with soft music or a peaceful environment.",
      "Begin with a warm salutation that feels natural to your relationship. Use a pet name, a term of endearment, or simply 'My Dearest.'",
      "Start with a specific memory or moment. This immediately makes your letter personal and authentic rather than generic.",
      "Describe what you love about them — not just physical qualities but their character, how they make you feel, and the little things they do.",
      "Share a vulnerable moment. The most powerful romantic letters reveal authentic emotion and show trust in your partner.",
      "Express your hopes for the future together. This reinforces commitment and gives your love letter forward momentum.",
      "End with a meaningful closing. Sign it in a way that feels true to your relationship.",
    ],
    conclusion: `Following these steps will help you create a love letter that feels both personal and profound. The key is authenticity — your partner will treasure your words not because they're perfect, but because they're real. The best love letters are specific: mention particular moments, inside jokes, and qualities you genuinely admire. Don't just say 'I love you' — explain why. Describe how they make your life better, what you notice about them, and what your future together means to you.`,
  },
  {
    id: "psychology",
    heading: "The Psychology Behind Love Letters: Why They Work",
    content: `Love letters are more than just romantic gestures — they are scientifically proven tools for deepening emotional intimacy and strengthening relationships. Research in interpersonal communication shows that written expressions of love activate the brain's reward centers, releasing dopamine and oxytocin — the same chemicals associated with bonding and attachment. When you receive a love letter, your brain processes it differently than spoken words, creating a more lasting emotional imprint.

When you write a love letter, you engage in what psychologists call "elaborated emotional processing." Unlike spoken words that can be forgotten, written words require you to organize your thoughts, reflect on your feelings, and articulate them clearly. This process deepens your own understanding of your emotions and strengthens your connection to your partner. The act of writing forces you to move beyond surface-level expressions and explore the deeper layers of your feelings. This is why many people report discovering new insights about their relationship while writing a love letter — the process itself is transformative.

For the recipient, receiving a love letter provides what attachment theory calls a "secure base" experience. The tangible evidence of being loved, thought about, and valued creates a sense of security that verbal affirmations alone cannot always provide. This is particularly powerful in long distance relationships, where physical presence is replaced by emotional connection. A love letter becomes a physical anchor for the relationship, something to hold onto when doubt creeps in or loneliness feels overwhelming.

Studies in relationship psychology have found that couples who engage in expressive writing about their relationship report higher levels of satisfaction, commitment, and intimacy. The act of writing helps partners process complex emotions, resolve misunderstandings, and maintain connection during challenging times. A study published in the Journal of Social and Personal Relationships found that participants who wrote about their feelings for their partner experienced increased feelings of love and connection compared to those who simply thought about their partner.

The neuroscience behind love letters is equally compelling. Reading a love letter activates multiple areas of the brain simultaneously — the visual cortex processes the words, the limbic system processes the emotional content, and the prefrontal cortex creates meaning and context. This multi-sensory processing creates a richer, more memorable experience than hearing the same words spoken aloud. The physical act of holding a letter, seeing the handwriting, and knowing that someone took time to create something just for you adds layers of meaning that digital communication cannot replicate.

Perhaps most importantly, love letters create what relationship researchers call "positive sentiment override" — a state where positive feelings about a relationship outweigh negative ones, making couples more resilient during conflicts. A love letter serves as a stored positive experience that can be revisited during difficult times, reminding both partners of their commitment and the depth of their connection. This is why many therapists recommend love letters as a tool for couples counseling: they provide concrete evidence of love that can counterbalance the temporary negativity of conflict.`,
  },
  {
    id: "occasions",
    heading: "Love Letters For Every Occasion",
    content: `Different moments in your relationship call for different tones and approaches in your love writing. Here's how to tailor your love letters to specific occasions:

**Anniversaries**: Celebrate your journey together with a reflective letter that highlights how you've grown as a couple. Mention specific memories from the past year and express gratitude for the partnership you've built. An anniversary message should feel like a time capsule of your love.

**Birthdays**: Make your partner feel celebrated not just for another year, but for who they are. Combine warm wishes with specific reasons why you're grateful they exist. Birthday love letters are unique because they celebrate the person while also celebrating your relationship.

**Long Distance**: When miles separate you, your love letter becomes a bridge. Acknowledge the difficulty of distance while celebrating the strength of your bond. Long distance love letters should paint vivid pictures of your daily life and your shared future.

**Apologies**: These require the most care. A sincere apology letter takes full responsibility without excuses, acknowledges the hurt caused, and outlines concrete steps for change. The goal isn't to be forgiven immediately but to demonstrate genuine understanding and commitment to doing better.

**Proposals**: A proposal letter is a declaration of everything you've built together and everything you envision for your future. It should tell the story of how you fell in love, the moments that made you certain, and the reasons you want to spend forever together.

**Just Because**: Sometimes the most powerful love notes are the unexpected ones. A surprise letter on an ordinary day can have an extraordinary impact, reminding your partner that they are loved not just on special occasions but every single day.`,
  },
  {
    id: "templates",
    heading: "Love Letter Templates For Every Relationship",
    type: "templates",
    templates: [
      {
        title: "Romantic Letter For Your Partner",
        prompt: "Start with a tender memory, describe three specific qualities you love, share a vulnerable feeling, and end with a promise for the future.",
        href: "/love-letters/romantic-love-letters",
      },
      {
        title: "Deep Emotional Love Letter",
        prompt: "Open with a moment of profound connection, explore how they've changed your perspective on life, and close with unwavering commitment.",
        href: "/love-letters/deep-love-letters",
      },
      {
        title: "Anniversary Love Letter",
        prompt: "Reflect on your journey together, mention a challenge you overcame as a team, and express excitement for the years ahead.",
        href: "/love-letters/anniversary-love-letters",
      },
      {
        title: "Long Distance Love Letter",
        prompt: "Describe your daily life in vivid detail, acknowledge the ache of separation, and paint a picture of your reunion.",
        href: "/love-letters/long-distance-love-letters",
      },
      {
        title: "Apology Letter",
        prompt: "Take full responsibility, acknowledge the specific hurt caused, express genuine remorse, and outline your commitment to change.",
        href: "/love-letters/apology-love-letters",
      },
    ],
    conclusion: `These templates provide a starting point, but the magic happens when you make them your own. Personalize each template with specific memories, inside jokes, and authentic emotions. The best love messages combine proven structure with genuine personal expression.`,
  },
  {
    id: "examples",
    heading: "Love Letter Examples That Will Inspire You",
    type: "examples",
    examples: [
      {
        label: "Romantic Love Letter Example",
        text: "My Dearest Love, I remember the exact moment I knew you were different. We were sitting in that small café, and you were telling me about your dream of traveling to Japan. The way your eyes lit up when you spoke — I realized I wanted to be the person who gets to watch you chase your dreams forever.",
        href: "/love-letters/romantic-love-letters",
      },
      {
        label: "Anniversary Message Example",
        text: "Another year with you, and I'm still amazed by how much we've grown. We've faced things this year that would have broken us before, but instead, they've made us stronger. You've taught me that love isn't about never struggling — it's about struggling together and choosing each other anyway.",
        href: "/love-letters/anniversary-love-letters",
      },
      {
        label: "Long Distance Love Note Example",
        text: "Distance has a way of making everything clearer. I've realized that missing you isn't just about the ache of your absence — it's about the beauty of having someone worth missing. Every mile between us is a reminder of how much you mean to me.",
        href: "/love-letters/long-distance-love-letters",
      },
      {
        label: "Short Love Message Example",
        text: "Just wanted you to know — you were the best part of my day. Actually, you're the best part of every day. See you soon.",
        href: "/love-letters/romantic-love-letters",
      },
    ],
  },
  {
    id: "mistakes",
    heading: "Common Love Letter Mistakes To Avoid",
    content: `Even with the best intentions, certain pitfalls can make your love letter less effective. Understanding these common mistakes will help you write a letter that truly resonates with your partner and strengthens your relationship.

**Being Too Generic**: This is the most common mistake and the one that most quickly undermines your letter's impact. Using phrases that could apply to anyone — "you're beautiful," "you make me happy," "I love being with you" — fails to make your partner feel uniquely seen. Your partner wants to know that you notice the specific details that make them who they are. Replace generic compliments with specific observations: instead of "you're beautiful," describe the way their eyes catch the light when they laugh. Instead of "you make me happy," describe a specific moment when their presence transformed your day. Specificity is the difference between a letter that feels like a template and one that feels like a treasure.

**Focusing Only On Appearance**: While physical attraction is a wonderful part of any romantic relationship, a truly meaningful love letter acknowledges the whole person — their mind, spirit, character, and the qualities that make them unique. Compliment their kindness, their intelligence, their sense of humor, their resilience, their creativity. Describe how they make you feel safe, how they challenge you to grow, how they see parts of you that others don't notice. A letter that only mentions physical appearance can feel shallow, while a letter that celebrates their inner qualities demonstrates that you love them for who they truly are.

**Over-the-Top Declarations**: Grand proclamations can feel insincere if they don't match your relationship's reality. Telling someone "you're the most perfect person who has ever existed" can actually create distance if it doesn't ring true. Authenticity matters more than extravagance. A simple, honest love message — "I love the way you make coffee in the morning and how you always save the last sip for me" — will always beat a flowery, exaggerated declaration that feels borrowed from a movie. Your partner knows your relationship's reality, and they'll appreciate honesty over hyperbole.

**Writing When Emotional**: Never write a love letter when you're angry, hurt, or overly emotional. Strong emotions can cloud your judgment and lead you to say things you don't mean or express feelings in ways that don't reflect your true heart. Wait until you can write from a place of genuine love and clarity. If you're writing an apology letter, give yourself time to process your feelings before putting pen to paper. A letter written in the heat of the moment often says things that require further apology, creating a cycle of hurt rather than healing.

**Making It About You**: While your feelings are an important part of any love letter, the best letters balance your emotions with genuine appreciation for your partner. Show them that you see them, value them, and understand them. Instead of "I feel so lucky to have you," try "You bring so much joy into my life by the way you..." The shift is subtle but powerful — it moves the focus from your experience of being loved to your appreciation of who they are.

**Forgetting To Proofread**: A few typos are forgivable, but obvious carelessness can undermine your message. Taking the time to read your letter aloud before sending it serves two purposes: it catches errors, and it helps you hear how your words will sound to your partner. Reading aloud also helps you identify sentences that feel awkward or inauthentic, giving you a chance to revise them before your partner reads them.

**Using Clichés**: Phrases like "you complete me," "I can't live without you," and "you're my everything" have been used so often that they've lost their emotional power. Instead of relying on familiar expressions, find your own words. Describe your feelings in fresh, specific language that reflects your unique relationship. The most memorable love letters don't sound like they were copied from a greeting card — they sound like they could only have been written by you, to your partner, about your specific relationship.`,
  },
];

const internalLinks = [
  { label: "Love Letters For Girlfriend", href: "/love-letters/love-letters-for-girlfriend", icon: Heart },
  { label: "Love Letters For Boyfriend", href: "/love-letters/love-letters-for-boyfriend", icon: Users },
  { label: "Love Letters For Wife", href: "/love-letters/love-letters-for-wife", icon: Gem },
  { label: "Love Letters For Husband", href: "/love-letters/love-letters-for-husband", icon: Flower2 },
  { label: "Romantic Love Letters", href: "/love-letters/romantic-love-letters", icon: Heart },
  { label: "Deep Love Letters", href: "/love-letters/deep-love-letters", icon: Infinity },
  { label: "Long Distance Love Letters", href: "/love-letters/long-distance-love-letters", icon: Globe },
  { label: "Anniversary Love Letters", href: "/love-letters/anniversary-love-letters", icon: Gift },
  { label: "Birthday Love Letters", href: "/love-letters/birthday-love-letters", icon: Star },
  { label: "Proposal Love Letters", href: "/love-letters/proposal-love-letters", icon: Gem },
  { label: "Apology Love Letters", href: "/love-letters/apology-love-letters", icon: HeartHandshake },
  { label: "Good Morning Love Letters", href: "/love-letters/good-morning-love-letters", icon: Sun },
  { label: "Good Night Love Letters", href: "/love-letters/good-night-love-letters", icon: Moon },
];

const contentFreshness = [
  { label: "New letters added", value: "15+", icon: PenLine },
  { label: "New quizzes", value: "3", icon: Sparkles },
  { label: "New templates", value: "8", icon: FileText },
];

const relationshipGraphLinks = [
  { label: "Relationship Tests Guide", href: "/love-tools/categories/compatibility-tests", icon: BookmarkCheck },
  { label: "Love Letter Generator", href: "/love-letter-generator", icon: Wand2 },
  { label: "Romantic Quotes", href: "/romantic-quotes", icon: Quote },
  { label: "Date Ideas Guide", href: "/date-ideas", icon: Heart },
  { label: "Proposal Ideas", href: "/proposal-ideas", icon: Gem },
  { label: "Love Stories", href: "/love-stories", icon: BookOpen },
];

export default function LoveLettersHub() {
  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Love Letters Collection",
    description:
      "Discover 400+ romantic love letters, deep emotional letters, anniversary messages, long distance love letters, apology letters, and heartfelt relationship messages. The ultimate guide to love letter writing.",
    url: "https://myloveverse.com/love-letters",
    dateModified: isoDate,
    about: {
      "@type": "Thing",
      name: "Love Letters",
      description: "A comprehensive collection of love letters, romantic messages, and relationship communication guides.",
    },
  };

  const creativeWorkSeriesSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWorkSeries",
    name: "LoveVerse Love Letters Collection",
    description: "A growing collection of romantic letters, heartfelt messages, and relationship communication resources.",
    url: "https://myloveverse.com/love-letters",
    dateModified: isoDate,
    author: {
      "@type": "Organization",
      name: "LoveVerse Editorial Team",
      url: "https://myloveverse.com/authors/loveverse-editorial-team",
    },
  };

  const definedTermSetSchema = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    name: "Love Letter Types",
    description: "Categories and types of love letters available on LoveVerse.",
    url: "https://myloveverse.com/love-letters",
    hasDefinedTerm: [
      { "@type": "DefinedTerm", name: "Romantic Love Letters", description: "Passionate romantic letters expressing deep love and affection." },
      { "@type": "DefinedTerm", name: "Long Distance Love Letters", description: "Love letters for couples separated by distance." },
      { "@type": "DefinedTerm", name: "Anniversary Love Letters", description: "Letters celebrating relationship milestones." },
      { "@type": "DefinedTerm", name: "Apology Love Letters", description: "Sincere apology letters for relationship healing." },
      { "@type": "DefinedTerm", name: "Deep Emotional Love Letters", description: "Profound emotional letters expressing deep feelings." },
      { "@type": "DefinedTerm", name: "Proposal Love Letters", description: "Marriage proposal letters for popping the question." },
      { "@type": "DefinedTerm", name: "Birthday Love Letters", description: "Heartfelt birthday messages for your partner." },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "The Ultimate Guide To Love Letters: History, Psychology, Templates & Examples",
    description: "A comprehensive guide to love letters covering their history, psychological impact, how-to instructions, templates, examples, and common mistakes to avoid.",
    author: {
      "@type": "Organization",
      name: "LoveVerse Editorial Team",
      url: "https://myloveverse.com/authors/loveverse-editorial-team",
    },
    dateModified: isoDate,
    publisher: {
      "@type": "Organization",
      name: "LoveVerse",
    },
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How To Write A Love Letter",
    description: "A step-by-step guide to writing a meaningful love letter.",
    step: (guideSections[1] as { steps: string[] }).steps.map((step, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      text: step,
    })),
  };

  const speakableSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "h2"],
    },
    url: "https://myloveverse.com/love-letters",
  };

  const searchActionSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    url: "https://myloveverse.com",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://myloveverse.com/search?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://myloveverse.com" },
      { "@type": "ListItem", position: 2, name: "Love Letters", item: "https://myloveverse.com/love-letters" },
    ],
  };

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Love Letters Collection",
    description: "All love letter categories on LoveVerse",
    url: "https://myloveverse.com/love-letters",
    numberOfItems: categories.length,
    itemListElement: categories.map((cat, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "CollectionPage",
        name: cat.title,
        url: `https://myloveverse.com/love-letters/${cat.slug}`,
      },
    })),
  };

  const imageObjectSchema = {
    "@context": "https://schema.org",
    "@type": "ImageObject",
    contentUrl: "https://myloveverse.com/og/love-letters.jpg",
    caption: "LoveVerse Love Letters Collection - Romantic, heartfelt, and emotional love letters for every occasion",
    creator: {
      "@type": "Organization",
      name: "LoveVerse",
    },
    license: "https://myloveverse.com/terms",
    copyrightNotice: "© LoveVerse",
  };

  // Combined @graph schema
  const graphSchema = {
    "@context": "https://schema.org",
    "@graph": [
      webPageSchema,
      creativeWorkSeriesSchema,
      definedTermSetSchema,
      articleSchema,
      howToSchema,
      speakableSchema,
      searchActionSchema,
      faqSchema,
      breadcrumbSchema,
      itemListSchema,
      imageObjectSchema,
    ],
  };

  return (
    <main className="bg-[#FAF7F2] min-h-screen">
      {/* COMBINED @graph SCHEMA */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graphSchema) }} />

      {/* ============================================================ */}
      {/* CONTENT FRESHNESS BANNER */}
      {/* ============================================================ */}
      <div className="bg-gradient-to-r from-[#8B1538]/5 via-[#D4AF37]/5 to-[#8B1538]/5 border-b border-[#D4AF37]/10">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-10 py-3 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs">
          <span className="flex items-center gap-1.5 text-[#8B1538] font-semibold">
            <CalendarDays className="w-3.5 h-3.5" />
            Updated {updatedDate}
          </span>
          {contentFreshness.map((item, i) => {
            const Icon = item.icon;
            return (
              <span key={i} className="flex items-center gap-1.5 text-gray-500">
                <Icon className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="font-medium text-[#111827]">{item.value}</span> {item.label}
              </span>
            );
          })}
          <span className="flex items-center gap-1.5 text-gray-500">
            <Heart className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="font-medium text-[#111827]">Free</span> Forever
          </span>
        </div>
      </div>

      {/* ============================================================ */}
      {/* HERO — Luxury Editorial Layout */}
      {/* ============================================================ */}
  <section className="relative overflow-hidden py-4">
          <div className="absolute inset-0 bg-gradient-to-br from-[#FAF7F2] via-white to-[#FAF7F2]" />
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="absolute top-20 left-20 w-80 h-80 bg-[#8B1538] rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-[#D4AF37] rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 lg:px-10 py-2">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 xl:gap-20 items-center">
            {/* Left — Editorial Typography */}
            <div className="text-center lg:text-left">
              {/* Gold foil LOVEVERSE logo */}
              <div className="inline-flex items-center gap-3 mb-4 lg:mb-8">
                <div className="w-px h-6 bg-[#D4AF37]" />
                <span className="text-[10px] uppercase tracking-[0.35em] text-[#D4AF37] font-semibold">
                  LOVEVERSE
                </span>
                <div className="w-px h-6 bg-[#D4AF37]" />
              </div>

              <h1 className="text-[44px] sm:text-[52px] lg:text-[76px] font-bold text-[#111827] font-playfair leading-[0.95] tracking-[-0.05em] mb-4 lg:mb-6 max-w-[700px]">
                Love Letters That Say
                <br />
                <span className="bg-gradient-to-r from-[#8B1538] via-[#BE185D] to-[#8B1538] bg-clip-text text-transparent">
                  What Your Heart
                </span>
                <br />
                Truly Feels
              </h1>

              <p className="text-base sm:text-lg text-gray-500 max-w-xl mx-auto lg:mx-0 leading-relaxed font-poppins mb-4 lg:mb-8 max-w-[480px]">
                Some feelings deserve more than a text message. Discover beautifully written love letters, anniversary messages, and heartfelt words for every chapter of your love story. The ultimate guide to writing romantic letters that last a lifetime.
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <Link
                  href="/love-letter-generator"
                  className="px-8 py-4 bg-[#8B1538] text-white rounded-2xl font-medium text-sm hover:bg-[#6E112D] transition-all duration-300 shadow-xl shadow-[#8B1538]/20 inline-flex items-center gap-2"
                >
                  <Wand2 className="w-4 h-4" />
                  Generate AI Letter
                </Link>
                <Link
                  href="#guide"
                  className="px-8 py-4 bg-white border border-[#D4AF37]/30 text-[#111827] rounded-2xl font-medium text-sm hover:border-[#D4AF37] hover:shadow-lg transition-all duration-300 shadow-sm inline-flex items-center gap-2"
                >
                  Read The Guide
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Mobile Letter Preview — visible only on mobile */}
              <div className="lg:hidden max-w-sm mx-auto mt-8">
                <div className="h-[340px] rounded-[24px] bg-gradient-to-br from-white to-[#F8F4EC] border border-[#D4AF37]/20 p-5 shadow-xl relative overflow-hidden">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-4 h-2 rounded-full bg-[#D4AF37] flex items-center justify-center">
                      <Heart className="w-2 h-2 text-white" fill="currentColor" />
                    </div>
                    <span className="text-[7px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">LOVE LETTER</span>
                  </div>
                  <div className="h-[330px] overflow-y-auto pr-1 scrollbar-hide">
                    <p className="text-[8px] uppercase tracking-[0.25em] text-[#8B1538] font-semibold mb-2">A Love Letter</p>
                    <h3 className="text-base font-bold text-[#111827] font-playfair mb-2 leading-tight">My Dearest Love,</h3>
                    <p className="text-gray-500 leading-relaxed text-xs italic">Every day with you feels like a beautiful chapter in a story I never want to end. Your presence turns ordinary moments into memories worth keeping, and even the simplest days become extraordinary because they are shared with you.</p>
                    <p className="text-gray-500 leading-relaxed text-xs italic mt-2">When the world feels loud and uncertain, you are the calm I return to. In your smile I find comfort, in your laughter I find joy, and in your love I find a home that no distance or passing season could ever replace.</p>                    <div className="border-t border-[#D4AF37]/20 pt-2 mt-3 flex items-center justify-between">
                      <div>
                        <p className="text-[8px] text-gray-400">Love,</p>
                        <p className="text-sm text-[#111827]" style={{ fontFamily: "'Brush Script MT', 'Great Vibes', cursive" }}>Forever Yours</p>
                      </div>
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-[#8B1538] border-2 border-[#F7F1E8] flex items-center justify-center shadow-lg">
                    <Heart className="w-3.5 h-3.5 text-[#F7F1E8]" fill="currentColor" />
                  </div>
                </div>
              </div>

              {/* Statistics Row — Real numbers */}
              <div className="grid grid-cols-3 gap-4 mt-6 lg:mt-10 pt-4 lg:pt-8 border-t border-[#D4AF37]/20">
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#8B1538] font-playfair">400+</div>
                  <div className="text-[11px] text-gray-400 uppercase tracking-wider mt-1">Love Letters</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#8B1538] font-playfair">20+</div>
                  <div className="text-[11px] text-gray-400 uppercase tracking-wider mt-1">Categories</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-[#8B1538] font-playfair">{updatedDate}</div>
                  <div className="text-[11px] text-gray-400 uppercase tracking-wider mt-1">Last Updated</div>
                </div>
              </div>
            </div>

            {/* Right — Luxury Envelope with Hover Effect */}
            <div className="hidden lg:flex justify-center items-center max-w-[480px] h-[340px] mx-auto w-full">
              <div className="group relative w-full h-full perspective-[1000px]">
                {/* Background paper layer (bottom) */}
                <div className="absolute inset-0 rounded-[32px] rotate-[-3deg] origin-center transition-all duration-700 group-hover:rotate-[-5deg] group-hover:translate-y-2"
                  style={{
                    background: "linear-gradient(160deg, #f5efe6, #ede4d3)",
                    border: "1px solid rgba(212,175,55,0.15)",
                    boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
                  }}
                />

                {/* Middle paper layer */}
                <div className="absolute inset-0 rounded-[32px] rotate-[1deg] origin-center transition-all duration-500 group-hover:rotate-[2deg] group-hover:-translate-y-1"
                  style={{
                    background: "linear-gradient(145deg, #faf5eb, #f0e8d8)",
                    border: "1px solid rgba(212,175,55,0.12)",
                    boxShadow: "0 25px 80px rgba(0,0,0,0.06)",
                  }}
                />

                {/* Main envelope/card */}
                <div className="relative z-10 w-full h-full rounded-[32px] p-6 overflow-hidden transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-3"
                  style={{
                    background: "linear-gradient(145deg, #fffdf9, #f8f4ec)",
                    border: "1px solid rgba(212,175,55,0.2)",
                    boxShadow: "0 40px 120px rgba(0,0,0,0.12)",
                  }}
                >
                  {/* Subtle paper texture overlay */}
                  <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
                    backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E\")",
                    backgroundRepeat: "repeat",
                  }} />

                  {/* Gold corner ornaments */}
                  <div className="absolute top-0 right-0 w-24 h-24 pointer-events-none" style={{
                    background: "linear-gradient(225deg, rgba(212,175,55,0.12) 0%, transparent 50%)",
                  }} />
                  <div className="absolute bottom-0 left-0 w-24 h-24 pointer-events-none bg-gradient-to-tr from-[#D4AF37]/8 to-transparent rounded-tr-full" />

                  {/* Embossed LoveVerse monogram */}
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8941F] flex items-center justify-center shadow-lg">
                          <Heart className="w-3 h-3 text-white" fill="currentColor" />
                        </div>
                        {/* Embossed ring effect */}
                        <div className="absolute inset-0 rounded-full border-2 border-[#D4AF37]/30 scale-110" />
                      </div>
                      <span className="text-[8px] uppercase tracking-[0.35em] text-[#D4AF37] font-bold">LoveVerse</span>
                    </div>
                    <div className="text-[7px] uppercase tracking-[0.2em] text-[#8B1538]/60 font-semibold">Est. 2024</div>
                  </div>

                {/* Letter content - clean, no scroll */}
                  <div className="relative h-full flex flex-col">
                    <div className="rounded-2xl p-5 relative" style={{
                      background: "linear-gradient(135deg, #FFFDF7 0%, #FFF8F0 100%)",
                      border: "1px solid rgba(212,175,55,0.15)",
                      boxShadow: "inset 0 2px 4px rgba(0,0,0,0.02), 0 1px 2px rgba(212,175,55,0.08)",
                    }}>
                      {/* Decorative top border with gold accent */}
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-12 h-px bg-gradient-to-r from-[#D4AF37] to-transparent" />
                        <div className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/40" />
                      </div>

                      <p className="text-[8px] uppercase tracking-[0.3em] text-[#8B1538] font-bold mb-2">A Love Letter</p>

                      <h3 className="text-base font-bold text-[#111827] font-playfair mb-2 leading-tight">
                        My Dearest Love,
                      </h3>

                      <p className="text-gray-600 leading-relaxed text-[11px]" style={{ fontStyle: "italic" }}>
                        Every day with you feels like a beautiful chapter in a story I never want to end. Your presence turns ordinary moments into memories worth keeping, and even the simplest days become extraordinary because they are shared with you.
                      </p>
                      <p className="text-gray-600 leading-relaxed text-[11px] italic mt-2">When the world feels loud and uncertain, you are the calm I return to. In your smile I find comfort, in your laughter I find joy, and in your love I find a home that no distance or passing season could ever replace.</p>

                      {/* Signature with handwritten font */}
                      <div className="mt-4 pt-3 border-t border-[#D4AF37]/25 flex items-end justify-between">
                        <div>
                          <p className="text-[10px] text-gray-500 font-poppins mb-1">Forever Yours,</p>
                          <p className="text-sm text-[#111827] italic" style={{ fontFamily: "'Brush Script MT', 'Great Vibes', cursive", color: "#8B1538" }}>
                            With All My Heart
                          </p>
                        </div>
                        {/* Small heart accent */}
                        <Heart className="w-4 h-4 text-[#D4AF37]/40" fill="currentColor" />
                      </div>
                    </div>

                    {/* Animated wax seal with glow effect */}
                    <div className="absolute bottom-6 right-6 z-20 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12">
                      <div className="relative">
                        {/* Glow effect */}
                        <div className="absolute inset-0 rounded-full bg-[#8B1538] opacity-40 blur-md animate-pulse" />
                        {/* Main seal */}
                        <div className="relative w-12 h-12 rounded-full bg-gradient-to-br from-[#8B1538] to-[#6E112D] shadow-2xl border-2 border-[#F7F1E8] flex items-center justify-center" style={{
                          boxShadow: "0 8px 32px rgba(139,21,56,0.4), inset 0 2px 4px rgba(255,255,255,0.1)",
                        }}>
                          <Heart className="w-5 h-5 text-[#F7F1E8]" fill="currentColor" />
                        </div>
                        {/* Highlight ring */}
                        <div className="absolute inset-0 rounded-full border border-white/20 scale-110 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* EDITORIAL MANIFESTO */}
      {/* ============================================================ */}
      <section className="py-24 sm:py-32">
        <div className="max-w-6xl mx-auto px-5 text-center">
          <div className="w-12 h-px bg-[#D4AF37] mx-auto mb-8" />
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#111827] font-playfair leading-[1.05] tracking-[-0.03em] mb-8">
            Words become memories.
          </h2>
          <p className="text-2xl sm:text-3xl lg:text-4xl text-gray-400 font-playfair leading-[1.15] tracking-[-0.02em] max-w-6xl mx-auto">
            A single romantic letter can be read
            <br />
            in five minutes and remembered
            <br />
            for fifty years.
          </p>
          <div className="w-12 h-px bg-[#D4AF37] mx-auto mt-8" />
        </div>
      </section>

      {/* ============================================================ */}
      {/* STICKY TABLE OF CONTENTS */}
      {/* ============================================================ */}
      <nav className="sticky top-0 z-30 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#D4AF37]/10" aria-label="Table of contents">
        <div className="max-w-[1440px] mx-auto px-5 lg:px-10 py-3 overflow-x-auto scrollbar-hide">
          <div className="flex items-center gap-1 text-xs">
            <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-[0.25em] mr-3 flex-shrink-0">Jump to:</span>
            {guideSections.map((section, i) => (
              <a
                key={i}
                href={`#guide-section-${section.id}`}
                className="flex-shrink-0 px-3 py-1.5 text-gray-500 hover:text-[#8B1538] hover:bg-[#8B1538]/5 rounded-full transition-colors font-medium whitespace-nowrap"
              >
                {section.heading.split(":")[0].split("(")[0].trim()}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* ============================================================ */}
      {/* QUICK CATEGORY NAVIGATOR — Editorial Tabs */}
      {/* ============================================================ */}
      <section id="categories" className="max-w-[1440px] mx-auto px-5 lg:px-10 pb-16 pt-8">
        <div className="flex items-center gap-1 border-b border-[#D4AF37]/20 pb-0 overflow-x-auto scrollbar-hide">
          {categoryNavigator.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <Link
                key={i}
                href={cat.href}
                className="inline-flex items-center gap-2 px-5 py-4 text-xs font-medium text-gray-500 hover:text-[#8B1538] transition-colors border-b-2 border-transparent hover:border-[#8B1538] whitespace-nowrap flex-shrink-0"
              >
                <Icon className="w-3.5 h-3.5" />
                {cat.label}
              </Link>
            );
          })}
        </div>
      </section>

      {/* ============================================================ */}
      {/* FEATURED COLLECTIONS — Magazine Style */}
      {/* ============================================================ */}
      <section className="max-w-[1440px] mx-auto px-5 lg:px-10 pb-24">
        <div className="text-left mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-[0.25em]">Curated For You</span>
            <div className="h-px flex-1 bg-[#D4AF37]/20" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] font-playfair mb-3">
            Featured Collections
          </h2>
          <p className="text-gray-400 max-w-xl text-sm">
            Our most beloved letter collections, handpicked for every kind of love story.
          </p>
        </div>

        {/* Magazine layout: Big feature + 2 smaller */}
        <div className="grid lg:grid-cols-3 gap-5">
          {/* Big Feature — For The Hopeless Romantic */}
          <Link
            href={featuredCollections[0].href}
            className="lg:col-span-2 group relative overflow-hidden rounded-none lg:rounded-[32px] min-h-[280px] lg:min-h-[400px] flex flex-col justify-end transition-all duration-500 hover:shadow-2xl hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782135985/pexels-inspiredimages-133616_zfn34u.jpg"
              alt="Romantic couple exploring love letters collection"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 66vw"
              fetchPriority="high"
              loading="eager"
            />
            <div className="absolute top-6 right-6">
              <Heart className="w-8 h-8 text-white/20" aria-hidden="true" />
            </div>
                <div className="relative p-6 sm:p-10 lg:p-14">
              <div className="w-10 h-px bg-[#D4AF37]/60 mb-6" />
              <h3 className="text-3xl sm:text-4xl font-bold text-white font-playfair leading-tight mb-3">
                {featuredCollections[0].title}
              </h3>
              <p className="text-white/60 text-sm mb-4">{categories.find(c => c.slug === featuredCollections[0].slug)?.count ?? 50} Letters</p>
              <div className="flex items-center gap-2 text-sm font-medium text-[#D4AF37]">
                Explore collection <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </div>
          </Link>

          {/* Smaller collections */}
          {featuredCollections.slice(1).map((col, i) => (
            <Link
              key={i}
              href={col.href}
              className="group rounded-none lg:rounded-[32px] border p-6 sm:p-10 transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5 bg-white border-[#D4AF37]/10 min-h-[160px] lg:min-h-[200px] flex flex-col justify-end"
            >
              <div className="w-8 h-px bg-[#D4AF37]/40 mb-5" />
              <h3 className="text-xl sm:text-2xl font-bold text-[#111827] font-playfair leading-tight mb-2 group-hover:text-[#8B1538] transition-colors">
                {col.title}
              </h3>
              <p className="text-gray-400 text-sm mb-4">{categories.find(c => c.slug === col.slug)?.count ?? 50} Letters</p>
              <div className="flex items-center gap-1 text-sm font-medium text-[#8B1538]">
                Explore <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* TRENDING — Editorial Ranking List */}
      {/* ============================================================ */}
      <section className="max-w-[1440px] mx-auto px-5 lg:px-10 pb-24">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-[0.25em]">Trending</span>
          <div className="h-px flex-1 bg-[#D4AF37]/20" />
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] font-playfair mb-3">
          Most Loved This Week
        </h2>
        <p className="text-gray-400 text-sm mb-10 max-w-xl">
          The most-read romantic letters on LoveVerse right now.
        </p>

        <div className="divide-y divide-[#D4AF37]/10 border-t border-[#D4AF37]/10">
          {trendingLetters.map((item, i) => (
            <Link
              key={i}
              href={item.href}
              className="group flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-8 py-6 sm:py-8 transition-all duration-300 hover:bg-white hover:shadow-md -mx-4 sm:-mx-6 px-4 sm:px-6 rounded-2xl"
            >
              <span className="text-3xl sm:text-6xl font-bold text-[#8B1538]/10 font-playfair min-w-[50px] sm:min-w-[80px] leading-none tracking-tight">
                {item.number}
              </span>
              <div className="flex-1 min-w-0">
                <h3 className="text-xl sm:text-3xl font-bold text-[#111827] font-playfair group-hover:text-[#8B1538] transition-colors leading-tight">
                  {item.title}
                </h3>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#8B1538] flex-shrink-0 tracking-wider">
                <Star className="w-3.5 h-3.5" fill="currentColor" />
                {item.badge}
              </div>
              <ArrowRight className="hidden sm:block w-5 h-5 text-[#8B1538] opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1 flex-shrink-0" />
            </Link>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* CATEGORY GRID — Bento Layout with Mixed Colors */}
      {/* ============================================================ */}
      <section className="max-w-[1440px] mx-auto px-5 lg:px-10 pb-24">
        <div className="text-left mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-[0.25em]">Browse All</span>
            <div className="h-px flex-1 bg-[#D4AF37]/20" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] font-playfair mb-3">
            All Categories
          </h2>
          <p className="text-gray-400 max-w-xl text-sm">
            Find the perfect words for every relationship and occasion.
          </p>
        </div>

        {/* Bento Grid — Mixed colors: Burgundy, Ivory, Gold, Dark Navy */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mb-4">
          {/* Girlfriend — Burgundy (large) */}
          <Link
            href="/love-letters/love-letters-for-girlfriend"
            className="lg:col-span-2 lg:row-span-2 group relative overflow-hidden rounded-[32px] min-h-[260px] lg:min-h-[340px] flex flex-col justify-end transition-all duration-500 hover:shadow-2xl hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781811267/resized_upgraded-points-xjTp2RjWg3A-unsplash_myzx45.webp"
              alt="Romantic couple"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <Heart className="w-10 h-10 text-white mb-4 relative z-10 ml-8" />
            <h3 className="text-2xl font-bold text-white font-playfair relative z-10 ml-8">For Girlfriend</h3>
            <p className="text-rose-200/70 text-sm mt-1 relative z-10 ml-8 pb-8">Romantic letters that make her heart skip a beat</p>
          </Link>

          {/* Boyfriend — Dark Navy */}
          <Link
            href="/love-letters/love-letters-for-boyfriend"
            className="group relative overflow-hidden rounded-[32px] min-h-[200px] flex flex-col justify-end transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782135599/pexels-alleksana-7430730_d80cql.jpg"
              alt="Couple together"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/40 to-transparent" />
            <Users className="w-8 h-8 text-[#D4AF37] mb-3 relative z-10 ml-8" />
            <h3 className="text-lg font-bold text-white font-playfair group-hover:text-[#D4AF37] transition-colors relative z-10 ml-8">For Boyfriend</h3>
            <p className="text-gray-300 text-xs mt-1 relative z-10 ml-8 pb-8">Heartfelt words for him</p>
          </Link>

          {/* Wife — Gold accent */}
          <Link
            href="/love-letters/love-letters-for-wife"
            className="group relative overflow-hidden rounded-[32px] min-h-[200px] flex flex-col justify-end transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782135570/pexels-leeloothefirst-6675840_elppxz.jpg"
              alt="Happy couple"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#8B1538]/85 via-[#8B1538]/20 to-transparent" />
            <Gem className="w-8 h-8 text-[#D4AF37] mb-3 relative z-10 ml-8" />
            <h3 className="text-lg font-bold text-white font-playfair relative z-10 ml-8">For Wife</h3>
            <p className="text-white/70 text-xs mt-1 relative z-10 ml-8 pb-8">Cherish your bond</p>
          </Link>

          {/* Husband — Ivory */}
          <Link
            href="/love-letters/love-letters-for-husband"
            className="group relative overflow-hidden rounded-[32px] min-h-[200px] flex flex-col justify-end transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782135574/pexels-rdne-8963448_uaanlg.jpg"
              alt="Romantic moment"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/85 via-[#111827]/20 to-transparent" />
            <Flower2 className="w-8 h-8 text-[#D4AF37] mb-3 relative z-10 ml-8" />
            <h3 className="text-lg font-bold text-white font-playfair relative z-10 ml-8">For Husband</h3>
            <p className="text-gray-300 text-xs mt-1 relative z-10 ml-8 pb-8">Love notes for him</p>
          </Link>
        </div>

        {/* Minimal categories — all ivory/white, no gradients */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {minimalCategories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <Link
                key={i}
                href={cat.href}
                className="group bg-[#FAF7F2] rounded-2xl border border-[#D4AF37]/10 p-5 flex flex-col gap-2 transition-all duration-300 hover:shadow-md hover:border-[#D4AF37]/30 hover:bg-white"
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5 text-[#8B1538] flex-shrink-0" />
                  <span className="text-sm font-medium text-gray-700 group-hover:text-[#8B1538] transition-colors">
                    {cat.label}
                  </span>
                </div>
                <span className="text-xs text-gray-400 font-poppins pl-8">{categories.find(c => c.slug === cat.slug)?.count ?? 0} Letters</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ============================================================ */}
      {/* MOST POPULAR LETTERS — Editorial Ranking */}
      {/* ============================================================ */}
      <section className="max-w-[1440px] mx-auto px-5 lg:px-10 pb-24">
        <div className="text-left mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-[0.25em]">Most Read</span>
            <div className="h-px flex-1 bg-[#D4AF37]/20" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] font-playfair mb-3">
            Most Popular Letters
          </h2>
          <p className="text-gray-400 max-w-xl text-sm">
            The heartfelt letters our readers love most — timeless words for every heart.
          </p>
        </div>

        <div className="divide-y divide-[#D4AF37]/10 border-t border-[#D4AF37]/10">
          {popularLetters.map((letter, i) => (
            <Link
              key={i}
              href={letter.href}
              className="group flex items-start gap-6 py-7 transition-all duration-300 hover:bg-white hover:shadow-md -mx-6 rounded-2xl"
            >
              <span className="text-3xl sm:text-5xl font-bold text-[#8B1538]/10 font-playfair min-w-[50px] sm:min-w-[60px] leading-none">
                {letter.number}
              </span>
              <div className="flex-1 min-w-0">
                <h3 className="text-lg sm:text-xl font-bold text-[#111827] font-playfair group-hover:text-[#8B1538] transition-colors mb-1.5">
                  {letter.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-2">
                  {letter.excerpt}
                </p>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Clock3 className="w-3.5 h-3.5" />
                  {letter.readTime}
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-[#8B1538] opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-1 flex-shrink-0 mt-2" />
            </Link>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* LOVEVERSE SIGNATURE SECTION — The Art Of Letter Writing */}
      {/* ============================================================ */}
      <section className="max-w-[1440px] mx-auto px-5 lg:px-10 pb-24 py-32">
        <div className="text-center mb-16">
          <div className="w-12 h-px bg-[#D4AF37] mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] font-playfair leading-tight">
            The Art Of Letter Writing
          </h2>
          <p className="text-gray-400 text-sm mt-4 max-w-xl mx-auto">
            Three timeless virtues that make romantic letters unforgettable.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Remember */}
          <div className="text-center group">
            <div className="w-16 h-16 rounded-full bg-[#8B1538]/5 flex items-center justify-center mx-auto mb-6 group-hover:bg-[#8B1538]/10 transition-colors">
              <BookOpen className="w-7 h-7 text-[#8B1538]" />
            </div>
            <h3 className="text-xl font-bold text-[#111827] font-playfair mb-3">Remember</h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
              Meaningful memories preserved in ink — moments that would otherwise fade, captured forever in your own words.
            </p>
          </div>

          {/* Express */}
          <div className="text-center group">
            <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-[#D4AF37]/20 transition-colors">
              <Feather className="w-7 h-7 text-[#D4AF37]" />
            </div>
            <h3 className="text-xl font-bold text-[#111827] font-playfair mb-3">Express</h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
              Authentic emotions given form — the feelings too big for casual conversation, given the dignity they deserve.
            </p>
          </div>

          {/* Preserve */}
          <div className="text-center group">
            <div className="w-16 h-16 rounded-full bg-[#111827]/5 flex items-center justify-center mx-auto mb-6 group-hover:bg-[#111827]/10 transition-colors">
              <ScrollText className="w-7 h-7 text-[#111827]" />
            </div>
            <h3 className="text-xl font-bold text-[#111827] font-playfair mb-3">Preserve</h3>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">
              Love that lasts forever — a written testament to your bond that can be revisited and treasured for years to come.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* EDITOR'S NOTES — Replaces Fake Testimonials */}
      {/* ============================================================ */}
      <section className="max-w-[1440px] mx-auto px-5 lg:px-10 pb-24">
        <div className="text-left mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-[0.25em]">Editor's Notes</span>
            <div className="h-px flex-1 bg-[#D4AF37]/20" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] font-playfair mb-3">
            Insights From Our Editorial Team
          </h2>
          <p className="text-gray-400 max-w-xl text-sm">
            Expert perspectives on love letters, relationship communication, and emotional expression.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {editorNotes.map((note, i) => (
            <div key={i} className="bg-white rounded-2xl border border-[#D4AF37]/10 p-8 hover:shadow-md transition-shadow">
              <div className="w-8 h-px bg-[#D4AF37]/40 mb-5" />
              <h3 className="text-lg font-bold text-[#111827] font-playfair mb-3 leading-tight">
                {note.heading}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {note.content}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* COMPARISON TABLE — Love Letter Types */}
      {/* ============================================================ */}
      <section className="max-w-[1440px] mx-auto px-5 lg:px-10 pb-24">
        <div className="text-left mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-[0.25em]">Quick Reference</span>
            <div className="h-px flex-1 bg-[#D4AF37]/20" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] font-playfair mb-3">
            Which Love Letter Is Right For You?
          </h2>
          <p className="text-gray-400 max-w-2xl text-sm">
            Compare different types of romantic letters to find the perfect fit for your relationship and occasion.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse bg-white rounded-[24px] overflow-hidden border border-[#D4AF37]/10">
            <thead>
              <tr className="bg-[#8B1538]/5 border-b border-[#D4AF37]/10">
                <th className="p-4 sm:p-5 text-xs font-bold text-[#111827] uppercase tracking-wider">Letter Type</th>
                <th className="p-4 sm:p-5 text-xs font-bold text-[#111827] uppercase tracking-wider">Best For</th>
                <th className="p-4 sm:p-5 text-xs font-bold text-[#111827] uppercase tracking-wider">Read Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D4AF37]/10">
              <tr className="hover:bg-[#FAF7F2] transition-colors">
                <td className="p-4 sm:p-5 text-sm font-semibold text-[#111827]">Romantic Letter</td>
                <td className="p-4 sm:p-5 text-sm text-gray-500">Everyday romance</td>
                <td className="p-4 sm:p-5 text-sm text-gray-500">4 min</td>
              </tr>
              <tr className="hover:bg-[#FAF7F2] transition-colors">
                <td className="p-4 sm:p-5 text-sm font-semibold text-[#111827]">Anniversary Letter</td>
                <td className="p-4 sm:p-5 text-sm text-gray-500">Milestones</td>
                <td className="p-4 sm:p-5 text-sm text-gray-500">5 min</td>
              </tr>
              <tr className="hover:bg-[#FAF7F2] transition-colors">
                <td className="p-4 sm:p-5 text-sm font-semibold text-[#111827]">Long Distance Letter</td>
                <td className="p-4 sm:p-5 text-sm text-gray-500">Couples apart</td>
                <td className="p-4 sm:p-5 text-sm text-gray-500">4 min</td>
              </tr>
              <tr className="hover:bg-[#FAF7F2] transition-colors">
                <td className="p-4 sm:p-5 text-sm font-semibold text-[#111827]">Apology Letter</td>
                <td className="p-4 sm:p-5 text-sm text-gray-500">Rebuilding trust</td>
                <td className="p-4 sm:p-5 text-sm text-gray-500">3 min</td>
              </tr>
              <tr className="hover:bg-[#FAF7F2] transition-colors">
                <td className="p-4 sm:p-5 text-sm font-semibold text-[#111827]">Proposal Letter</td>
                <td className="p-4 sm:p-5 text-sm text-gray-500">Engagement</td>
                <td className="p-4 sm:p-5 text-sm text-gray-500">6 min</td>
              </tr>
              <tr className="hover:bg-[#FAF7F2] transition-colors">
                <td className="p-4 sm:p-5 text-sm font-semibold text-[#111827]">Deep Emotional Letter</td>
                <td className="p-4 sm:p-5 text-sm text-gray-500">Vulnerable connection</td>
                <td className="p-4 sm:p-5 text-sm text-gray-500">5 min</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BROWSE BY EMOTION — Bento with mixed colors */}
      {/* ============================================================ */}
      <section className="max-w-[1440px] mx-auto px-5 lg:px-10 pb-24">
        <div className="text-left mb-12">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-[0.25em]">By Feeling</span>
            <div className="h-px flex-1 bg-[#D4AF37]/20" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] font-playfair mb-3">
            Browse By Emotion
          </h2>
          <p className="text-gray-400 max-w-xl text-sm">
            Find the perfect romantic letter that matches exactly how you feel.
          </p>
        </div>

        <div className="grid sm:grid-cols-4 gap-4">
          {/* Large — Romantic (Burgundy) */}
          <Link
            href="/love-letters/romantic-love-letters"
            className="sm:col-span-2 sm:row-span-2 group relative overflow-hidden rounded-[32px] min-h-[320px] flex flex-col justify-end transition-all duration-500 hover:shadow-2xl hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780932645/aziz-acharki-z3V1VKhWd_M-unsplash_zdc7xp.jpg"
              alt="Romantic sunset couple"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />            <Heart className="w-12 h-12 text-white mb-4 relative z-10 ml-8 group-hover:scale-110 transition-transform duration-500" />
            <h3 className="text-2xl font-bold text-white font-playfair relative z-10 ml-8">Romantic</h3>
            <p className="text-white/70 text-sm mt-2 relative z-10 ml-8 max-w-xs pb-8">
              Passionate letters that make hearts race and love bloom.
            </p>
          </Link>

          {/* Missing You — Dark Navy */}
          <Link
            href="/love-letters/missing-you-love-letters"
            className="sm:col-span-2 group relative overflow-hidden rounded-[32px] min-h-[200px] flex flex-col justify-end transition-all duration-500 hover:shadow-2xl hover:-translate-y-0.5"
          >
            <Image
              src="https://images.unsplash.com/photo-1474552226712-ac0f0961a954?w=600&q=80"
              alt="Longing couple"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/85 via-[#111827]/20 to-transparent" />
            <Frown className="w-10 h-10 text-[#D4AF37] mb-3 relative z-10 ml-8 group-hover:scale-110 transition-transform duration-500" />
            <h3 className="text-xl font-bold text-white font-playfair relative z-10 ml-8">Missing You</h3>
            <p className="text-gray-300 text-sm mt-1 relative z-10 ml-8 pb-8">When your heart aches for them</p>
          </Link>

          {/* Small — all with images */}
          <Link
            href="/love-letters/good-night-love-letters"
            className="group relative overflow-hidden rounded-2xl min-h-[140px] flex flex-col justify-end transition-all duration-500 hover:shadow-lg hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781718355/image-6_xts8hy.webp"
              alt="Night sky"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/70 to-transparent" />
            <Moon className="w-5 h-5 text-white mb-1 relative z-10 ml-5" />
            <h3 className="text-sm font-bold text-white font-playfair relative z-10 ml-5 pb-5">Good Night</h3>
          </Link>

          <Link
            href="/love-letters/good-morning-love-letters"
            className="group relative overflow-hidden rounded-2xl min-h-[140px] flex flex-col justify-end transition-all duration-500 hover:shadow-lg hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804187/resized_michael-niessl-KraoHdRYrRE-unsplash_h24tr8.webp"
              alt="Morning sunrise"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#8B1538]/60 to-transparent" />
            <Sun className="w-5 h-5 text-white mb-1 relative z-10 ml-5" />
            <h3 className="text-sm font-bold text-white font-playfair relative z-10 ml-5 pb-5">Good Morning</h3>
          </Link>

          <Link
            href="/love-letters/deep-love-letters"
            className="group relative overflow-hidden rounded-2xl min-h-[140px] flex flex-col justify-end transition-all duration-500 hover:shadow-lg hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782135574/micah-sammie-chaffin-W8AFpkcdhHw-unsplash_reg1jc.jpg"
              alt="Deep connection"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/70 to-transparent" />
            <Infinity className="w-5 h-5 text-[#D4AF37] mb-1 relative z-10 ml-5" />
            <h3 className="text-sm font-bold text-white font-playfair relative z-10 ml-5 pb-5">Deep Love</h3>
          </Link>

          <Link
            href="/love-letters/apology-love-letters"
            className="group relative overflow-hidden rounded-2xl min-h-[140px] flex flex-col justify-end transition-all duration-500 hover:shadow-lg hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1782135566/pexels-pixabay-326612_uren31.jpg"
              alt="Heartfelt apology"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#8B1538]/60 to-transparent" />
            <HeartHandshake className="w-5 h-5 text-white mb-1 relative z-10 ml-5" />
            <h3 className="text-sm font-bold text-white font-playfair relative z-10 ml-5 pb-5">Apology</h3>
          </Link>
        </div>
      </section>

      {/* ============================================================ */}
      {/* AI LETTER GENERATOR — Luxury Dark Studio */}
      {/* ============================================================ */}
      <section className="max-w-6xl mx-auto px-5 lg:px-10 pb-24">
        <div className="relative overflow-hidden rounded-[32px] bg-[#0F172A] p-10 sm:p-14">
          {/* Gold accent glow */}
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#8B1538]/5 rounded-full blur-3xl" />

          <div className="relative grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 mb-6">
                <div className="w-px h-4 bg-[#D4AF37]" />
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">AI WRITING STUDIO</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white font-playfair mb-4 leading-tight">
                Luxury AI
                <br />
                Love Letter Generator
              </h2>
              <p className="text-gray-400 mb-8 leading-relaxed text-sm">
                Describe your relationship, the occasion, and your preferred tone — and receive a personalized, beautifully crafted romantic letter in seconds.
              </p>
              <Link
                href="/love-letter-generator"
                className="inline-flex items-center gap-2 px-8 py-4 bg-[#D4AF37] text-[#0F172A] rounded-2xl font-semibold text-sm hover:bg-[#C5A032] transition-all shadow-xl shadow-[#D4AF37]/20 hover:shadow-2xl"
              >
                <Wand2 className="w-4 h-4" />
                Generate Your Love Letter
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Live letter preview */}
              <div className="bg-[#1A2332] rounded-2xl border border-[#D4AF37]/10 p-6 space-y-4">
                <div className="flex items-center gap-3 pb-3 border-b border-[#D4AF37]/10">
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37] flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-[#0F172A]" />
                  </div>
                  <span className="text-sm font-semibold text-white">Letter Preview</span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Recipient:</span>
                    <span className="text-white font-medium">My Wife</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Tone:</span>
                    <span className="text-[#D4AF37] font-medium">Deep Romantic</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Length:</span>
                    <span className="text-white font-medium">Long (700 words)</span>
                  </div>
                </div>

                <div className="bg-[#0F172A] rounded-xl p-4 border border-[#D4AF37]/10">
                  <p className="text-xs text-gray-400 italic leading-relaxed">
                    &ldquo;My Dearest Love, every moment with you has been a beautiful chapter in the story of my life...&rdquo;
                  </p>
                </div>

                {/* Social Proof Row */}
                <div className="pt-4 border-t border-[#D4AF37]/10">
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div>
                      <div className="text-lg font-bold text-[#D4AF37] font-playfair">400+</div>
                      <div className="text-[10px] text-gray-400 uppercase tracking-wider">Letter Categories</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-[#D4AF37] font-playfair">20+</div>
                      <div className="text-[10px] text-gray-400 uppercase tracking-wider">Categories</div>
                    </div>
                    <div>
                      <div className="text-lg font-bold text-[#D4AF37] font-playfair">Free</div>
                      <div className="text-[10px] text-gray-400 uppercase tracking-wider">To Use</div>
                    </div>
                  </div>
                </div>

                <Link
                  href="/love-letter-generator"
                  className="block text-center text-sm font-medium text-[#D4AF37] hover:text-[#C5A032] transition-colors"
                >
                  Try it now &rarr;
                </Link>
              </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* THE ULTIMATE GUIDE TO LOVE LETTERS — Restructured SEO Content */}
      {/* ============================================================ */}
      <section id="guide" className="max-w-6xl mx-auto px-5 pb-20">
        {/* Table of Contents */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-[0.25em]">Contents</span>
            <div className="h-px flex-1 bg-[#D4AF37]/20" />
          </div>
          <div className="space-y-2">
            {guideSections.map((section, i) => (
              <a
                key={i}
                href={`#guide-section-${section.id}`}
                className="block text-sm text-gray-500 hover:text-[#8B1538] transition-colors py-1.5 border-b border-[#D4AF37]/5 last:border-0"
              >
                {i + 1}. {section.heading}
              </a>
            ))}
          </div>
        </div>

        {/* Guide Introduction */}
        <div className="mb-16 pb-12 border-b border-[#D4AF37]/10">
          <div className="w-12 h-px bg-[#D4AF37] mb-6" />
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] font-playfair leading-[1.05] mb-6">
            The Ultimate Guide To Love Letters
          </h2>
          <p className="text-gray-600 leading-relaxed font-poppins text-base">
            Welcome to the most comprehensive guide to love letters on the internet. Whether you're writing your first romantic letter or your fiftieth love note, this guide covers everything you need to know — from the rich history of love letters and the psychology behind why they work, to step-by-step instructions, templates, real examples, and expert tips for creating heartfelt messages that will be treasured forever.
          </p>
          <p className="text-gray-600 leading-relaxed font-poppins text-base mt-4">
            LoveVerse has helped millions of people express their deepest feelings through beautifully crafted love letters, romantic messages, and emotional relationship letters. Our collection of 400+ letters spans every emotion, every relationship, and every occasion — making it easier than ever to find the perfect words for the person you love.
          </p>
        </div>

        {/* Guide Sections */}
        {guideSections.map((section, i) => (
          <div key={i} id={`guide-section-${section.id}`} className="mb-16 pb-12 border-b border-[#D4AF37]/10 last:border-b-0 last:pb-0 last:mb-0">
            <h2 className="text-xl sm:text-2xl font-bold text-[#111827] font-playfair mb-4">
              {section.heading}
            </h2>

            {/* Standard text sections */}
            {section.type === undefined && (
              <div>
                {section.content.split('\n\n').filter(Boolean).map((para, pi) => (
                  <p key={pi} className="text-gray-600 leading-relaxed font-poppins text-sm sm:text-base mb-4 last:mb-0">
                    {para.trim()}
                  </p>
                ))}
              </div>
            )}

            {/* HowTo step-by-step */}
            {section.type === "howto" && section.steps && (
              <div>
                {section.steps.map((step, si) => (
                  <div key={si} className="flex gap-4 mb-4 last:mb-6">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#8B1538]/10 flex items-center justify-center">
                      <span className="text-sm font-bold text-[#8B1538]">{si + 1}</span>
                    </div>
                    <p className="text-gray-600 leading-relaxed font-poppins text-sm sm:text-base pt-1">{step}</p>
                  </div>
                ))}
                {section.conclusion && (
                  <p className="text-gray-600 leading-relaxed font-poppins text-sm sm:text-base mt-4 bg-[#FAF7F2] p-5 rounded-2xl border border-[#D4AF37]/10 italic">
                    {section.conclusion}
                  </p>
                )}
              </div>
            )}

            {/* Templates section */}
            {section.type === "templates" && section.templates && (
              <div>
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  {section.templates.map((tmpl, ti) => (
                    <Link
                      key={ti}
                      href={tmpl.href}
                      className="bg-[#FAF7F2] rounded-2xl border border-[#D4AF37]/10 p-5 hover:shadow-md hover:border-[#8B1538]/20 transition-all duration-300 group"
                    >
                      <h3 className="text-base font-bold text-[#111827] font-playfair mb-2 group-hover:text-[#8B1538] transition-colors">
                        {tmpl.title}
                      </h3>
                      <p className="text-sm text-gray-500 leading-relaxed">{tmpl.prompt}</p>
                    </Link>
                  ))}
                </div>
                {section.conclusion && (
                  <p className="text-gray-600 leading-relaxed font-poppins text-sm sm:text-base bg-[#FAF7F2] p-5 rounded-2xl border border-[#D4AF37]/10 italic">
                    {section.conclusion}
                  </p>
                )}
              </div>
            )}

            {/* Examples section */}
            {section.type === "examples" && section.examples && (
              <div className="space-y-4">
                {section.examples.map((ex, ei) => (
                  <div key={ei} className="bg-white rounded-2xl border border-[#D4AF37]/10 p-5 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-sm font-bold text-[#111827]">{ex.label}</h3>
                      <Link href={ex.href} className="text-[10px] font-semibold text-[#8B1538] uppercase tracking-wider hover:underline">
                        Browse More &rarr;
                      </Link>
                    </div>
                    <div className="bg-[#FAF7F2] rounded-xl p-4 border border-[#D4AF37]/5">
                      <Quote className="w-4 h-4 text-[#D4AF37]/20 mb-2" />
                      <p className="text-sm text-gray-600 leading-relaxed italic">
                        &ldquo;{ex.text}&rdquo;
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Standard content with paragraphs */}
            {section.type === undefined && section.content && (
              <div>
                {section.content.split('\n\n').filter(Boolean).map((para, pi) => {
                  // Check if line starts with ** for bold headings
                  if (para.trim().startsWith('**')) {
                    const headingMatch = para.trim().match(/^\*\*(.+?)\*\*/);
                    if (headingMatch) {
                      const rest = para.trim().slice(headingMatch[0].length);
                      return (
                        <div key={pi} className="mb-4">
                          <h3 className="text-base font-bold text-[#111827] font-playfair mb-2">{headingMatch[1]}</h3>
                          <p className="text-gray-600 leading-relaxed font-poppins text-sm sm:text-base">{rest}</p>
                        </div>
                      );
                    }
                  }
                  // Check if line starts with hyphen for bullet
                  if (para.trim().startsWith('- ')) {
                    return (
                      <p key={pi} className="text-gray-600 leading-relaxed font-poppins text-sm sm:text-base mb-2 pl-4 border-l-2 border-[#D4AF37]/30">
                        {para.trim().slice(2)}
                      </p>
                    );
                  }
                  return (
                    <p key={pi} className="text-gray-600 leading-relaxed font-poppins text-sm sm:text-base mb-4 last:mb-0">
                      {para.trim()}
                    </p>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </section>

      {/* ============================================================ */}
      {/* INTERNAL LINKS */}
      {/* ============================================================ */}
      <section className="max-w-6xl mx-auto px-5 pb-16">
        <div className="text-left mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-[0.25em]">Explore</span>
            <div className="h-px flex-1 bg-[#D4AF37]/20" />
          </div>
          <h3 className="text-2xl font-bold text-[#111827] font-playfair">
            Explore More Love Letters
          </h3>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {internalLinks.map((link, i) => {
            const Icon = link.icon;
            return (
              <Link
                key={i}
                href={link.href}
                className="group flex items-center gap-3 bg-white rounded-xl border border-[#D4AF37]/10 p-4 transition-all duration-300 hover:shadow-md hover:border-[#8B1538]/20"
              >
                <Icon className="w-4 h-4 text-[#8B1538] flex-shrink-0" />
                <span className="text-sm font-medium text-gray-700 group-hover:text-[#8B1538] transition-colors flex-1">
                  {link.label}
                </span>
                <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-[#8B1538] transition-colors flex-shrink-0" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* ============================================================ */}
      {/* RELATIONSHIP GRAPH — Cross-Silo Internal Linking */}
      {/* ============================================================ */}
      <section className="max-w-6xl mx-auto px-5 pb-16">
        <div className="text-left mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-[0.25em]">Relationship Graph</span>
            <div className="h-px flex-1 bg-[#D4AF37]/20" />
          </div>
          <h3 className="text-2xl font-bold text-[#111827] font-playfair">
            Explore More Of LoveVerse
          </h3>
          <p className="text-gray-400 text-sm mt-2 max-w-2xl">
            Love letters are just the beginning. Discover related guides, tools, and resources to deepen your relationship.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {relationshipGraphLinks.map((link, i) => {
            const Icon = link.icon;
            return (
              <Link
                key={i}
                href={link.href}
                className="group flex items-center gap-3 bg-white rounded-xl border border-[#D4AF37]/10 p-4 transition-all duration-300 hover:shadow-md hover:border-[#8B1538]/20"
              >
                <Icon className="w-4 h-4 text-[#8B1538] flex-shrink-0" />
                <span className="text-sm font-medium text-gray-700 group-hover:text-[#8B1538] transition-colors flex-1">
                  {link.label}
                </span>
                <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-[#8B1538] transition-colors flex-shrink-0" />
              </Link>
            );
          })}
        </div>
      </section>

      {/* ============================================================ */}
      {/* CONTINUE YOUR LOVE STORY — Cross-Silo Links */}
      {/* ============================================================ */}
      <section className="max-w-6xl mx-auto px-5 pb-24">
        <div className="text-left mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-[0.25em]">Continue Your Love Story</span>
            <div className="h-px flex-1 bg-[#D4AF37]/20" />
          </div>
          <h3 className="text-2xl font-bold text-[#111827] font-playfair">
            More Ways To Celebrate Love
          </h3>
          <p className="text-gray-400 text-sm mt-2 max-w-xl">
            Explore real love stories, curated date ideas, unforgettable proposals, and expert relationship advice.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link
            href="/love-stories"
            className="group relative overflow-hidden rounded-[24px] min-h-[180px] flex flex-col justify-end transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781807073/valentina-kondrasyuk-z_xjvBFgjRw-unsplash_o64k3t.jpg"
              alt="Romantic couple"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <Heart className="w-8 h-8 text-white mb-3 relative z-10 ml-6" />
            <h3 className="text-xl font-bold text-white font-playfair relative z-10 ml-6">Love Stories</h3>
            <p className="text-white/70 text-xs mt-1 relative z-10 ml-6 pb-6">Real stories of love, heartbreak, and happily ever after</p>
          </Link>

          <Link
            href="/date-ideas"
            className="group relative overflow-hidden rounded-[24px] min-h-[180px] flex flex-col justify-end transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804688/resized_ender-vatan-vzu-CXpBUTA-unsplash_svuimy.webp"
              alt="Romantic date"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/40 to-transparent" />
            <Heart className="w-8 h-8 text-[#D4AF37] mb-3 relative z-10 ml-6" />
            <h3 className="text-xl font-bold text-white font-playfair relative z-10 ml-6">Date Ideas</h3>
            <p className="text-gray-300 text-xs mt-1 relative z-10 ml-6 pb-6">Curated date ideas for every occasion and budget</p>
          </Link>

          <Link
            href="/proposal-ideas"
            className="group relative overflow-hidden rounded-[24px] min-h-[180px] flex flex-col justify-end transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1780932088/vows-on-the-move-p0vZplFhKYI-unsplash_sq5daj.jpg"
              alt="Proposal moment"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <Gem className="w-8 h-8 text-[#D4AF37] mb-3 relative z-10 ml-6" />
            <h3 className="text-xl font-bold text-white font-playfair relative z-10 ml-6">Proposal Ideas</h3>
            <p className="text-white/70 text-xs mt-1 relative z-10 ml-6 pb-6">Unforgettable proposals that will make them say yes</p>
          </Link>

          <Link
            href="/relationship-advice"
            className="group relative overflow-hidden rounded-[24px] min-h-[180px] flex flex-col justify-end transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781720411/resized_pexels-asyafilmco-19717358_nnsgvq.webp"
              alt="Relationship advice"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/90 via-[#111827]/40 to-transparent" />
            <HeartHandshake className="w-8 h-8 text-[#D4AF37] mb-3 relative z-10 ml-6" />
            <h3 className="text-xl font-bold text-white font-playfair relative z-10 ml-6">Relationship Advice</h3>
            <p className="text-gray-300 text-xs mt-1 relative z-10 ml-6 pb-6">Expert guidance for building lasting love</p>
          </Link>

          <Link
            href="/romantic-quotes"
            className="group relative overflow-hidden rounded-[24px] min-h-[180px] flex flex-col justify-end transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5"
          >
            <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781804190/resized_aurora-k-tLSO-XNGLOw-unsplash_pbm7hm.webp"
              alt="Romantic quotes"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#8B1538]/90 via-[#8B1538]/40 to-transparent" />
            <Quote className="w-8 h-8 text-white mb-3 relative z-10 ml-6" />
            <h3 className="text-xl font-bold text-white font-playfair relative z-10 ml-6">Romantic Quotes</h3>
            <p className="text-white/70 text-xs mt-1 relative z-10 ml-6 pb-6">Beautiful words for every romantic moment</p>
          </Link>

          <Link
            href="/love-letter-generator"
            className="group relative overflow-hidden rounded-[24px] min-h-[180px] flex flex-col justify-end transition-all duration-500 hover:shadow-xl hover:-translate-y-0.5"
          >
             <Image
              src="https://res.cloudinary.com/dsxxjksi2/image/upload/v1781808874/resized_thought-catalog-r9RmKAe65to-unsplash_pvpigq.webp"
              alt="Letter Generator"
              fill
              className="object-cover transition-all duration-700 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 33vw"
            />            <Sparkles className="w-8 h-8 text-[#D4AF37] mb-3 relative z-10 ml-6" />
            <h3 className="text-xl font-bold text-white font-playfair relative z-10 ml-6">Love Letter Generator</h3>
            <p className="text-gray-300 text-xs mt-1 relative z-10 ml-6 pb-6">AI-powered romantic letters crafted in seconds</p>
          </Link>
        </div>
      </section>

      {/* ============================================================ */}
      {/* EMOTIONAL TRANSITION */}
      {/* ============================================================ */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-5 text-center">
          <div className="w-12 h-px bg-[#D4AF37] mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] font-playfair leading-tight mb-4">
            A handwritten letter
            may be read in minutes,
          </h2>
          <div className="w-12 h-px bg-[#D4AF37] mx-auto my-6" />
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#111827] font-playfair leading-tight">
            but remembered
            for a lifetime.
          </h2>
        </div>
      </section>

      {/* ============================================================ */}
      {/* E-E-A-T — Editorial Trust Signal with Author Expertise */}
      {/* ============================================================ */}
      <section className="max-w-6xl mx-auto px-5 pb-20">
        <div className="bg-white rounded-[32px] border border-[#D4AF37]/10 p-8 sm:p-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
              <Shield className="w-5 h-5 text-[#D4AF37]" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-[#111827] font-playfair">Reviewed By Relationship Experts</h3>
              <p className="text-xs text-gray-400">Expert-reviewed for emotional authenticity & relationship science</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 mb-8">
            <div className="bg-[#FAF7F2] rounded-2xl p-6 border border-[#D4AF37]/10">
              <HeartPulse className="w-6 h-6 text-[#8B1538] mb-3" />
              <h4 className="text-base font-bold text-[#111827] font-playfair mb-2">Emotional Intimacy Research</h4>
              <p className="text-sm text-gray-500 leading-relaxed">
                Our love letters are designed using principles from relationship psychology research, which shows that written emotional expression strengthens bonds between partners and increases relationship satisfaction.
              </p>
            </div>
            <div className="bg-[#FAF7F2] rounded-2xl p-6 border border-[#D4AF37]/10">
              <Newspaper className="w-6 h-6 text-[#8B1538] mb-3" />
              <h4 className="text-base font-bold text-[#111827] font-playfair mb-2">Research-Backed Communication</h4>
              <p className="text-sm text-gray-500 leading-relaxed">
                Every guide and template incorporates evidence-based relationship communication techniques, helping couples express feelings more effectively and build healthier connections.
              </p>
            </div>
          </div>

          <p className="text-gray-600 leading-relaxed font-poppins text-sm sm:text-base max-w-6xl">
            Our team of relationship writers and communication specialists review every love letter template and guide to ensure emotional authenticity and scientific validity. Each romantic letter in our collection has been carefully crafted to resonate with real emotions, incorporate healthy relationship communication principles, and help you create meaningful connections with the people you love most. We're committed to providing content that not only helps you express your feelings but also strengthens your relationship through proven communication strategies.
          </p>

          <div className="flex flex-wrap items-center gap-6 mt-6 pt-6 border-t border-[#D4AF37]/10">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#8B1538]" />
              <span className="text-xs font-medium text-gray-700">Relationship Expert Reviewed</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-[#8B1538]" />
              <span className="text-xs font-medium text-gray-700">400+ Curated Letters</span>
            </div>
            <div className="flex items-center gap-2">
              <BookmarkCheck className="w-4 h-4 text-[#8B1538]" />
              <span className="text-xs font-medium text-gray-700">Research-Backed Guidance</span>
            </div>
            <div className="flex items-center gap-2">
              <CalendarDays className="w-4 h-4 text-[#8B1538]" />
              <span className="text-xs font-medium text-gray-700">Updated {updatedDate}</span>
            </div>
          </div>

          {/* Author Expertise */}
          <div className="mt-8 pt-8 border-t border-[#D4AF37]/10">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-[#8B1538]/10 flex items-center justify-center">
                <PenTool className="w-6 h-6 text-[#8B1538]" />
              </div>
              <div>
                <h4 className="text-base font-bold text-[#111827]">LoveVerse Editorial Team</h4>
                <p className="text-sm text-gray-400">Relationship Communication Specialists</p>
              </div>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed mt-4">
              The LoveVerse Editorial Team combines expertise in relationship psychology, communication science, and creative writing to produce guides that help couples strengthen their emotional bonds. Our writers and reviewers bring decades of combined experience in relationship counseling, interpersonal communication research, and content creation. Every piece of content on LoveVerse is thoroughly researched, carefully written, and reviewed for accuracy and emotional impact.
            </p>
            <Link
              href="/authors/loveverse-editorial-team"
              className="inline-block mt-4 text-xs font-semibold text-[#8B1538] uppercase tracking-wider hover:underline"
            >
              Meet Our Team &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* TOPICAL CLUSTERS — Love Letter Related Guides */}
      {/* ============================================================ */}
      <section className="max-w-6xl mx-auto px-5 pb-20">
        <div className="text-left mb-8">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-[0.25em]">Topical Clusters</span>
            <div className="h-px flex-1 bg-[#D4AF37]/20" />
          </div>
          <h3 className="text-2xl font-bold text-[#111827] font-playfair">
            Love Letter Guides & Resources
          </h3>
          <p className="text-gray-400 text-sm mt-2 max-w-xl">
            Deepen your knowledge with these essential love letter guides and related relationship topics.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: "How to Write a Love Letter", href: "#how-to-write" },
            { label: "Love Letter Ideas", href: "/love-letters/romantic-love-letters" },
            { label: "Love Letter Examples", href: "/love-letters/deep-love-letters" },
            { label: "Love Letter Templates", href: "/love-letter-generator" },
            { label: "Love Letter Format", href: "#how-to-write" },
            { label: "Common Love Letter Mistakes", href: "#guide-section-mistakes" },
            { label: "Short Love Letters", href: "/love-letters/romantic-love-letters" },
            { label: "Handwritten vs Digital Letters", href: "#guide-section-psychology" },
          ].map((item, i) => (
            <Link
              key={i}
              href={item.href}
              className="flex items-center gap-2 bg-white rounded-xl border border-[#D4AF37]/10 px-4 py-3 hover:shadow-md hover:border-[#8B1538]/20 transition-all duration-300"
            >
              <FileText className="w-3.5 h-3.5 text-[#8B1538] flex-shrink-0" />
              <span className="text-xs font-medium text-gray-700 hover:text-[#8B1538] transition-colors">{item.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* FAQ */}
      {/* ============================================================ */}
      <section className="max-w-6xl mx-auto px-5 pb-20">
        <div className="text-left mb-10">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[10px] font-semibold text-[#D4AF37] uppercase tracking-[0.25em]">Help Center</span>
            <div className="h-px flex-1 bg-[#D4AF37]/20" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#111827] font-playfair mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-400 max-w-6xl text-sm">
            Everything you need to know about writing the perfect love letter.
          </p>
        </div>

        <div className="space-y-3">
          {faqItems.map((item, i) => (
            <details
              key={i}
              className="group bg-white rounded-[24px] border border-[#D4AF37]/10 overflow-hidden transition-all duration-300 hover:border-[#8B1538]/20"
            >
              <summary className="px-6 py-5 cursor-pointer flex items-center justify-between text-[#111827] font-medium font-poppins text-sm">
                <span>{item.q}</span>
                <ChevronDown className="w-5 h-5 text-[#8B1538] transition-transform duration-300 group-open:rotate-180 flex-shrink-0 ml-4" />
              </summary>
              <div className="px-6 pb-5 text-gray-600 leading-relaxed font-poppins text-sm border-t border-[#D4AF37]/10 pt-4 group-open:bg-[#8B1538]/5">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* FINAL CTA */}
      {/* ============================================================ */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 bg-[#0F172A]" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-[#8B1538] rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#D4AF37] rounded-full blur-3xl" />
        </div>
        {/* Floating glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-6xl mx-auto px-5 text-center">
          <div className="inline-flex items-center gap-3 mb-8">
            <div className="w-px h-5 bg-[#D4AF37]" />
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#D4AF37] font-semibold">
              LOVEVERSE
            </span>
            <div className="w-px h-5 bg-[#D4AF37]" />
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white font-playfair leading-[0.95] mb-4">
            Every Love Story
            <br />
            <span className="bg-gradient-to-r from-[#BE185D] to-[#D4AF37] bg-clip-text text-transparent">
              Deserves Beautiful Words
            </span>
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-6xl mx-auto">
            Whether you're writing your first love letter or your hundredth, let your heart guide your words.
          </p>
          <p className="text-gray-500 text-sm mb-8">
            <Heart className="w-4 h-4 text-[#D4AF37] inline-block -mt-0.5 mr-1" fill="currentColor" />
            400+ love letters &bull; 20+ categories &bull; Free forever
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="#categories"
              className="px-8 py-4 bg-white/10 backdrop-blur-xl border border-white/20 text-white rounded-2xl font-medium hover:bg-white/20 transition-all shadow-xl inline-flex items-center gap-2"
            >
              Browse Letters
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/love-letter-generator"
              className="px-8 py-4 bg-gradient-to-r from-[#8B1538] to-[#BE185D] text-white rounded-2xl font-medium hover:from-[#6E112D] hover:to-[#A61B4A] transition-all shadow-xl shadow-[#8B1538]/20 inline-flex items-center gap-2"
            >
              <Wand2 className="w-4 h-4" />
              Generate Love Letter
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}