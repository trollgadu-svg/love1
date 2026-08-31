export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  /** Lucide icon name, resolved at render time. */
  icon: string;
  /** Accent key from constants (rose | gold | purple | emerald | sky | amber). */
  color: string;
  articleCount: number;
  parentCategory?: string;
  metaTitle?: string;
  metaDescription?: string;
  /** Surfaced prominently on the hub home grid. */
  featured?: boolean;
  /** Editorial cover image for the category card / hero. */
  heroImage?: string;
  /** Short, scannable promise shown on category cards. */
  tagline?: string;
  /** Page-level H1 heading rendered in the category hero. */
  h1?: string;
}

export interface Author {
  id: string;
  name: string;
  /** Professional title, e.g. "Licensed Relationship Therapist". */
  title?: string;
  credentials: string;
  bio: string;
  avatar: string;
  expertise: string[];
  /** Years of experience, used for E-E-A-T signalling. */
  yearsExperience?: number;
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
    instagram?: string;
    website?: string;
  };
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  excerpt: string;
  content: ArticleContent;
  category: Category;
  author: Author;
  publishedAt: string;
  updatedAt: string;
  readingTime: number;
  featuredImage: string;
  images: string[];
  tags: string[];
  relatedArticles: string[];
  seo: SEOData;
  factChecked: boolean;
  factCheckedBy?: string;
  references?: Reference[];
  /** @phase4 Topic Cluster Engine fields */
  pillarArticle?: boolean;
  clusterId?: string;
  searchIntent?: 'Informational' | 'Navigational' | 'Commercial';
  difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
  readingLevel?: 'Basic' | 'Intermediate' | 'Advanced';
  lastReviewed?: string;
  reviewedBy?: string;
  relatedKeywords?: string[];
  peopleAlsoAsk?: FAQ[];
  aiSummary?: string;
  featuredSnippetAnswer?: string;
}

export interface ArticleContent {
  quickAnswer?: QuickAnswer;
  sections: Section[];
  keyTakeaways?: string[];
  summary?: string;
  faqs?: FAQ[];
  checklist?: ChecklistItem[];
  expertTips?: ExpertTip[];
  warnings?: WarningBox[];
  quotes?: Quote[];
  tables?: Table[];
  blocks?: ContentBlock[];
  callouts?: Callout[];
  images?: ArticleImage[];
  cards?: ArticleCard[];
  examples?: ExampleBlock[];
  notes?: NoteBlock[];
  actionBoxes?: ActionBox[];
  relatedLinks?: RelatedLink[];
  references?: Reference[];
}

export interface QuickAnswer {
  question: string;
  answer: string;
  detailedAnswer?: string;
}

export interface Section {
  id: string;
  title: string;
  content: string;
  subsections?: Section[];
  sections?: Section[];
  blocks?: ContentBlock[];
  expertTip?: ExpertTip;
  expertTips?: ExpertTip[];
  warning?: WarningBox;
  warnings?: WarningBox[];
  example?: string;
  examples?: ExampleBlock[] | string[];
  callout?: Callout;
  callouts?: Callout[];
  listItems?: string[];
  orderedListItems?: string[];
  unorderedListItems?: string[];
  checklist?: ChecklistItem[];
  quotes?: Quote[];
  tables?: Table[];
  images?: ArticleImage[];
  cards?: ArticleCard[];
  miniSummary?: string;
  summary?: string;
  highlights?: HighlightBox[];
  codeBlocks?: CodeBlock[];
  relatedLinks?: RelatedLink[];
  actionBoxes?: ActionBox[];
  notes?: NoteBlock[];
  references?: Reference[];
}

export interface ExpertTip {
  id: string;
  title: string;
  content: string;
  authorName: string;
  authorCredentials: string;
}

export interface WarningBox {
  id: string;
  type: 'warning' | 'danger' | 'info';
  title: string;
  content: string;
}

export interface Callout {
  id: string;
  type: 'info' | 'tip' | 'important';
  title: string;
  content: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface ChecklistItem {
  id: string;
  text: string;
  checked: boolean;
}

export interface Quote {
  id: string;
  text: string;
  author: string;
  source?: string;
}

export interface Table {
  id: string;
  headers: string[];
  rows: string[][];
  caption?: string;
}

export type ContentBlock =
  | TextBlock
  | HeadingBlock
  | ImageBlock
  | QuoteBlock
  | ListBlock
  | ChecklistBlock
  | WarningBlock
  | TipBlock
  | CalloutBlock
  | TableBlock
  | ExampleBlock
  | SummaryBlock
  | CardBlock
  | StepsBlock
  | HighlightBlock
  | CodeBlock
  | RelatedLinksBlock
  | ActionBoxBlock
  | NoteBlock
  | ReferenceBlock;

export interface TextBlock {
  id: string;
  type: 'paragraph' | 'text' | 'markdown';
  content?: string;
  text?: string;
}

export interface HeadingBlock {
  id: string;
  type: 'heading';
  level?: 2 | 3 | 4 | 5 | 6;
  title?: string;
  text?: string;
}

export interface ImageBlock extends ArticleImage {
  id: string;
  type: 'image';
}

export interface QuoteBlock extends Quote {
  type: 'quote';
}

export interface ListBlock {
  id: string;
  type: 'list' | 'ordered-list' | 'unordered-list';
  title?: string;
  ordered?: boolean;
  items: string[] | ChecklistItem[];
}

export interface ChecklistBlock {
  id: string;
  type: 'checklist';
  title?: string;
  items: ChecklistItem[] | string[];
}

export interface WarningBlock extends WarningBox {
  type: 'warning' | 'danger' | 'info';
}

export interface TipBlock extends ExpertTip {
  type: 'tip' | 'expert-tip';
}

export interface CalloutBlock {
  id: string;
  type: 'callout';
  variant?: Callout['type'];
  title: string;
  content: string;
}

export interface TableBlock extends Table {
  type: 'table';
}

export interface ExampleBlock {
  id: string;
  type?: 'example';
  title?: string;
  content: string;
}

export interface SummaryBlock {
  id: string;
  type: 'summary' | 'mini-summary';
  title?: string;
  content: string;
}

export interface ArticleCard {
  id: string;
  title: string;
  content?: string;
  description?: string;
  href?: string;
  items?: string[];
}

export interface CardBlock extends ArticleCard {
  type: 'card' | 'cards';
  cards?: ArticleCard[];
}

export interface StepsBlock {
  id: string;
  type: 'steps' | 'numbered-steps';
  title?: string;
  steps: Array<string | { id: string; title?: string; content?: string; description?: string }>;
}

export interface HighlightBox {
  id: string;
  title?: string;
  content: string;
  type?: 'highlight' | 'important' | 'success';
}

export interface HighlightBlock extends HighlightBox {
  type: 'highlight' | 'important' | 'success';
}

export interface CodeBlock {
  id: string;
  type?: 'code';
  language?: string;
  code?: string;
  content?: string;
  caption?: string;
}

export interface RelatedLink {
  id: string;
  title: string;
  href: string;
  description?: string;
}

export interface RelatedLinksBlock {
  id: string;
  type: 'related-links';
  title?: string;
  links: RelatedLink[];
}

export interface ActionBox {
  id: string;
  title: string;
  content?: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
  href?: string;
}

export interface ActionBoxBlock extends ActionBox {
  type: 'action-box' | 'cta';
}

export interface NoteBlock {
  id: string;
  type?: 'note';
  title?: string;
  content: string;
}

export interface ReferenceBlock extends Reference {
  type: 'reference';
}

export interface ArticleImage {
  id?: string;
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

export interface Reference {
  id: string;
  title: string;
  url: string;
  source: string;
  publishedAt: string;
}

export interface SEOData {
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  ogImageAlt: string;
  keywords: string[];
  schemaType: 'Article' | 'FAQPage' | 'WebPage';
}

export interface BreadcrumbItem {
  label: string;
  href: string;
}

export interface TableOfContents {
  id: string;
  title: string;
  level: number;
  children?: TableOfContents[];
}



