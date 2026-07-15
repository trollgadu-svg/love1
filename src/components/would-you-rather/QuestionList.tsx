import type { WYRQuestion } from "@/data/would-you-rather/questions";

interface QuestionListProps {
  questions: WYRQuestion[];
  title?: string;
}

export default function QuestionList({ questions, title = "All Questions" }: QuestionListProps) {
  const displayQuestions = questions.slice(0, 100); // Show first 100 for SEO

  return (
    <section id="questions">
      <div className="mb-8 text-center sm:text-left">
        <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">{title}</h2>
        <p className="text-white/60 max-w-2xl leading-relaxed">
          Browse through our complete collection of {questions.length} questions. Play the game above to answer them interactively!
        </p>
      </div>
      <div className="space-y-3">
        {displayQuestions.map((q, index) => (
          <div
            key={q.id}
            className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.08] hover:bg-white/[0.05] transition-all duration-200"
          >
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-sm font-bold text-[#D4AF37]">
                {index + 1}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-white/80 font-medium leading-relaxed">
                  Would you rather{" "}
                  <span className="text-white">{q.optionA.toLowerCase()}</span>
                  {" "}or{" "}
                  <span className="text-white">{q.optionB.toLowerCase()}?</span>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {questions.length > 100 && (
        <p className="mt-6 text-center text-white/40 text-sm">
          Showing 100 of {questions.length} questions. Play the game to see them all!
        </p>
      )}
    </section>
  );
}