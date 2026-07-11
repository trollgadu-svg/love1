import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  ExternalLink,
  Info,
  Lightbulb,
  Link as LinkIcon,
  ListChecks,
  Quote as QuoteIcon,
  Sparkles,
} from "lucide-react";
import type {
  ActionBox,
  ArticleCard,
  ArticleImage,
  Callout,
  ChecklistItem,
  CodeBlock,
  ExpertTip,
  HighlightBox,
  Quote,
  Reference,
  Table,
  WarningBox,
} from "@/modules/relationship/types";
import { inlineMarkdownToHtml, slugify } from "@/modules/relationship/utils";
import { SmartImage } from "@/components/ui/SmartImage";

type RichRecord = Record<string, unknown>;
type RichSection = RichRecord & {
  id?: string;
  title?: string;
  content?: string;
  subsections?: unknown;
  sections?: unknown;
  blocks?: unknown;
  expertTip?: unknown;
  expertTips?: unknown;
  warning?: unknown;
  warnings?: unknown;
  example?: unknown;
  examples?: unknown;
  callout?: unknown;
  callouts?: unknown;
  listItems?: unknown;
  orderedListItems?: unknown;
  unorderedListItems?: unknown;
  checklist?: unknown;
  quotes?: unknown;
  tables?: unknown;
  images?: unknown;
  cards?: unknown;
  miniSummary?: unknown;
  summary?: unknown;
  highlights?: unknown;
  codeBlocks?: unknown;
  relatedLinks?: unknown;
  actionBoxes?: unknown;
  notes?: unknown;
  references?: unknown;
};

export interface ArticleSectionProps extends RichSection {
  children?: React.ReactNode;
  depth?: number;
}

const textBlockClass = "text-slate-300 leading-8 sm:leading-9 text-[1.03rem]";
const panelClass =
  "rounded-xl border border-white/10 bg-slate-900/55 p-5 sm:p-7 shadow-[0_18px_60px_rgba(0,0,0,0.18)]";

export function ArticleSection({
  id,
  title,
  content,
  children,
  depth = 0,
  ...section
}: ArticleSectionProps) {
  const anchorId = id || (title ? slugify(title) : undefined);
  const headingClass = [
    "font-bold text-white tracking-normal leading-tight",
    depth === 0
      ? "text-3xl sm:text-4xl"
      : depth === 1
        ? "text-2xl sm:text-3xl"
        : "text-xl sm:text-2xl",
  ].join(" ");
  const nestedSections = getArray<RichSection>(section.subsections).concat(
    getArray<RichSection>(section.sections)
  );

  return (
    <section
      id={anchorId}
      className={[
        "group scroll-mt-28",
        depth === 0 ? "mb-16 sm:mb-20" : "mt-10 sm:mt-12",
      ].join(" ")}
    >
      {title && (
        <div className={depth === 0 ? "mb-6 sm:mb-8" : "mb-4 sm:mb-5"}>
          <div className="mb-3 h-px w-full bg-gradient-to-r from-rose-400/40 via-white/10 to-transparent" />
          {depth === 0 ? (
            <h2 className={headingClass}>{title}</h2>
          ) : depth === 1 ? (
            <h3 className={headingClass}>{title}</h3>
          ) : depth === 2 ? (
            <h4 className={headingClass}>{title}</h4>
          ) : depth === 3 ? (
            <h5 className={headingClass}>{title}</h5>
          ) : (
            <h6 className={headingClass}>{title}</h6>
          )}
        </div>
      )}

      <div className="space-y-7">
        {typeof content === "string" && <RichText content={content} />}
        {children}
        <SectionDynamicContent section={section} />
        {nestedSections.map((subsection, index) => (
          <ArticleSection
            key={getStableKey(subsection, index, "section")}
            {...subsection}
            depth={depth + 1}
          />
        ))}
      </div>
    </section>
  );
}

export function RichText({ content }: { content?: string }) {
  if (!content?.trim()) return null;

  return <>{parseRichText(content)}</>;
}

function parseRichText(content: string) {
  const lines = content.replace(/\r\n/g, "\n").split("\n");
  const nodes: React.ReactNode[] = [];
  let index = 0;

  const readUntilBlank = (start: number) => {
    const chunk: string[] = [];
    let cursor = start;
    while (cursor < lines.length && lines[cursor].trim()) {
      if (chunk.length > 0 && isBlockStart(lines[cursor])) break;
      chunk.push(lines[cursor]);
      cursor += 1;
    }
    return { chunk, cursor };
  };

  while (index < lines.length) {
    const raw = lines[index];
    const line = raw.trim();

    if (!line) {
      index += 1;
      continue;
    }

    if (line.startsWith("```")) {
      const language = line.replace(/^```/, "").trim();
      const code: string[] = [];
      index += 1;
      while (index < lines.length && !lines[index].trim().startsWith("```")) {
        code.push(lines[index]);
        index += 1;
      }
      index += 1;
      nodes.push(
        <CodePanel
          key={`code-${index}`}
          block={{ id: `code-${index}`, language, code: code.join("\n") }}
        />
      );
      continue;
    }

    if (/^(---|\*\*\*|___)$/.test(line)) {
      nodes.push(
        <hr
          key={`hr-${index}`}
          className="my-8 border-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
        />
      );
      index += 1;
      continue;
    }

    const heading = /^(#{2,6})\s+(.+)$/.exec(line);
    if (heading) {
      const level = Math.min(heading[1].length, 6);
      const headingClass = "scroll-mt-28 pt-3 text-2xl sm:text-3xl font-bold text-white leading-tight";
      const headingContent = inlineMarkup(heading[2]);
      const headingId = slugify(heading[2]);
      if (level === 2) {
        nodes.push(<h2 key={`heading-${index}`} id={headingId} className={headingClass} dangerouslySetInnerHTML={{ __html: headingContent }} />);
      } else if (level === 3) {
        nodes.push(<h3 key={`heading-${index}`} id={headingId} className={headingClass} dangerouslySetInnerHTML={{ __html: headingContent }} />);
      } else if (level === 4) {
        nodes.push(<h4 key={`heading-${index}`} id={headingId} className={headingClass} dangerouslySetInnerHTML={{ __html: headingContent }} />);
      } else if (level === 5) {
        nodes.push(<h5 key={`heading-${index}`} id={headingId} className={headingClass} dangerouslySetInnerHTML={{ __html: headingContent }} />);
      } else {
        nodes.push(<h6 key={`heading-${index}`} id={headingId} className={headingClass} dangerouslySetInnerHTML={{ __html: headingContent }} />);
      }
      index += 1;
      continue;
    }

    if (/^>\s?/.test(line)) {
      const quoteLines: string[] = [];
      while (index < lines.length && /^>\s?/.test(lines[index].trim())) {
        quoteLines.push(lines[index].trim().replace(/^>\s?/, ""));
        index += 1;
      }
      nodes.push(
        <QuotePanel
          key={`quote-${index}`}
          quote={{ id: `quote-${index}`, text: quoteLines.join("\n") }}
        />
      );
      continue;
    }

    if (/^[-*+]\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^[-*+]\s+/.test(lines[index].trim())) {
        items.push(lines[index].trim().replace(/^[-*+]\s+/, ""));
        index += 1;
      }
      nodes.push(<ListPanel key={`ul-${index}`} items={items} ordered={false} />);
      continue;
    }

    if (/^\d+[.)]\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^\d+[.)]\s+/.test(lines[index].trim())) {
        items.push(lines[index].trim().replace(/^\d+[.)]\s+/, ""));
        index += 1;
      }
      nodes.push(<ListPanel key={`ol-${index}`} items={items} ordered />);
      continue;
    }

    const { chunk, cursor } = readUntilBlank(index);
    nodes.push(
      <p
        key={`p-${index}`}
        className={textBlockClass}
        dangerouslySetInnerHTML={{ __html: inlineMarkup(chunk.join("\n")) }}
      />
    );
    index = cursor;
  }

  return nodes;
}

function isBlockStart(line: string) {
  const trimmed = line.trim();
  return (
    trimmed.startsWith("```") ||
    /^(---|\*\*\*|___)$/.test(trimmed) ||
    /^(#{2,6})\s+/.test(trimmed) ||
    /^>\s?/.test(trimmed) ||
    /^[-*+]\s+/.test(trimmed) ||
    /^\d+[.)]\s+/.test(trimmed)
  );
}

function inlineMarkup(text: string) {
  return inlineMarkdownToHtml(text).replace(/\n/g, "<br />");
}

function SectionDynamicContent({ section }: { section: RichRecord }) {
  const blocks = getArray<RichRecord>(section.blocks);

  return (
    <>
      {blocks.map((block, index) => (
        <RichBlock key={getStableKey(block, index, "block")} block={block} />
      ))}

      {renderStringList(section.listItems, false, "Key Points")}
      {renderStringList(section.unorderedListItems, false, "Key Points")}
      {renderStringList(section.orderedListItems, true, "Steps")}

      {renderExamples(section.example, section.examples)}
      {renderCallouts(section.callout, section.callouts)}
      {renderWarnings(section.warning, section.warnings)}
      {renderTips(section.expertTip, section.expertTips)}
      {renderQuotes(section.quotes)}
      {renderImages(section.images)}
      {renderTables(section.tables)}
      {renderChecklist(section.checklist)}
      {renderHighlights(section.highlights)}
      {renderCards(section.cards)}
      {renderCodeBlocks(section.codeBlocks)}
      {renderSummary(section.miniSummary, "Mini Summary")}
      {renderSummary(section.summary, "Summary")}
      {renderRelatedLinks(section.relatedLinks)}
      {renderActionBoxes(section.actionBoxes)}
      {renderNotes(section.notes)}
      {renderReferences(section.references)}
    </>
  );
}

function RichBlock({ block }: { block: RichRecord }) {
  const type = String(block.type ?? "").toLowerCase();

  if (type === "heading") {
    const text = getText(block, ["title", "text"]);
    const level = Math.min(Number(block.level) || 3, 6);
    const effectiveLevel = Math.max(level, 2);
    const headingClass = "scroll-mt-28 pt-3 text-2xl font-bold text-white";
    const headingContent = inlineMarkup(text);
    const headingId = slugify(text);
    if (effectiveLevel === 2) {
      return <h2 id={headingId} className={headingClass} dangerouslySetInnerHTML={{ __html: headingContent }} />;
    } else if (effectiveLevel === 3) {
      return <h3 id={headingId} className={headingClass} dangerouslySetInnerHTML={{ __html: headingContent }} />;
    } else if (effectiveLevel === 4) {
      return <h4 id={headingId} className={headingClass} dangerouslySetInnerHTML={{ __html: headingContent }} />;
    } else if (effectiveLevel === 5) {
      return <h5 id={headingId} className={headingClass} dangerouslySetInnerHTML={{ __html: headingContent }} />;
    } else {
      return <h6 id={headingId} className={headingClass} dangerouslySetInnerHTML={{ __html: headingContent }} />;
    }
  }

  if (["paragraph", "text", "markdown"].includes(type)) {
    return <RichText content={getText(block, ["content", "text", "html"])} />;
  }

  if (type === "image") return <ImagePanel image={block as unknown as ArticleImage} />;
  if (type === "quote") return <QuotePanel quote={block as unknown as Quote} />;
  if (["warning", "danger", "info"].includes(type)) return <WarningPanel warning={block as unknown as WarningBox} />;
  if (["tip", "expert-tip"].includes(type)) return <TipPanel tip={block as unknown as ExpertTip} />;
  if (type === "callout") return <CalloutPanel callout={block as unknown as Callout} />;
  if (type === "table") return <TablePanel table={block as unknown as Table} />;
  if (type === "checklist") return <ChecklistPanel items={toChecklistItems(block.items)} title={getText(block, ["title"])} />;
  if (["list", "ordered-list", "unordered-list"].includes(type)) {
    return (
      <ListPanel
        title={getText(block, ["title"])}
        items={toTextArray(block.items)}
        ordered={type === "ordered-list" || block.ordered === true}
      />
    );
  }
  if (["steps", "numbered-steps"].includes(type)) return <StepsPanel block={block} />;
  if (type === "example") return <ExamplePanel content={getText(block, ["content", "text"])} title={getText(block, ["title"]) || "Example"} />;
  if (["summary", "mini-summary"].includes(type)) return <SummaryPanel content={getText(block, ["content", "text"])} title={getText(block, ["title"]) || "Summary"} />;
  if (["highlight", "important", "success"].includes(type)) return <HighlightPanel highlight={block as unknown as HighlightBox} />;
  if (type === "code") return <CodePanel block={block as unknown as CodeBlock} />;
  if (type === "cards") return <>{renderCards(block.cards)}</>;
  if (type === "card") return <CardsPanel cards={[block as unknown as ArticleCard]} />;
  if (type === "related-links") return <RelatedLinksPanel links={getArray(block.links)} title={getText(block, ["title"]) || "Related Links"} />;
  if (["action-box", "cta"].includes(type)) return <ActionBoxPanel box={block as unknown as ActionBox} />;
  if (type === "note") return <NotePanel note={block as { title?: string; content?: string }} />;
  if (type === "reference") return <ReferencesPanel references={[block as unknown as Reference]} />;

  const fallback = getText(block, ["content", "text", "description"]);
  return fallback ? <RichText content={fallback} /> : null;
}

function renderStringList(value: unknown, ordered: boolean, title?: string) {
  const items = toTextArray(value);
  return items.length ? <ListPanel items={items} ordered={ordered} title={title} /> : null;
}

function renderExamples(example: unknown, examples: unknown) {
  const panels: React.ReactNode[] = [];
  if (typeof example === "string" && example.trim()) {
    panels.push(<ExamplePanel key="example-single" content={example} />);
  }
  getArray(examples).forEach((item, index) => {
    if (typeof item === "string") {
      panels.push(<ExamplePanel key={`example-${index}`} content={item} />);
    } else if (isRecord(item)) {
      panels.push(
        <ExamplePanel
          key={getStableKey(item, index, "example")}
          content={getText(item, ["content", "text"])}
          title={getText(item, ["title"]) || "Example"}
        />
      );
    }
  });
  return panels;
}

function renderCallouts(single: unknown, many: unknown) {
  return normalizeMany<Callout>(single, many).map((callout, index) => (
    <CalloutPanel key={getStableKey(callout, index, "callout")} callout={callout} />
  ));
}

function renderWarnings(single: unknown, many: unknown) {
  return normalizeMany<WarningBox>(single, many).map((warning, index) => (
    <WarningPanel key={getStableKey(warning, index, "warning")} warning={warning} />
  ));
}

function renderTips(single: unknown, many: unknown) {
  return normalizeMany<ExpertTip>(single, many).map((tip, index) => (
    <TipPanel key={getStableKey(tip, index, "tip")} tip={tip} />
  ));
}

function renderQuotes(value: unknown) {
  return getArray<Quote>(value).map((quote, index) => (
    <QuotePanel key={getStableKey(quote, index, "quote")} quote={quote} />
  ));
}

function renderImages(value: unknown) {
  return getArray<ArticleImage | string>(value).map((image, index) => (
    <ImagePanel
      key={typeof image === "string" ? image : getStableKey(image, index, "image")}
      image={typeof image === "string" ? { src: image, alt: "" } : image}
    />
  ));
}

function renderTables(value: unknown) {
  return getArray<Table>(value).map((table, index) => (
    <TablePanel key={getStableKey(table, index, "table")} table={table} />
  ));
}

function renderChecklist(value: unknown) {
  const items = toChecklistItems(value);
  return items.length ? <ChecklistPanel items={items} /> : null;
}

function renderHighlights(value: unknown) {
  return getArray<HighlightBox>(value).map((highlight, index) => (
    <HighlightPanel key={getStableKey(highlight, index, "highlight")} highlight={highlight} />
  ));
}

function renderCards(value: unknown) {
  const cards = getArray<ArticleCard>(value);
  return cards.length ? <CardsPanel cards={cards} /> : null;
}

function renderCodeBlocks(value: unknown) {
  return getArray<CodeBlock>(value).map((block, index) => (
    <CodePanel key={getStableKey(block, index, "code")} block={block} />
  ));
}

function renderSummary(value: unknown, title: string) {
  return typeof value === "string" && value.trim() ? <SummaryPanel content={value} title={title} /> : null;
}

function renderRelatedLinks(value: unknown) {
  const links = getArray<{ id?: string; title?: string; href?: string; description?: string }>(value);
  return links.length ? <RelatedLinksPanel links={links} title="Related Links" /> : null;
}

function renderActionBoxes(value: unknown) {
  return getArray<ActionBox>(value).map((box, index) => (
    <ActionBoxPanel key={getStableKey(box, index, "action")} box={box} />
  ));
}

function renderNotes(value: unknown) {
  return getArray<{ id?: string; title?: string; content?: string }>(value).map((note, index) => (
    <NotePanel key={getStableKey(note, index, "note")} note={note} />
  ));
}

function renderReferences(value: unknown) {
  const references = getArray<Reference>(value);
  return references.length ? <ReferencesPanel references={references} /> : null;
}

function ListPanel({ title, items, ordered }: { title?: string; items: string[]; ordered?: boolean }) {
  if (!items.length) return null;
  const List = ordered ? "ol" : "ul";

  return (
    <div className={`${panelClass} border-white/10 bg-white/[0.035]`}>
      {title && <h3 className="mb-4 text-lg font-bold text-white">{title}</h3>}
      <List className={ordered ? "space-y-3 [counter-reset:item]" : "space-y-3"}>
        {items.map((item, index) => (
          <li key={`${item}-${index}`} className="flex gap-3 text-slate-200 leading-7">
            <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-rose-400/30 bg-rose-400/10 text-xs font-bold text-rose-200">
              {ordered ? index + 1 : <Check className="h-3.5 w-3.5" aria-hidden />}
            </span>
            <span dangerouslySetInnerHTML={{ __html: inlineMarkup(item) }} />
          </li>
        ))}
      </List>
    </div>
  );
}

function ChecklistPanel({ title = "Checklist", items }: { title?: string; items: ChecklistItem[] }) {
  if (!items.length) return null;

  return (
    <div className={`${panelClass} border-emerald-400/20 bg-emerald-400/[0.045]`}>
      <div className="mb-4 flex items-center gap-2 text-emerald-200">
        <ListChecks className="h-5 w-5" aria-hidden />
        <h3 className="text-lg font-bold text-white">{title}</h3>
      </div>
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={item.id || `${item.text}-${index}`} className="flex items-start gap-3">
            <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded border border-emerald-300/45 bg-emerald-300/10">
              {item.checked ? <Check className="h-3.5 w-3.5 text-emerald-200" aria-hidden /> : null}
            </span>
            <span className="text-slate-200 leading-7">{item.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function CalloutPanel({ callout }: { callout: Callout }) {
  const variant = callout.type || "info";
  const styles = {
    info: "border-sky-400/25 bg-sky-400/[0.045] text-sky-200",
    tip: "border-emerald-400/25 bg-emerald-400/[0.045] text-emerald-200",
    important: "border-amber-300/25 bg-amber-300/[0.055] text-amber-100",
  } as const;

  return (
    <div className={`${panelClass} ${styles[variant as keyof typeof styles] ?? styles.info}`}>
      <div className="mb-3 flex items-center gap-2">
        {variant === "tip" ? <Lightbulb className="h-5 w-5" aria-hidden /> : <Info className="h-5 w-5" aria-hidden />}
        <h3 className="text-lg font-bold text-white">{callout.title || "Note"}</h3>
      </div>
      <RichText content={callout.content} />
    </div>
  );
}

function WarningPanel({ warning }: { warning: WarningBox }) {
  const variant = warning.type || "warning";
  const style =
    variant === "danger"
      ? "border-rose-400/30 bg-rose-500/[0.055] text-rose-100"
      : variant === "info"
        ? "border-sky-400/25 bg-sky-400/[0.045] text-sky-100"
        : "border-amber-300/30 bg-amber-300/[0.055] text-amber-100";

  return (
    <div className={`${panelClass} ${style}`}>
      <div className="mb-3 flex items-center gap-2">
        <AlertTriangle className="h-5 w-5" aria-hidden />
        <h3 className="text-lg font-bold text-white">{warning.title || "Important"}</h3>
      </div>
      <RichText content={warning.content} />
    </div>
  );
}

function TipPanel({ tip }: { tip: ExpertTip }) {
  return (
    <div className={`${panelClass} border-blue-400/25 bg-blue-400/[0.045]`}>
      <div className="mb-3 flex items-center gap-2 text-blue-200">
        <Sparkles className="h-5 w-5" aria-hidden />
        <h3 className="text-lg font-bold text-white">{tip.title || "Expert Tip"}</h3>
      </div>
      <RichText content={tip.content} />
      {(tip.authorName || tip.authorCredentials) && (
        <p className="mt-4 text-sm text-slate-400">
          {tip.authorName}
          {tip.authorName && tip.authorCredentials ? " - " : ""}
          {tip.authorCredentials}
        </p>
      )}
    </div>
  );
}

function QuotePanel({ quote }: { quote: Partial<Quote> & { quote?: string } }) {
  const text = quote.text || quote.quote;
  if (!text) return null;

  return (
    <figure className={`${panelClass} relative overflow-hidden bg-white/[0.035]`}>
      <QuoteIcon className="absolute left-5 top-5 h-14 w-14 text-rose-300/10" aria-hidden />
      <blockquote className="relative z-10 text-xl sm:text-2xl italic leading-9 text-white">
        <RichText content={text} />
      </blockquote>
      {(quote.author || quote.source) && (
        <figcaption className="relative z-10 mt-4 text-sm text-slate-400">
          {quote.author}
          {quote.author && quote.source ? ", " : ""}
          {quote.source}
        </figcaption>
      )}
    </figure>
  );
}

function ImagePanel({ image }: { image: ArticleImage }) {
  if (!image.src) return null;
  return (
    <figure className="overflow-hidden rounded-xl border border-white/10 bg-slate-900/50">
      <div className="relative aspect-[16/9] w-full">
        <SmartImage
          src={image.src}
          alt={image.alt || image.caption || ""}
          fill
          variant="gallery"
          sizes="(min-width: 1280px) 800px, (min-width: 768px) 90vw, 100vw"
          className="object-cover"
          loading="lazy"
          dataLightboxSrc={image.src}
        />
      </div>
      {image.caption && (
        <figcaption className="border-t border-white/10 px-4 py-3 text-center text-sm text-slate-400">
          {image.caption}
        </figcaption>
      )}
    </figure>
  );
}

function TablePanel({ table }: { table: Table }) {
  if (!table.headers?.length || !table.rows?.length) return null;

  return (
    <figure className="overflow-hidden rounded-xl border border-white/12 bg-slate-950/70 shadow-[0_24px_80px_rgba(0,0,0,0.22)] ring-1 ring-white/[0.035]">
      {table.caption && (
        <figcaption className="border-b border-white/10 bg-white/[0.035] px-5 py-4 text-left">
          <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-rose-100/75">Relationship Table</span>
          <p className="mt-1 text-sm font-semibold leading-6 text-slate-100">{table.caption}</p>
        </figcaption>
      )}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-separate border-spacing-0 text-left">
          <thead>
            <tr className="bg-gradient-to-r from-rose-300/[0.12] via-white/[0.06] to-purple-300/[0.1]">
              {table.headers.map((header, index) => (
                <th
                  key={`${header}-${index}`}
                  className="border-b border-white/12 px-5 py-4 text-xs font-black uppercase tracking-[0.12em] text-white first:pl-6 last:pr-6"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className="bg-white/[0.018] transition-colors odd:bg-white/[0.035] hover:bg-rose-100/[0.055]"
              >
                {row.map((cell, cellIndex) => (
                  <td
                    key={`${rowIndex}-${cellIndex}`}
                    className={`border-b border-white/8 px-5 py-4 align-top text-sm leading-7 first:pl-6 last:pr-6 ${
                      cellIndex === 0 ? "font-bold text-white" : "text-slate-300"
                    }`}
                    dangerouslySetInnerHTML={{ __html: inlineMarkup(cell) }}
                  />
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

function ExamplePanel({ content, title = "Example" }: { content: string; title?: string }) {
  if (!content?.trim()) return null;
  return (
    <div className={`${panelClass} border-purple-300/20 bg-purple-300/[0.045]`}>
      <h3 className="mb-3 text-lg font-bold text-white">{title}</h3>
      <RichText content={content} />
    </div>
  );
}

function SummaryPanel({ content, title }: { content: string; title: string }) {
  if (!content?.trim()) return null;
  return (
    <div className={`${panelClass} border-rose-300/20 bg-gradient-to-br from-rose-400/[0.07] to-purple-400/[0.05]`}>
      <h3 className="mb-3 text-lg font-bold text-white">{title}</h3>
      <RichText content={content} />
    </div>
  );
}

function HighlightPanel({ highlight }: { highlight: HighlightBox }) {
  if (!highlight.content) return null;
  return (
    <div className={`${panelClass} border-amber-200/25 bg-amber-200/[0.055]`}>
      {highlight.title && <h3 className="mb-3 text-lg font-bold text-white">{highlight.title}</h3>}
      <RichText content={highlight.content} />
    </div>
  );
}

function CardsPanel({ cards }: { cards: ArticleCard[] }) {
  if (!cards.length) return null;
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {cards.map((card, index) => {
        const body = card.content || card.description;
        const inner = (
          <div className="h-full rounded-lg border border-white/10 bg-white/[0.04] p-5 transition-all hover:border-rose-300/30 hover:bg-white/[0.06]">
            <h3 className="mb-2 text-lg font-bold text-white">{card.title}</h3>
            {body && <RichText content={body} />}
            {card.items?.length ? (
              <ul className="mt-4 space-y-2">
                {card.items.map((item, itemIndex) => (
                  <li key={`${item}-${itemIndex}`} className="flex items-start gap-2 text-sm leading-6 text-slate-300">
                    <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-rose-200" aria-hidden />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        );
        return card.href ? (
          <Link key={card.id || index} href={card.href} className="block">
            {inner}
          </Link>
        ) : (
          <div key={card.id || index}>{inner}</div>
        );
      })}
    </div>
  );
}

function StepsPanel({ block }: { block: RichRecord }) {
  const steps = getArray(block.steps);
  if (!steps.length) return null;

  return (
    <div className={`${panelClass} bg-white/[0.035]`}>
      {getText(block, ["title"]) && <h3 className="mb-5 text-lg font-bold text-white">{getText(block, ["title"])}</h3>}
      <ol className="space-y-5">
        {steps.map((step, index) => {
          const record = isRecord(step) ? step : undefined;
          const title = record ? getText(record, ["title"]) : "";
          const body = record ? getText(record, ["content", "description", "text"]) : String(step);
          return (
            <li key={record ? getStableKey(record, index, "step") : `${body}-${index}`} className="flex gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-rose-500 to-purple-500 text-sm font-bold text-white">
                {index + 1}
              </span>
              <div className="min-w-0 pt-1">
                {title && <h4 className="mb-1 font-semibold text-white">{title}</h4>}
                <RichText content={body} />
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function CodePanel({ block }: { block: CodeBlock }) {
  const code = block.code || block.content;
  if (!code) return null;
  return (
    <figure className="overflow-hidden rounded-xl border border-white/10 bg-slate-950">
      {(block.language || block.caption) && (
        <figcaption className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-xs text-slate-400">
          <span>{block.caption || "Code"}</span>
          {block.language && <span>{block.language}</span>}
        </figcaption>
      )}
      <pre className="overflow-x-auto p-4 text-sm leading-7 text-slate-200">
        <code>{code}</code>
      </pre>
    </figure>
  );
}

function RelatedLinksPanel({
  links,
  title,
}: {
  links: Array<{ id?: string; title?: string; href?: string; description?: string }>;
  title: string;
}) {
  const validLinks = links.filter((link) => link.title && link.href);
  if (!validLinks.length) return null;

  return (
    <div className={`${panelClass} bg-white/[0.035]`}>
      <div className="mb-4 flex items-center gap-2">
        <LinkIcon className="h-5 w-5 text-rose-300" aria-hidden />
        <h3 className="text-lg font-bold text-white">{title}</h3>
      </div>
      <ul className="space-y-3">
        {validLinks.map((link, index) => (
          <li key={link.id || `${link.href}-${index}`}>
            <Link
              href={link.href!}
              className="group inline-flex items-center gap-2 font-semibold text-rose-300 transition-colors hover:text-rose-200"
            >
              {link.title}
              {link.href!.startsWith("http") ? <ExternalLink className="h-3.5 w-3.5" aria-hidden /> : <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />}
            </Link>
            {link.description && <p className="mt-1 text-sm leading-6 text-slate-400">{link.description}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ActionBoxPanel({ box }: { box: ActionBox }) {
  const body = box.content || box.description;
  return (
    <div className="rounded-xl border border-rose-300/25 bg-gradient-to-br from-rose-500/15 via-purple-500/10 to-transparent p-6 sm:p-8">
      <h3 className="mb-2 text-xl font-bold text-white">{box.title}</h3>
      {body && <RichText content={body} />}
      {(box.buttonHref || box.href) && (
        <Link
          href={(box.buttonHref || box.href)!}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-slate-950 transition-colors hover:bg-rose-100"
        >
          {box.buttonText || "Continue"}
          <ArrowRight className="h-4 w-4" aria-hidden />
        </Link>
      )}
    </div>
  );
}

function NotePanel({ note }: { note: { title?: string; content?: string } }) {
  if (!note.content) return null;
  return (
    <div className="rounded-lg border-l-4 border-slate-500 bg-white/[0.035] px-5 py-4">
      {note.title && <h3 className="mb-2 font-semibold text-white">{note.title}</h3>}
      <RichText content={note.content} />
    </div>
  );
}

function ReferencesPanel({ references }: { references: Reference[] }) {
  if (!references.length) return null;
  return (
    <div className={`${panelClass} bg-white/[0.035]`}>
      <div className="mb-4 flex items-center gap-2">
        <BookOpen className="h-5 w-5 text-slate-300" aria-hidden />
        <h3 className="text-lg font-bold text-white">References</h3>
      </div>
      <ol className="space-y-3">
        {references.map((reference, index) => (
          <li key={reference.id || reference.url || index} className="text-sm leading-6 text-slate-300">
            <a
              href={reference.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-rose-300 hover:text-rose-200"
            >
              {reference.title}
            </a>
            <span className="text-slate-500"> - {reference.source}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function normalizeMany<T>(single: unknown, many: unknown): T[] {
  return [...getArray<T>(single), ...getArray<T>(many)];
}

function getArray<T>(value: unknown): T[] {
  if (!value) return [];
  return Array.isArray(value) ? (value as T[]) : [value as T];
}

function isRecord(value: unknown): value is RichRecord {
  return typeof value === "object" && value !== null;
}

function getText(record: RichRecord, keys: string[]) {
  for (const key of keys) {
    const value = record[key];
    if (typeof value === "string" && value.trim()) return value;
  }
  return "";
}

function toTextArray(value: unknown): string[] {
  return getArray(value)
    .map((item) => {
      if (typeof item === "string") return item;
      if (isRecord(item)) return getText(item, ["text", "content", "title", "description"]);
      return "";
    })
    .filter(Boolean);
}

function toChecklistItems(value: unknown): ChecklistItem[] {
  return getArray(value)
    .map((item, index) => {
      if (typeof item === "string") return { id: `check-${index}`, text: item, checked: false };
      if (isRecord(item)) {
        const text = getText(item, ["text", "content", "title"]);
        return text
          ? {
              id: typeof item.id === "string" ? item.id : `check-${index}`,
              text,
              checked: item.checked === true,
            }
          : null;
      }
      return null;
    })
    .filter((item): item is ChecklistItem => Boolean(item));
}

function getStableKey(record: unknown, index: number, prefix: string) {
  return isRecord(record) && typeof record.id === "string" && record.id ? record.id : `${prefix}-${index}`;
}
