import { ArticleSection, RichText } from "../ArticleSection/ArticleSection";
import type {
  ArticleContent as RelationshipArticleContent,
  ChecklistItem,
  ExpertTip,
  FAQ,
  Quote,
  Reference,
  Table,
  WarningBox,
} from "@/modules/relationship/types";

interface ArticleContentProps {
  content: string | RelationshipArticleContent;
  references?: Reference[];
}

export function ArticleContent({ content, references = [] }: ArticleContentProps) {
  if (typeof content === "string") {
    if (/<[a-z][\s\S]*>/i.test(content)) {
      return (
        <div className="prose prose-invert prose-lg max-w-none">
          <div dangerouslySetInnerHTML={{ __html: content }} />
        </div>
      );
    }

    return (
      <div className="article-content space-y-8">
        <RichText content={content} />
      </div>
    );
  }

  const articleReferences = [
    ...normalizeArray<Reference>(content.references),
    ...references,
  ];

  return (
    <div className="article-content space-y-10 sm:space-y-12">
      {content.quickAnswer && <QuickAnswerPanel quickAnswer={content.quickAnswer} />}
      {content.keyTakeaways?.length ? <TakeawayPanel items={content.keyTakeaways} /> : null}

      {normalizeArray<Record<string, unknown>>(content.blocks as unknown).map((block, index) => (
        <ArticleSection key={getKey(block, index, "block")} id={getKey(block, index, "block")} blocks={[block]} />
      ))}

      {content.sections?.map((section, index) => (
        <ArticleSection key={section.id || `${section.title}-${index}`} {...section} />
      ))}

      {content.expertTips?.length ? (
        <ArticleSection
          id="expert-tips"
          title="Expert Tips"
          expertTips={content.expertTips as ExpertTip[]}
        />
      ) : null}

      {content.warnings?.length ? (
        <ArticleSection id="important-notes" warnings={content.warnings as WarningBox[]} />
      ) : null}

      {content.images?.length ? <ArticleSection id="article-images" images={content.images} /> : null}
      {content.callouts?.length ? <ArticleSection id="article-callouts" callouts={content.callouts} /> : null}
      {content.examples?.length ? <ArticleSection id="examples" examples={content.examples} /> : null}
      {content.cards?.length ? <ArticleSection id="cards" cards={content.cards} /> : null}
      {content.actionBoxes?.length ? <ArticleSection id="action-boxes" actionBoxes={content.actionBoxes} /> : null}
      {content.notes?.length ? <ArticleSection id="notes" notes={content.notes} /> : null}
      {content.relatedLinks?.length ? <ArticleSection id="related-links" relatedLinks={content.relatedLinks} /> : null}

      {content.checklist?.length ? (
        <ArticleSection
          id="relationship-checklist"
          title="Checklist"
          checklist={content.checklist as ChecklistItem[]}
        />
      ) : null}

      {content.tables?.length ? (
        <ArticleSection id="tables" title="Tables" tables={content.tables as Table[]} />
      ) : null}

      {content.quotes?.length ? (
        <ArticleSection id="quotes" quotes={content.quotes as Quote[]} />
      ) : null}

      {content.faqs?.length ? <FAQSection items={content.faqs as FAQ[]} /> : null}
      {content.summary ? <ArticleSection id="summary" title="Summary" summary={content.summary} /> : null}
      {articleReferences.length ? <ArticleSection id="references" references={articleReferences} /> : null}
    </div>
  );
}

function QuickAnswerPanel({
  quickAnswer,
}: {
  quickAnswer: NonNullable<RelationshipArticleContent["quickAnswer"]>;
}) {
  return (
    <section
      id="quick-answer"
      className="scroll-mt-28 rounded-xl border border-rose-400/25 bg-gradient-to-br from-rose-500/14 via-purple-500/10 to-white/[0.03] p-6 sm:p-8 shadow-[0_22px_70px_rgba(244,63,94,0.08)]"
    >
      <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-rose-200">Quick Answer</p>
      {quickAnswer.question && (
        <h2 className="mb-3 text-xl sm:text-2xl font-bold text-white">{quickAnswer.question}</h2>
      )}
      <RichText content={quickAnswer.answer} />
      {quickAnswer.detailedAnswer && (
        <details className="group mt-5 rounded-lg border border-white/10 bg-white/[0.04] p-4">
          <summary className="cursor-pointer list-none text-sm font-semibold text-rose-200 transition-colors hover:text-rose-100">
            Read the deeper answer
          </summary>
          <div className="mt-4">
            <RichText content={quickAnswer.detailedAnswer} />
          </div>
        </details>
      )}
    </section>
  );
}

function TakeawayPanel({ items }: { items: string[] }) {
  return (
    <section
      id="key-takeaways"
      className="scroll-mt-28 rounded-xl border border-amber-300/25 bg-amber-300/[0.055] p-6 sm:p-8"
    >
      <h2 className="mb-5 text-xl sm:text-2xl font-bold text-white">Key Takeaways</h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {items.map((item, index) => (
          <li key={`${item}-${index}`} className="flex items-start gap-3 text-slate-200 leading-7">
            <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-300/20 text-xs font-bold text-amber-100">
              {index + 1}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function FAQSection({ items }: { items: FAQ[] }) {
  return (
    <section id="frequently-asked-questions" className="scroll-mt-28">
      <div className="mb-5 h-px w-full bg-gradient-to-r from-rose-400/40 via-white/10 to-transparent" />
      <h2 className="mb-6 text-3xl sm:text-4xl font-bold text-white">Frequently Asked Questions</h2>
      <div className="space-y-3">
        {items.map((item) => (
          <details
            key={item.id}
            className="group rounded-xl border border-white/10 bg-white/[0.035] p-5 open:bg-white/[0.055]"
          >
            <summary className="cursor-pointer list-none text-lg font-semibold text-white transition-colors hover:text-rose-200">
              {item.question}
            </summary>
            <div className="mt-4 border-t border-white/10 pt-4">
              <RichText content={item.answer} />
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

function normalizeArray<T>(value: unknown): T[] {
  if (!value) return [];
  return Array.isArray(value) ? (value as T[]) : [value as T];
}

function getKey(record: Record<string, unknown>, index: number, prefix: string) {
  return typeof record.id === "string" && record.id ? record.id : `${prefix}-${index}`;
}
