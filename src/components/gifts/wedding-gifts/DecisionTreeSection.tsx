'use client';

import { useState } from 'react';
import { DecisionNode } from '@/data/wedding-gifts/data';

interface Props {
  tree: DecisionNode;
}

export function DecisionTreeSection({ tree }: Props) {
  const [path, setPath] = useState<{ node: DecisionNode; selectedIndex: number }[]>([]);
  const [result, setResult] = useState<string | null>(null);

  const currentNode = path.length === 0 ? tree : path[path.length - 1].node;

  function handleSelect(node: DecisionNode, optionIndex: number) {
    const option = node.options[optionIndex];
    if (option.result) {
      setResult(option.result);
      setPath([...path, { node, selectedIndex: optionIndex }]);
    } else if (option.children) {
      setPath([...path, { node, selectedIndex: optionIndex }]);
      setResult(null);
    }
  }

  function handleBack() {
    if (path.length === 0) return;
    const newPath = path.slice(0, -1);
    setPath(newPath);
    setResult(null);
  }

  function handleReset() {
    setPath([]);
    setResult(null);
  }

  // Determine which options to show
  let visibleOptions = currentNode.options;
  if (path.length > 0) {
    const last = path[path.length - 1];
    if (last.node.options[last.selectedIndex]?.children) {
      visibleOptions = last.node.options[last.selectedIndex].children!.options;
    }
  }

  return (
    <section className="bg-stone-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <p className="text-xs uppercase tracking-[0.35em] text-amber-600 font-medium">Gift Chooser</p>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-950">
            Find the Perfect Wedding Gift
          </h2>
          <p className="mt-4 max-w-7xl text-stone-600 text-lg leading-relaxed">
            Answer a few quick questions and we will recommend the ideal gift for the couple.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Breadcrumb */}
          {path.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 mb-8 text-sm">
              <button onClick={handleReset} className="text-amber-600 hover:text-amber-700 font-medium transition-colors">
                Start Over
              </button>
              {path.map((step, i) => (
                <span key={i} className="flex items-center gap-2 text-stone-400">
                  <span className="mx-1">→</span>
                  <span className="text-stone-500">{step.node.options[step.selectedIndex]?.label}</span>
                </span>
              ))}
            </div>
          )}

          {/* Result */}
          {result ? (
            <div className="rounded-[32px] border border-emerald-200 bg-emerald-50 p-10 text-center shadow-sm">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 text-3xl mb-6">
                ✓
              </div>
              <h3 className="text-2xl font-bold text-slate-950 mb-4">Our Recommendation</h3>
              <p className="text-lg text-stone-700 leading-relaxed max-w-xl mx-auto">{result}</p>
              <button
                onClick={handleReset}
                className="mt-8 inline-flex items-center gap-2 rounded-full border border-amber-300 bg-amber-50 px-8 py-3 text-sm font-medium text-amber-700 transition-all hover:bg-amber-100"
              >
                Start Over
              </button>
            </div>
          ) : (
            <div className="rounded-[32px] border border-stone-200 bg-white p-10 shadow-sm">
              <h3 className="text-xl font-bold text-slate-950 mb-8 flex items-center gap-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-100 text-amber-700 text-sm font-bold">
                  {path.length + 1}
                </span>
                {currentNode.question}
              </h3>

              <div className="grid gap-4">
                {visibleOptions.map((option, i) => (
                  <button
                    key={i}
                    onClick={() => handleSelect(currentNode, i)}
                    className="group text-left rounded-2xl border border-stone-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-lg hover:shadow-amber-200/10"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-base font-semibold text-slate-900">{option.label}</span>
                      <span className="text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity text-lg">→</span>
                    </div>
                  </button>
                ))}
              </div>

              {path.length > 0 && (
                <button
                  onClick={handleBack}
                  className="mt-6 text-sm text-stone-500 hover:text-stone-700 transition-colors flex items-center gap-1"
                >
                  ← Back
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}