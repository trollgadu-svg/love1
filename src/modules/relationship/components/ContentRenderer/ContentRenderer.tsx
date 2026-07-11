import React from "react";
import { SmartImage } from "@/components/ui/SmartImage";
import { QuickAnswer } from "@/modules/relationship/types";
import { ArticleSection } from "../ArticleSection/ArticleSection";

type BlockType = 
  | 'heading'
  | 'paragraph'
  | 'image'
  | 'quote'
  | 'checklist'
  | 'warning'
  | 'expert-tip'
  | 'table'
  | 'definition'
  | 'timeline'
  | 'faq'
  | 'pros-cons'
  | 'callout'
  | 'numbered-steps'
  | 'comparison'
  | 'myth-vs-fact'
  | 'statistics'
  | 'summary'
  | 'video'
  | 'cta'
  | 'internal-links'
  | 'external-reference'
  | 'glossary'
  | 'accordion'
  | 'key-takeaways';

interface BaseBlock {
  id: string;
  type: BlockType;
}

export interface HeadingBlock extends BaseBlock {
  type: 'heading';
  level: 1 | 2 | 3;
  text: string;
}

export interface ParagraphBlock extends BaseBlock {
  type: 'paragraph';
  html: string;
}

export interface ImageBlock extends BaseBlock {
  type: 'image';
  src: string;
  alt: string;
  caption?: string;
}

export interface QuoteBlockData extends BaseBlock {
  type: 'quote';
  text: string;
  author: string;
  source?: string;
}

export interface ChecklistBlockData extends BaseBlock {
  type: 'checklist';
  title?: string;
  items: { id: string; text: string }[];
}

export interface WarningBlockData extends BaseBlock {
  type: 'warning';
  title: string;
  content: string;
  severity: 'info' | 'warning' | 'danger';
}

export interface ExpertTipBlock extends BaseBlock {
  type: 'expert-tip';
  title: string;
  content: string;
  authorName: string;
  authorCredentials: string;
}

export interface TableBlockData extends BaseBlock {
  type: 'table';
  headers: string[];
  rows: string[][];
  caption?: string;
}

export interface DefinitionBlock extends BaseBlock {
  type: 'definition';
  term: string;
  definition: string;
}

export interface TimelineBlock extends BaseBlock {
  type: 'timeline';
  title: string;
  events: { id: string; date: string; title: string; description: string }[];
}

export interface FAQBlockData extends BaseBlock {
  type: 'faq';
  question: string;
  answer: string;
}

export interface ProsConsBlock extends BaseBlock {
  type: 'pros-cons';
  title: string;
  pros: { id: string; text: string }[];
  cons: { id: string; text: string }[];
}

export interface CalloutBlock extends BaseBlock {
  type: 'callout';
  variant: 'info' | 'tip' | 'important' | 'warning';
  title: string;
  content: string;
}

export interface NumberedStepsBlock extends BaseBlock {
  type: 'numbered-steps';
  title: string;
  steps: { id: string; title: string; description: string }[];
}

export interface ComparisonBlock extends BaseBlock {
  type: 'comparison';
  title: string;
  items: { id: string; name: string; description: string; pros: string[]; cons: string[] }[];
}

export interface MythVsFactBlock extends BaseBlock {
  type: 'myth-vs-fact';
  title: string;
  items: { id: string; myth: string; fact: string }[];
}

export interface StatisticsBlock extends BaseBlock {
  type: 'statistics';
  title: string;
  stats: { id: string; value: string; label: string; source?: string }[];
}

export interface VideoBlock extends BaseBlock {
  type: 'video';
  url: string;
  title?: string;
  description?: string;
}

export interface CTABlock extends BaseBlock {
  type: 'cta';
  headline: string;
  description: string;
  buttonText: string;
  buttonUrl: string;
  variant?: 'primary' | 'secondary';
}

export interface InternalLinksBlock extends BaseBlock {
  type: 'internal-links';
  title?: string;
  links: { id: string; title: string; href: string; description?: string }[];
}

export interface ExternalReferenceBlock extends BaseBlock {
  type: 'external-reference';
  title: string;
  url: string;
  source: string;
  publishedAt: string;
}

export interface GlossaryBlock extends BaseBlock {
  type: 'glossary';
  terms: { id: string; term: string; definition: string }[];
}

export interface AccordionBlock extends BaseBlock {
  type: 'accordion';
  title?: string;
  items: { id: string; question: string; answer: string }[];
}

export interface KeyTakeawaysBlockData extends BaseBlock {
  type: 'key-takeaways';
  items: string[];
}

export type ContentBlock = 
  | HeadingBlock
  | ParagraphBlock
  | ImageBlock
  | QuoteBlockData
  | ChecklistBlockData
  | WarningBlockData
  | ExpertTipBlock
  | TableBlockData
  | DefinitionBlock
  | TimelineBlock
  | FAQBlockData
  | ProsConsBlock
  | CalloutBlock
  | NumberedStepsBlock
  | ComparisonBlock
  | MythVsFactBlock
  | StatisticsBlock
  | VideoBlock
  | CTABlock
  | InternalLinksBlock
  | ExternalReferenceBlock
  | GlossaryBlock
  | AccordionBlock
  | KeyTakeawaysBlockData;

interface ContentRendererProps {
  quickAnswer?: QuickAnswer;
  blocks?: ContentBlock[];
  keyTakeaways?: string[];
  summary?: string;
  faqs?: FAQBlockData[];
  checklist?: ChecklistBlockData[];
  expertTips?: ExpertTipBlock[];
  warnings?: WarningBlockData[];
  quotes?: QuoteBlockData[];
  tables?: TableBlockData[];
  sections?: { id: string; title: string; content: string; blocks?: ContentBlock[] }[];
}

export function ContentRenderer({
  quickAnswer,
  blocks = [],
  keyTakeaways,
  summary,
  faqs,
  checklist,
  expertTips,
  warnings,
  quotes,
  tables,
  sections,
}: ContentRendererProps) {
  const renderBlock = (block: ContentBlock) => {
    const blockKey = `${block.type}-${block.id}`;
    
    switch (block.type) {
      case 'heading':
        return <HeadingComponent key={blockKey} {...block} />;
      case 'paragraph':
        return <ParagraphComponent key={blockKey} {...block} />;
      case 'image':
        return <ImageComponent key={blockKey} {...block} />;
      case 'quote':
        return <QuoteComponent key={blockKey} {...block} />;
      case 'checklist':
        return <ChecklistBlock key={blockKey} {...block} />;
      case 'warning':
        return <WarningComponent key={blockKey} {...block} />;
      case 'expert-tip':
        return <ExpertTipComponent key={blockKey} {...block} />;
      case 'table':
        return <TableComponent key={blockKey} {...block} />;
      case 'definition':
        return <DefinitionComponent key={blockKey} {...block} />;
      case 'timeline':
        return <TimelineComponent key={blockKey} {...block} />;
      case 'faq':
        return <FAQComponent key={blockKey} {...block} />;
      case 'pros-cons':
        return <ProsConsComponent key={blockKey} {...block} />;
      case 'callout':
        return <CalloutComponent key={blockKey} {...block} />;
      case 'numbered-steps':
        return <NumberedStepsComponent key={blockKey} {...block} />;
      case 'comparison':
        return <ComparisonComponent key={blockKey} {...block} />;
      case 'myth-vs-fact':
        return <MythVsFactComponent key={blockKey} {...block} />;
      case 'statistics':
        return <StatisticsComponent key={blockKey} {...block} />;
      case 'video':
        return <VideoComponent key={blockKey} {...block} />;
      case 'cta':
        return <CTAComponent key={blockKey} {...block} />;
      case 'internal-links':
        return <InternalLinksComponent key={blockKey} {...block} />;
      case 'external-reference':
        return <ExternalReferenceComponent key={blockKey} {...block} />;
      case 'glossary':
        return <GlossaryComponent key={blockKey} {...block} />;
      case 'accordion':
        return <AccordionComponent key={blockKey} {...block} />;
      case 'key-takeaways':
        return <KeyTakeawaysComponent key={blockKey} {...block} />;
      default:
        return null;
    }
  };

  return (
    <div className="article-content space-y-8">
      {quickAnswer && (
        <QuickAnswerBlock data={quickAnswer} />
      )}

      {sections?.map((section) => (
        <ArticleSection
          key={section.id}
          id={section.id}
          title={section.title}
          content={section.content}
        >
          {section.blocks?.map((block) => renderBlock(block))}
        </ArticleSection>
      ))}

      {blocks.map((block) => renderBlock(block))}

      {keyTakeaways && keyTakeaways.length > 0 && (
        <KeyTakeawaysSection items={keyTakeaways} />
      )}

      {summary && <SummaryBlock content={summary} />}

      {expertTips && expertTips.length > 0 && (
        <div className="space-y-4">
          {expertTips.map((tip) => (
            <div key={tip.id} className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-6">
              <h3 className="text-lg font-semibold text-amber-400 mb-2">{tip.title}</h3>
              <p className="text-slate-300 mb-3">{tip.content}</p>
              {tip.authorName && (
                <div className="text-sm text-slate-400">
                  — {tip.authorName}
                  {tip.authorCredentials && <span className="text-slate-500">, {tip.authorCredentials}</span>}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {warnings && warnings.length > 0 && (
        <div className="space-y-4">
          {warnings.map((warning) => (
            <div key={warning.id} className={`rounded-xl border p-6 ${
              warning.severity === 'danger' 
                ? 'border-rose-500/20 bg-rose-500/5' 
                : warning.severity === 'warning'
                ? 'border-amber-500/20 bg-amber-500/5'
                : 'border-sky-500/20 bg-sky-500/5'
            }`}>
              <h3 className="text-lg font-semibold text-white mb-2">{warning.title}</h3>
              <p className="text-slate-300">{warning.content}</p>
            </div>
          ))}
        </div>
      )}

      {checklist && checklist.length > 0 && (
        <div className="space-y-8">
          {checklist.map((block) => (
            <ChecklistBlock key={block.id} title={block.title} items={block.items} />
          ))}
        </div>
      )}

      {quotes && quotes.length > 0 && (
        <div className="space-y-6">
          {quotes.map((quote) => (
            <QuoteComponent key={quote.id} {...quote} />
          ))}
        </div>
      )}

      {faqs && faqs.length > 0 && (
        <div className="space-y-4">
          {faqs.map((faq) => (
            <FAQComponent key={faq.id} {...faq} />
          ))}
        </div>
      )}

      {tables && tables.length > 0 && (
        <div className="space-y-6">
          {tables.map((table) => (
            <TableComponent key={table.id} {...table} />
          ))}
        </div>
      )}
    </div>
  );
}

function QuickAnswerBlock({ data }: { data: QuickAnswer }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-6 sm:p-8">
      <h3 className="text-lg font-semibold text-white mb-2">Quick Answer</h3>
      <p className="text-slate-300">{data.answer}</p>
      {data.detailedAnswer && (
        <p className="text-slate-400 mt-3">{data.detailedAnswer}</p>
      )}
    </div>
  );
}

function HeadingComponent({ level, text }: HeadingBlock) {
  const sizes: Record<number, string> = {
    1: 'text-3xl sm:text-4xl font-bold text-white',
    2: 'text-2xl sm:text-3xl font-bold text-white',
    3: 'text-xl sm:text-2xl font-semibold text-white',
  };
  
  switch (level) {
    case 1:
      return React.createElement('h1', { className: `${sizes[1]} mb-4` }, text);
    case 2:
      return React.createElement('h2', { className: `${sizes[2]} mb-4` }, text);
    case 3:
      return React.createElement('h3', { className: `${sizes[3]} mb-4` }, text);
    default:
      return React.createElement('h2', { className: `${sizes[2]} mb-4` }, text);
  }
}

function ParagraphComponent({ html }: ParagraphBlock) {
  return (
    <div 
      className="prose prose-invert max-w-none text-slate-300 leading-relaxed"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function ImageComponent({ src, alt, caption }: ImageBlock) {
  return (
    <figure className="my-8">
      <SmartImage
        src={src} 
        alt={alt} 
        variant="gallery"
        sizes="(min-width: 1280px) 800px, (min-width: 768px) 90vw, 100vw"
        className="w-full rounded-xl border border-white/10"
        loading="lazy"
      />
      {caption && (
        <figcaption className="text-center text-sm text-slate-400 mt-3">{caption}</figcaption>
      )}
    </figure>
  );
}

function QuoteComponent({ text, author, source }: QuoteBlockData) {
  return (
    <div className="my-8 rounded-xl border border-white/10 bg-white/5 p-6 sm:p-8">
      <blockquote className="text-xl sm:text-2xl text-white italic leading-relaxed mb-4">
        "{text}"
      </blockquote>
      {author && (
        <div className="text-slate-400">
          — {author}
          {source && <span className="text-slate-500">, {source}</span>}
        </div>
      )}
    </div>
  );
}

function ChecklistBlock({ title, items }: { title?: string; items: readonly { id: string; text: string }[] }) {
  return (
    <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-6 sm:p-8">
      {title && <h3 className="text-lg font-semibold text-emerald-400 mb-4">{title}</h3>}
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.id} className="flex items-start gap-3">
            <div className="w-5 h-5 rounded border-2 border-emerald-500/50 flex-shrink-0 mt-0.5" />
            <span className="text-slate-200 leading-relaxed">{item.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function WarningComponent({ title, content, severity }: WarningBlockData) {
  return (
    <div className={`rounded-xl border p-6 ${
      severity === 'danger' 
        ? 'border-rose-500/20 bg-rose-500/5' 
        : severity === 'warning'
        ? 'border-amber-500/20 bg-amber-500/5'
        : 'border-sky-500/20 bg-sky-500/5'
    }`}>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-slate-300">{content}</p>
    </div>
  );
}

function ExpertTipComponent({ title, content, authorName, authorCredentials }: ExpertTipBlock) {
  return (
    <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-6 sm:p-8">
      <h3 className="text-lg font-semibold text-amber-400 mb-2">{title}</h3>
      <p className="text-slate-300 mb-3">{content}</p>
      {(authorName || authorCredentials) && (
        <div className="text-sm text-slate-400">
          {authorName && <span>— {authorName}</span>}
          {authorName && authorCredentials && <span>, </span>}
          {authorCredentials && <span className="text-slate-500">{authorCredentials}</span>}
        </div>
      )}
    </div>
  );
}

function TableComponent({ headers, rows, caption }: TableBlockData) {
  return (
    <div className="overflow-x-auto">
      {caption && <p className="text-sm text-slate-400 mb-2">{caption}</p>}
      <table className="w-full border-collapse border border-white/10">
        <thead>
          <tr className="bg-white/5">
            {headers.map((header, i) => (
              <th key={i} className="border border-white/10 px-4 py-2 text-left text-white font-semibold">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="odd:bg-white/[0.02] even:bg-white/5">
              {row.map((cell, j) => (
                <td key={j} className="border border-white/10 px-4 py-2 text-slate-300">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DefinitionComponent({ term, definition }: DefinitionBlock) {
  return (
    <div className="rounded-lg border-l-4 border-sky-500 bg-sky-500/5 p-4 sm:p-6">
      <dt className="text-lg font-semibold text-sky-400 mb-2">{term}</dt>
      <dd className="text-slate-300">{definition}</dd>
    </div>
  );
}

function TimelineComponent({ title, events }: TimelineBlock) {
  return (
    <div className="my-8">
      {title && <h3 className="text-lg font-semibold text-white mb-6">{title}</h3>}
      <div className="space-y-6">
        {events.map((event) => (
          <div key={event.id} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-rose-500 mt-1.5" />
              <div className="w-0.5 h-full bg-white/10" />
            </div>
            <div className="pb-6">
              <div className="text-sm text-slate-400 mb-1">{event.date}</div>
              <h4 className="text-white font-semibold mb-1">{event.title}</h4>
              <p className="text-slate-300 text-sm">{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FAQComponent({ question, answer }: FAQBlockData) {
  return (
    <div className="rounded-lg border border-white/10 bg-white/5 p-4 sm:p-6">
      <h4 className="text-lg font-semibold text-white mb-2">{question}</h4>
      <p className="text-slate-300">{answer}</p>
    </div>
  );
}

function ProsConsComponent({ title, pros, cons }: ProsConsBlock) {
  return (
    <div className="grid md:grid-cols-2 gap-6 my-8">
      <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-6">
        <h4 className="text-lg font-semibold text-emerald-400 mb-4">Pros</h4>
        <ul className="space-y-2">
          {pros.map((item) => (
            <li key={item.id} className="flex items-start gap-2 text-slate-300">
              <svg className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75" />
              </svg>
              {item.text}
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl border border-rose-500/20 bg-rose-500/5 p-6">
        <h4 className="text-lg font-semibold text-rose-400 mb-4">Cons</h4>
        <ul className="space-y-2">
          {cons.map((item) => (
            <li key={item.id} className="flex items-start gap-2 text-slate-300">
              <svg className="w-5 h-5 text-rose-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75 4.5 15m0 0h5.25m-5.25 0v-5.25" />
              </svg>
              {item.text}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CalloutComponent({ variant, title, content }: CalloutBlock) {
  const colors = {
    info: 'border-sky-500/30 bg-sky-500/5',
    tip: 'border-emerald-500/30 bg-emerald-500/5',
    important: 'border-purple-500/30 bg-purple-500/5',
    warning: 'border-amber-500/30 bg-amber-500/5',
  };
  
  return (
    <div className={`rounded-xl border p-6 ${colors[variant] || colors.info}`}>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-slate-200">{content}</p>
    </div>
  );
}

function NumberedStepsComponent({ title, steps }: NumberedStepsBlock) {
  return (
    <div className="my-8">
      {title && <h3 className="text-lg font-semibold text-white mb-6">{title}</h3>}
      <ol className="space-y-4">
        {steps.map((step, idx) => (
          <li key={step.id} className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-rose-500 to-purple-500 flex items-center justify-center text-white font-bold">
              {idx + 1}
            </div>
            <div className="flex-1 pt-1">
              <h4 className="text-white font-semibold mb-1">{step.title}</h4>
              <p className="text-slate-300 text-sm">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ComparisonComponent({ title, items }: ComparisonBlock) {
  return (
    <div className="my-8">
      {title && <h3 className="text-lg font-semibold text-white mb-6">{title}</h3>}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((item) => (
          <div key={item.id} className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h4 className="text-white font-semibold mb-2">{item.name}</h4>
            <p className="text-slate-300 text-sm mb-4">{item.description}</p>
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-emerald-400 font-medium">Pros: </span>
                <span className="text-slate-300">{item.pros.join(', ')}</span>
              </div>
              <div>
                <span className="text-rose-400 font-medium">Cons: </span>
                <span className="text-slate-300">{item.cons.join(', ')}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MythVsFactComponent({ title, items }: MythVsFactBlock) {
  return (
    <div className="my-8">
      {title && <h3 className="text-lg font-semibold text-white mb-6">{title}</h3>}
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.id} className="grid md:grid-cols-2 gap-4">
            <div className="rounded-lg border border-rose-500/20 bg-rose-500/5 p-4">
              <div className="text-rose-400 font-semibold text-sm mb-1">Myth</div>
              <p className="text-slate-300">{item.myth}</p>
            </div>
            <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-4">
              <div className="text-emerald-400 font-semibold text-sm mb-1">Fact</div>
              <p className="text-slate-300">{item.fact}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StatisticsComponent({ title, stats }: StatisticsBlock) {
  return (
    <div className="my-8">
      {title && <h3 className="text-lg font-semibold text-white mb-6">{title}</h3>}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.id} className="rounded-xl border border-white/10 bg-white/5 p-6 text-center">
            <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
            <div className="text-sm text-slate-400 mb-1">{stat.label}</div>
            {stat.source && <div className="text-xs text-slate-500">Source: {stat.source}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

function VideoComponent({ url, title, description }: VideoBlock) {
  return (
    <div className="my-8">
      {title && <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>}
      <div className="aspect-video rounded-xl overflow-hidden border border-white/10">
        <iframe
          src={url}
          title={title}
          className="w-full h-full"
          allowFullScreen
        />
      </div>
      {description && <p className="text-slate-400 text-sm mt-2">{description}</p>}
    </div>
  );
}

function CTAComponent({ headline, description, buttonText, buttonUrl, variant = 'primary' }: CTABlock) {
  const bgClass = variant === 'primary' 
    ? 'bg-gradient-to-r from-rose-500 to-purple-500' 
    : 'bg-white/5 border border-white/10';
  
  return (
    <div className={`rounded-xl p-6 sm:p-8 ${bgClass}`}>
      <h3 className="text-xl font-bold text-white mb-2">{headline}</h3>
      <p className="text-slate-200 mb-4">{description}</p>
      <a
        href={buttonUrl}
        className="inline-flex items-center px-6 py-3 rounded-lg bg-white text-rose-600 font-semibold hover:bg-slate-100 transition-colors"
      >
        {buttonText}
      </a>
    </div>
  );
}

function InternalLinksComponent({ title, links }: InternalLinksBlock) {
  return (
    <div className="my-8 rounded-xl border border-white/10 bg-white/5 p-6">
      {title && <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>}
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.id}>
            <a href={link.href} className="text-rose-400 hover:text-rose-300 transition-colors">
              {link.title}
            </a>
            {link.description && <p className="text-slate-400 text-sm mt-1">{link.description}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ExternalReferenceComponent({ title, url, source, publishedAt }: ExternalReferenceBlock) {
  return (
    <div className="my-6 rounded-lg border border-white/10 bg-white/5 p-4">
      <a href={url} target="_blank" rel="noopener noreferrer" className="text-rose-400 hover:text-rose-300 transition-colors">
        {title}
      </a>
      <div className="text-slate-400 text-sm mt-1">
        {source} • {new Date(publishedAt).toLocaleDateString()}
      </div>
    </div>
  );
}

function GlossaryComponent({ terms }: GlossaryBlock) {
  return (
    <div className="my-8 rounded-xl border border-white/10 bg-white/5 p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Glossary</h3>
      <dl className="space-y-4">
        {terms.map((item) => (
          <div key={item.id} className="border-b border-white/10 pb-3 last:border-0 last:pb-0">
            <dt className="text-sky-400 font-semibold mb-1">{item.term}</dt>
            <dd className="text-slate-300 text-sm">{item.definition}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function AccordionComponent({ title, items }: AccordionBlock) {
  return (
    <div className="my-8 rounded-xl border border-white/10 bg-white/5 p-6">
      {title && <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>}
      <div className="space-y-3">
        {items.map((item) => (
          <details key={item.id} className="group border border-white/10 rounded-lg">
            <summary className="p-4 cursor-pointer text-white font-medium hover:bg-white/5 transition-colors">
              {item.question}
            </summary>
            <div className="p-4 pt-0 text-slate-300 border-t border-white/10">
              {item.answer}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}

function KeyTakeawaysComponent({ items }: KeyTakeawaysBlockData) {
  return <KeyTakeawaysSection items={items} />;
}

function KeyTakeawaysSection({ items }: { items: string[] }) {
  return (
    <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-6 sm:p-8">
      <h3 className="text-lg font-semibold text-emerald-400 mb-4">Key Takeaways</h3>
      <ul className="space-y-2">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2 text-slate-300">
            <svg className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75" />
            </svg>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SummaryBlock({ content }: { content: string }) {
  return (
    <div className="rounded-xl border border-sky-500/20 bg-sky-500/5 p-6 sm:p-8">
      <h3 className="text-lg font-semibold text-sky-400 mb-2">Summary</h3>
      <p className="text-slate-300">{content}</p>
    </div>
  );
}
