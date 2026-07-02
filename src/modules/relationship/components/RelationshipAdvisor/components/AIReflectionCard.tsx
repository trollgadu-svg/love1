'use client';

import { useState, useCallback } from 'react';

/**
 * AIReflectionCard — "What I'm hearing" with edit capability
 *
 * Before giving advice, always displays:
 *   What I'm hearing
 *   • emotion detected
 *   • biggest concern
 *   • relationship goal
 *   Did I understand correctly? [Yes] [Not exactly] [Tell you more]
 *
 * If "Not exactly" → allows editing before advice.
 */

interface AIReflectionCardProps {
  emotions: string[];
  concern: string;
  goal?: string;
  onConfirm: () => void;
  onNotExactly: (correction: string) => void;
  onTellMore: () => void;
}

export function AIReflectionCard({
  emotions,
  concern,
  goal,
  onConfirm,
  onNotExactly,
  onTellMore,
}: AIReflectionCardProps) {
  const [mode, setMode] = useState<'initial' | 'edit'>('initial');
  const [editText, setEditText] = useState('');
  const [isExpanded, setIsExpanded] = useState(true);

  const handleNotExactly = useCallback(() => {
    setMode('edit');
    setEditText(
      `I understood: ${concern}\n\nWhat I missed: `
    );
  }, [concern]);

  const handleSubmitCorrection = useCallback(() => {
    onNotExactly(editText);
  }, [editText, onNotExactly]);

  if (!isExpanded) {
    return (
      <button
        onClick={() => setIsExpanded(true)}
        className="w-full text-left rounded-[18px] p-4 backdrop-blur-xl transition-all duration-200 hover:scale-[1.01]"
        style={{
          background: 'linear-gradient(135deg, rgba(245,230,211,0.3) 0%, rgba(245,230,211,0.1) 100%)',
          border: '1px solid rgba(232,196,196,0.06)',
        }}
      >
        <span className="text-xs font-medium" style={{ color: '#B8956E' }}>
          Tap to show reflection
        </span>
      </button>
    );
  }

  return (
    <div
      className="rounded-[20px] p-6 backdrop-blur-xl animate-bubble-in"
      style={{
        background: 'linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(253,248,243,0.8) 100%)',
        border: '1px solid rgba(232,196,196,0.08)',
        boxShadow: '0 4px 24px rgba(0,0,0,0.02)',
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1.5 h-1.5 rounded-full" style={{ background: '#C98A8A' }} />
        <span className="text-[10px] font-medium uppercase tracking-wider" style={{ color: 'rgba(139,115,85,0.4)' }}>
          What I'm hearing
        </span>
      </div>

      {mode === 'initial' ? (
        <>
          {/* Emotion detected */}
          {emotions.length > 0 && (
            <div className="flex items-start gap-3 mb-3">
              <span className="text-xs font-medium mt-0.5" style={{ color: '#C98A8A' }}>•</span>
              <div>
                <span className="text-xs font-medium" style={{ color: '#4A3728' }}>Emotion detected</span>
                <p className="text-sm font-light mt-0.5" style={{ color: '#8B7355' }}>
                  {emotions.join(', ')}
                </p>
              </div>
            </div>
          )}

          {/* Biggest concern */}
          <div className="flex items-start gap-3 mb-3">
            <span className="text-xs font-medium mt-0.5" style={{ color: '#C98A8A' }}>•</span>
            <div>
              <span className="text-xs font-medium" style={{ color: '#4A3728' }}>Biggest concern</span>
              <p className="text-sm font-light mt-0.5" style={{ color: '#8B7355' }}>
                {concern}
              </p>
            </div>
          </div>

          {/* Relationship goal */}
          {goal && (
            <div className="flex items-start gap-3 mb-5">
              <span className="text-xs font-medium mt-0.5" style={{ color: '#C98A8A' }}>•</span>
              <div>
                <span className="text-xs font-medium" style={{ color: '#4A3728' }}>Relationship goal</span>
                <p className="text-sm font-light mt-0.5" style={{ color: '#8B7355' }}>
                  {goal}
                </p>
              </div>
            </div>
          )}

          {/* Confirmation question */}
          <p className="text-sm font-medium mb-4" style={{ color: '#4A3728' }}>
            Did I understand correctly?
          </p>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={onConfirm}
              className="px-5 py-2 rounded-full text-xs font-medium transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]"
              style={{
                background: 'linear-gradient(135deg, #E8C4C4, #D4A0A0)',
                color: '#FDF9F3',
                boxShadow: '0 2px 8px rgba(201,138,138,0.15)',
              }}
            >
              Yes
            </button>
            <button
              onClick={handleNotExactly}
              className="px-5 py-2 rounded-full text-xs font-medium transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]"
              style={{
                background: 'rgba(255,255,255,0.5)',
                border: '1px solid rgba(232,196,196,0.15)',
                color: '#8B7355',
              }}
            >
              Not exactly
            </button>
            <button
              onClick={onTellMore}
              className="px-5 py-2 rounded-full text-xs font-medium transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]"
              style={{
                background: 'rgba(255,255,255,0.5)',
                border: '1px solid rgba(232,196,196,0.15)',
                color: '#8B7355',
              }}
            >
              Tell you more
            </button>
          </div>
        </>
      ) : (
        /* Edit mode */
        <>
          <p className="text-xs font-medium mb-2" style={{ color: '#8B7355' }}>
            Help me understand better:
          </p>
          <textarea
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            rows={4}
            className="w-full rounded-[12px] p-4 text-sm resize-none mb-3"
            style={{
              background: 'rgba(255,255,255,0.6)',
              border: '1px solid rgba(232,196,196,0.15)',
              color: '#4A3728',
              outline: 'none',
            }}
            aria-label="Correct my understanding"
          />
          <div className="flex gap-2">
            <button
              onClick={handleSubmitCorrection}
              disabled={!editText.trim()}
              className="px-5 py-2 rounded-full text-xs font-medium transition-all duration-200 disabled:opacity-40"
              style={{
                background: 'linear-gradient(135deg, #E8C4C4, #D4A0A0)',
                color: '#FDF9F3',
              }}
            >
              Update
            </button>
            <button
              onClick={() => setMode('initial')}
              className="px-5 py-2 rounded-full text-xs font-medium"
              style={{
                background: 'rgba(255,255,255,0.5)',
                border: '1px solid rgba(232,196,196,0.15)',
                color: '#8B7355',
              }}
            >
              Cancel
            </button>
          </div>
        </>
      )}

      {/* Collapse */}
      <button
        onClick={() => setIsExpanded(false)}
        className="mt-4 text-[10px] font-medium tracking-wider"
        style={{ color: 'rgba(139,115,85,0.3)' }}
      >
        Minimize
      </button>
    </div>
  );
}