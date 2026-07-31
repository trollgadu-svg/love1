"use client";

import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { DynIcon } from "./Icon";
import {
  BUCKET_LIST, CATEGORIES, QUESTIONS, getCategoryItemCount, generateBucketList,
} from "@/data/couple-bucket-list/constants";
import type { Category, GeneratorInput, BucketItem } from "@/data/couple-bucket-list/types";

function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}

function ClientBucketListGenerator() {
  const [step, setStep] = useState<"questions" | "loading" | "results">("questions");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [inputs, setInputs] = useState<GeneratorInput>({
    stage: "", budget: "", interests: [], loveLanguage: "", timeAvailable: "", setting: "", adventureLevel: "", season: "",
  });
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearch = useDebounce(searchQuery, 200);
  const [completedItems, setCompletedItems] = useState<Set<string>>(new Set());
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [copied, setCopied] = useState(false);
  const initialised = useRef(false);

  // Persist completed items to localStorage
  useEffect(() => {
    if (!initialised.current) {
      try {
        const saved = localStorage.getItem("couple-bucket-completed");
        if (saved) setCompletedItems(new Set(JSON.parse(saved)));
      } catch {}
      initialised.current = true;
    }
  }, []);

  useEffect(() => {
    try { localStorage.setItem("couple-bucket-completed", JSON.stringify([...completedItems])); } catch {}
  }, [completedItems]);

  const result = useMemo(() => {
    if (step !== "results") return null;
    return generateBucketList(inputs);
  }, [step, inputs]);

  const currentQuestion = QUESTIONS[questionIndex];

  const handleAnswer = useCallback((value: string) => {
    setInputs((prev) => {
      if (currentQuestion?.multiple) {
        const current = prev.interests || [];
        const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
        return { ...prev, interests: next };
      }
      const key = currentQuestion?.id as keyof GeneratorInput;
      return { ...prev, [key]: value };
    });
  }, [currentQuestion]);

  const handleNext = useCallback(() => {
    if (questionIndex < QUESTIONS.length - 1) setQuestionIndex((i) => i + 1);
    else startGeneration();
  }, [questionIndex]);

  const handleBack = useCallback(() => {
    if (questionIndex > 0) setQuestionIndex((i) => i - 1);
  }, [questionIndex]);

  const canProceed = useMemo(() => {
    const q = QUESTIONS[questionIndex];
    if (!q) return false;
    if (q.multiple) return true;
    return inputs[q.id as keyof GeneratorInput] !== "";
  }, [questionIndex, inputs]);

  const startGeneration = () => {
    setStep("loading");
    setLoadingProgress(0);
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        const next = prev + Math.random() * 15 + 5;
        if (next >= 100) {
          clearInterval(interval);
          setTimeout(() => setStep("results"), 300);
          return 100;
        }
        return next;
      });
    }, 400);
  };

  const toggleComplete = useCallback((id: string) => {
    setCompletedItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const totalItems = BUCKET_LIST.length;
  const completedCount = completedItems.size;
  const progressPercent = totalItems > 0 ? Math.round((completedCount / totalItems) * 100) : 0;

  const displayedItems = useMemo(() => {
    if (!result) return [];
    let items = result.items;
    if (selectedCategory !== "all") items = items.filter((item) => item.category === selectedCategory);
    if (debouncedSearch) {
      const q = debouncedSearch.toLowerCase();
      items = items.filter((item) =>
        item.title.toLowerCase().includes(q) || item.description.toLowerCase().includes(q) || item.tags.some((t) => t.includes(q))
      );
    }
    return items;
  }, [result, selectedCategory, debouncedSearch]);

  const stats = useMemo(() => {
    if (!result) return null;
    const total = result.items.length;
    const completed = result.items.filter((i) => completedItems.has(i.id)).length;
    return { total, completed, percent: total > 0 ? Math.round((completed / total) * 100) : 0 };
  }, [result, completedItems]);

  const badges = useMemo(() => {
    const b: { name: string; icon: string; desc: string }[] = [];
    if (completedCount >= 10) b.push({ name: "First Steps", icon: "Star", desc: "Completed 10 items" });
    if (completedCount >= 25) b.push({ name: "Adventurers", icon: "Mountain", desc: "Completed 25 items" });
    if (completedCount >= 50) b.push({ name: "Explorers", icon: "Globe", desc: "Completed 50 items" });
    if (completedCount >= 100) b.push({ name: "Bucket List Heroes", icon: "Trophy", desc: "Completed 100 items" });
    if (completedCount >= 200) b.push({ name: "Love Legends", icon: "Crown", desc: "Completed 200 items" });
    if (completedItems.size > 0 && completedItems.size === result?.items.length)
      b.push({ name: "Generation Complete", icon: "PartyPopper", desc: "Completed all generated items" });
    return b;
  }, [completedCount, result]);

  const timelineItems = useMemo(() => {
    if (!result) return [];
    const items = result.items;
    return [
      { period: "Weekend", count: items.filter((i) => i.duration === "weekend").length, icon: "Calendar" },
      { period: "1 Month", count: items.filter((i) => i.duration === "month").length, icon: "Clock" },
      { period: "6 Months", count: items.filter((i) => i.duration === "six-months").length, icon: "Clock" },
      { period: "1 Year", count: items.filter((i) => i.duration === "year").length, icon: "Target" },
      { period: "Lifetime", count: items.filter((i) => i.duration === "lifetime").length, icon: "Infinity" },
    ];
  }, [result]);

  const copyUrl = useCallback(() => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {});
  }, []);

  if (step === "loading") {
    return (
      <section className="relative px-4 sm:px-6 lg:px-10 py-20" aria-live="polite" role="status">
        <div className="max-w-2xl mx-auto text-center">
          <div className="mb-10">
            <div className="w-24 h-24 mx-auto relative">
              <div className="absolute inset-0 rounded-full border-4 border-white/[0.06]" />
              <svg className="absolute inset-0 transform -rotate-90" viewBox="0 0 96 96" aria-hidden="true">
                <circle cx="48" cy="48" r="42" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
                <circle cx="48" cy="48" r="42" fill="none" stroke="url(#loadingGrad)" strokeWidth="6" strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 42}`}
                  strokeDashoffset={`${2 * Math.PI * 42 * (1 - loadingProgress / 100)}`}
                  className="transition-all duration-500 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <DynIcon name="Heart" className="w-8 h-8 text-fuchsia-300 fill-fuchsia-300 animate-pulse" />
              </div>
            </div>
          </div>
          <h3 className="text-2xl font-bold text-white mb-4 font-serif">Creating Your Love Story</h3>
          <div className="space-y-3 max-w-md mx-auto">
            {["Analyzing your love language...", "Finding perfect adventures...", "Curating romantic moments...", "Building your dream list..."].map((msg, i) => (
              <div key={i} className={`flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-300 ${loadingProgress > (i + 1) * 25 - 10 ? "bg-fuchsia-500/10 text-fuchsia-300" : "text-white/30"}`}>
                <div className={`w-2 h-2 rounded-full transition-colors duration-300 ${loadingProgress > (i + 1) * 25 - 10 ? "bg-fuchsia-400" : "bg-white/10"}`} />
                <span className="text-sm font-medium">{msg}</span>
              </div>
            ))}
          </div>
        </div>
        <svg className="absolute w-0 h-0" aria-hidden="true">
          <defs>
            <linearGradient id="loadingGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d946ef" /><stop offset="50%" stopColor="#ec4899" /><stop offset="100%" stopColor="#fbbf24" />
            </linearGradient>
          </defs>
        </svg>
      </section>
    );
  }

  if (step === "results" && result) {
    return (
      <section className="relative px-4 sm:px-6 lg:px-10 pb-20">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-fuchsia-500/10 border border-fuchsia-500/20 text-fuchsia-300 text-xs font-bold tracking-[0.18em] uppercase mb-4">
              <DynIcon name="Sparkles" className="w-3 h-3" />Your Personalized Love List
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white mb-4 font-serif">Your Love Story Awaits</h2>
            <p className="text-white/50 text-base sm:text-lg max-w-2xl mx-auto">We've curated {result.items.length} incredible experiences based on your unique love story.</p>
          </div>
          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-2xl bg-gradient-to-b from-fuchsia-500/10 to-transparent border border-fuchsia-500/10 p-5 text-center">
              <div className="text-3xl font-black text-fuchsia-300 mb-1">{result.score}%</div>
              <div className="text-xs text-white/50 font-medium">LoveVerse Score</div>
            </div>
            <div className="rounded-2xl bg-gradient-to-b from-pink-500/10 to-transparent border border-pink-500/10 p-5 text-center">
              <div className="text-3xl font-black text-pink-300 mb-1">{stats?.completed || 0}</div>
              <div className="text-xs text-white/50 font-medium">Completed</div>
            </div>
            <div className="rounded-2xl bg-gradient-to-b from-amber-500/10 to-transparent border border-amber-500/10 p-5 text-center">
              <div className="text-3xl font-black text-amber-300 mb-1">{stats ? stats.total - stats.completed : 0}</div>
              <div className="text-xs text-white/50 font-medium">Remaining</div>
            </div>
            <div className="rounded-2xl bg-gradient-to-b from-emerald-500/10 to-transparent border border-emerald-500/10 p-5 text-center">
              <div className="text-3xl font-black text-emerald-300 mb-1">{progressPercent}%</div>
              <div className="text-xs text-white/50 font-medium">Total Progress</div>
            </div>
          </div>
          {/* Best Picks */}
          {(result.bestRomantic || result.bestDate || result.bestTravel || result.bestAdventure) && (
            <div>
              <h3 className="text-xl font-bold text-white mb-5 font-serif">Top Picks For You</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {result.bestRomantic && <BestPickCard icon="Heart" label="Best Romantic" title={result.bestRomantic.title} color="fuchsia" />}
                {result.bestDate && <BestPickCard icon="Sparkles" label="Best Date" title={result.bestDate.title} color="pink" />}
                {result.bestTravel && <BestPickCard icon="Globe" label="Best Travel" title={result.bestTravel.title} color="amber" />}
                {result.bestAdventure && <BestPickCard icon="Mountain" label="Best Adventure" title={result.bestAdventure.title} color="emerald" />}
              </div>
            </div>
          )}
          {/* Progress Ring */}
          <div className="flex justify-center">
            <div className="relative w-40 h-40">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160" aria-hidden="true">
                <circle cx="80" cy="80" r="68" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
                <circle cx="80" cy="80" r="68" fill="none" stroke="url(#progressGrad)" strokeWidth="8" strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 68}`} strokeDashoffset={`${2 * Math.PI * 68 * (1 - progressPercent / 100)}`}
                  className="transition-all duration-1000 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <DynIcon name="Heart" className="w-6 h-6 text-fuchsia-300 fill-fuchsia-300 mb-1" />
                <span className="text-3xl font-black text-white">{progressPercent}%</span>
                <span className="text-[10px] text-white/40 font-medium">Complete</span>
              </div>
            </div>
          </div>
          {/* Badges */}
          {badges.length > 0 && (
            <div>
              <h3 className="text-lg font-bold text-white mb-4 font-serif">Achievement Badges</h3>
              <div className="flex flex-wrap gap-3">
                {badges.map((badge, i) => (
                  <div key={i} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border border-amber-500/20 text-amber-300 text-sm" title={badge.desc}>
                    <DynIcon name={badge.icon} /><span className="font-medium">{badge.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {/* Timeline */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4 font-serif">Timeline Overview</h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {timelineItems.map((item, i) => (
                <div key={i} className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4 text-center hover:bg-white/[0.06] transition-colors">
                  <div className="text-fuchsia-300 mb-2 flex justify-center"><DynIcon name={item.icon} /></div>
                  <div className="text-2xl font-black text-white">{item.count}</div>
                  <div className="text-[10px] text-white/40 font-medium uppercase tracking-wider">{item.period}</div>
                </div>
              ))}
            </div>
          </div>
          {/* Search & Filter */}
          <div>
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="relative flex-1">
                <DynIcon name="Search" className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                <input type="text" placeholder="Search ideas..." value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-12 rounded-2xl bg-white/[0.04] border border-white/[0.08] pl-11 pr-4 text-base text-white placeholder:text-white/20 outline-none focus:border-fuchsia-400/50 transition-all"
                  aria-label="Search bucket list items"
                />
              </div>
              <button onClick={() => setShowFilters(!showFilters)}
                className="h-12 px-5 rounded-2xl bg-white/[0.04] border border-white/[0.08] flex items-center gap-2 text-white/60 hover:text-white hover:bg-white/[0.08] transition-all"
                aria-expanded={showFilters} aria-label="Toggle filters"
              >
                <DynIcon name="Filter" className="w-4 h-4" /><span className="text-sm font-medium">Filters</span>
              </button>
            </div>
            {showFilters && (
              <div className="mb-6 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => setSelectedCategory("all")}
                    className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${selectedCategory === "all" ? "bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30" : "bg-white/[0.04] text-white/40 border border-white/[0.06] hover:text-white/60"}`}
                  >All</button>
                  {CATEGORIES.map((cat) => (
                    <button key={cat.key} onClick={() => setSelectedCategory(cat.key)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${selectedCategory === cat.key ? "bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30" : "bg-white/[0.04] text-white/40 border border-white/[0.06] hover:text-white/60"}`}
                    >
                      <DynIcon name={cat.icon} />{cat.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
          {/* Items Grid */}
          {displayedItems.length === 0 ? (
            <div className="text-center py-12">
              <DynIcon name="Heart" className="w-12 h-12 text-white/10 mx-auto mb-4" />
              <p className="text-white/40 text-lg font-medium">No items match your search criteria.</p>
              <button onClick={() => { setSearchQuery(""); setSelectedCategory("all"); }} className="mt-4 text-fuchsia-400 text-sm font-medium hover:text-fuchsia-300 transition-colors">Clear filters</button>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {displayedItems.map((item) => {
                const isCompleted = completedItems.has(item.id);
                return (
                  <div key={item.id}
                    className={`group relative rounded-2xl border transition-all duration-300 overflow-hidden ${isCompleted ? "bg-emerald-500/5 border-emerald-500/20" : "bg-white/[0.03] border-white/[0.06] hover:border-fuchsia-500/20 hover:bg-white/[0.06]"}`}
                  >
                    <button onClick={() => toggleComplete(item.id)} className="absolute top-3 right-3 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 z-10"
                      aria-label={isCompleted ? "Mark as incomplete" : "Mark as complete"}
                    >
                      {isCompleted ? <DynIcon name="CheckCircle" className="w-6 h-6 text-emerald-400 fill-emerald-400/20" /> : <DynIcon name="Circle" className="w-6 h-6 text-white/20 group-hover:text-fuchsia-400/50" />}
                    </button>
                    <div className="p-5">
                      <div className={`mb-3 ${isCompleted ? "text-emerald-400" : "text-fuchsia-300"}`}><DynIcon name={item.icon} /></div>
                      <h4 className={`text-base font-bold mb-1.5 pr-8 ${isCompleted ? "text-emerald-300" : "text-white"}`}>{item.title}</h4>
                      <p className="text-xs text-white/40 leading-relaxed mb-3 line-clamp-2">{item.description}</p>
                      <div className="flex flex-wrap gap-1.5">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-gradient-to-r ${item.difficulty === "easy" ? "from-emerald-500/10 to-green-500/10 text-emerald-400" : item.difficulty === "medium" ? "from-amber-500/10 to-orange-500/10 text-amber-400" : "from-rose-500/10 to-red-500/10 text-rose-400"}`}>
                          {item.difficulty}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.06] text-[9px] text-white/30 font-medium uppercase tracking-wider">{item.budget}</span>
                        {item.tags.slice(0, 2).map((tag) => (
                          <span key={tag} className="px-2 py-0.5 rounded-full bg-white/[0.03] text-[9px] text-white/20">#{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          {/* Category Counts */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {CATEGORIES.map((cat) => (
              <div key={cat.key} className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4 flex items-center gap-3">
                <div className="text-fuchsia-300"><DynIcon name={cat.icon} /></div>
                <div>
                  <div className="text-xs text-white/40 font-medium">{cat.label}</div>
                  <div className="text-lg font-bold text-white">{getCategoryItemCount(cat.key)}</div>
                </div>
              </div>
            ))}
          </div>
          {/* Regenerate */}
          <div className="text-center">
            <button onClick={() => setStep("questions")}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-fuchsia-600 hover:bg-fuchsia-500 text-white font-bold text-base transition-all hover:shadow-[0_0_30px_rgba(217,70,239,0.3)]"
            >
              <DynIcon name="RefreshCw" className="w-5 h-5" />Generate New List
            </button>
          </div>
        </div>
        <svg className="absolute w-0 h-0" aria-hidden="true">
          <defs>
            <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d946ef" /><stop offset="50%" stopColor="#ec4899" /><stop offset="100%" stopColor="#fbbf24" />
            </linearGradient>
          </defs>
        </svg>
      </section>
    );
  }

  /* Questions step */
  return (
    <section className="relative px-4 sm:px-6 lg:px-10 pb-20">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            {QUESTIONS.map((_, i) => (
              <div key={i} className={`w-8 h-1 rounded-full transition-all duration-300 ${i <= questionIndex ? "bg-fuchsia-500" : "bg-white/[0.06]"}`} />
            ))}
          </div>
          <span className="text-xs text-white/30 font-mono">{questionIndex + 1} / {QUESTIONS.length}</span>
        </div>
        {currentQuestion && (
          <div className="space-y-6">
            <h3 className="text-2xl sm:text-3xl font-bold text-white text-center font-serif">{currentQuestion.question}</h3>
            <div className={`grid ${currentQuestion.multiple ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-1 sm:grid-cols-2"} gap-3`}>
              {currentQuestion.options.map((opt) => {
                const isSelected = currentQuestion.multiple
                  ? (inputs.interests || []).includes(opt.value)
                  : inputs[currentQuestion.id as keyof GeneratorInput] === opt.value;
                return (
                  <button key={opt.value} onClick={() => handleAnswer(opt.value)}
                    className={`group text-left rounded-2xl border p-4 sm:p-5 transition-all duration-300 ${isSelected ? "bg-fuchsia-500/10 border-fuchsia-500/30 shadow-[0_0_20px_rgba(217,70,239,0.1)]" : "bg-white/[0.03] border-white/[0.08] hover:bg-white/[0.06] hover:border-white/20"}`}
                  >
                    <div className={`mb-2 ${isSelected ? "text-fuchsia-300" : "text-white/40 group-hover:text-white/60"}`}><DynIcon name={opt.icon} /></div>
                    <div className={`text-sm font-bold mb-0.5 ${isSelected ? "text-fuchsia-200" : "text-white"}`}>{opt.label}</div>
                    <div className="text-[11px] text-white/30 leading-tight">{opt.description}</div>
                  </button>
                );
              })}
            </div>
            {currentQuestion.multiple && <p className="text-center text-xs text-white/30">Select all that apply</p>}
          </div>
        )}
        <div className="flex justify-between mt-10">
          <button onClick={handleBack} disabled={questionIndex === 0} className="px-6 py-3 rounded-xl text-sm font-medium text-white/40 hover:text-white disabled:opacity-30 transition-all">Back</button>
          <button onClick={handleNext} disabled={!canProceed}
            className={`px-8 py-3 rounded-xl text-sm font-bold transition-all ${canProceed ? "bg-fuchsia-600 hover:bg-fuchsia-500 text-white shadow-[0_0_20px_rgba(217,70,239,0.2)]" : "bg-white/[0.04] text-white/20 cursor-not-allowed"}`}
          >{questionIndex < QUESTIONS.length - 1 ? "Next" : "Generate My List"}</button>
        </div>
      </div>
    </section>
  );
}

// Static color styles to avoid Tailwind dynamic class issues
const colorStyles: Record<string, { bg: string; border: string; hoverBorder: string; text: string; label: string }> = {
  fuchsia: { bg: "bg-gradient-to-b from-fuchsia-500/8 to-transparent", border: "border-fuchsia-500/10", hoverBorder: "hover:border-fuchsia-500/30", text: "text-fuchsia-300", label: "text-fuchsia-400" },
  pink: { bg: "bg-gradient-to-b from-pink-500/8 to-transparent", border: "border-pink-500/10", hoverBorder: "hover:border-pink-500/30", text: "text-pink-300", label: "text-pink-400" },
  amber: { bg: "bg-gradient-to-b from-amber-500/8 to-transparent", border: "border-amber-500/10", hoverBorder: "hover:border-amber-500/30", text: "text-amber-300", label: "text-amber-400" },
  emerald: { bg: "bg-gradient-to-b from-emerald-500/8 to-transparent", border: "border-emerald-500/10", hoverBorder: "hover:border-emerald-500/30", text: "text-emerald-300", label: "text-emerald-400" },
};

function BestPickCard({ icon, label, title, color }: { icon: string; label: string; title: string; color: string }) {
  const s = colorStyles[color] || colorStyles.fuchsia;
  return (
    <div className={`rounded-2xl ${s.bg} ${s.border} ${s.hoverBorder} p-4 transition-all duration-300`}>
      <div className={`${s.text} mb-2`}><DynIcon name={icon} /></div>
      <p className={`text-[10px] ${s.label} font-bold uppercase tracking-wider mb-1`}>{label}</p>
      <p className="text-white text-sm font-medium">{title}</p>
    </div>
  );
}

export default ClientBucketListGenerator;