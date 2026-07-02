interface ChecklistItem {
  label: string;
  description: string;
}

interface CategoryChecklistProps {
  categorySlug: string;
}

const CHECKLISTS: Record<string, ChecklistItem[]> = {
  "red-flags": [
    { label: "Notice patterns, not one-offs", description: "A single bad day is not a red flag — repeated patterns are." },
    { label: "Trust your nervous system", description: "If you feel anxious, small, or unsafe, pay attention." },
    { label: "Set a boundary and watch the response", description: "Healthy partners respect limits, even when disappointed." },
    { label: "Check for accountability", description: "Does your partner take responsibility or shift blame?" },
    { label: "Notice how you feel after interactions", description: "Do you feel drained, anxious, or relieved to get away?" },
  ],
  "green-flags": [
    { label: "You feel safe expressing your feelings", description: "No fear of punishment, dismissal, or retaliation." },
    { label: "Boundaries are respected", description: "Your no is accepted without guilt-tripping or pressure." },
    { label: "Apologies lead to changed behaviour", description: "Words match actions over time." },
    { label: "Conflict ends in reconnection", description: "Disagreements don't linger as resentment." },
    { label: "Your growth is encouraged", description: "Your goals and friendships are supported." },
  ],
  "communication": [
    { label: "Use 'I' statements", description: "Instead of 'You never...', say 'I feel... when...'" },
    { label: "Listen to understand, not to reply", description: "Pause, reflect, then respond." },
    { label: "Validate before problem-solving", description: "Acknowledge feelings before jumping to fixes." },
    { label: "Take a time-out when flooded", description: "Agree to pause and reconnect within 30 minutes." },
    { label: "Practice repair attempts", description: "A simple 'I'm sorry' or 'Let's try again' can reset a conversation." },
  ],
  "trust": [
    { label: "Be consistently reliable", description: "Do what you say you'll do, every time." },
    { label: "Offer transparency voluntarily", description: "Openness builds reassurance when freely given." },
    { label: "Take accountability quickly", description: "Own mistakes without defensiveness." },
    { label: "Give trust gradually", description: "Trust is built through small reliable actions over time." },
    { label: "Repair after breaches", description: "Acknowledge, apologise, adjust behaviour." },
  ],
  "dating-tips": [
    { label: "Know what you want", description: "Clarity on your values helps you recognise compatibility." },
    { label: "Watch for patterns early", description: "First date behaviour often intensifies over time." },
    { label: "Communicate honestly", description: "Say what you're looking for, without apology." },
    { label: "Trust your gut", description: "Discomfort is data — don't override it." },
    { label: "Take breaks when needed", description: "Dating burnout is real. Rest and reset." },
  ],
  "breakups": [
    { label: "Allow yourself to grieve", description: "Loss is real, even if the relationship was unhealthy." },
    { label: "Practice no contact", description: "Space helps your brain detach and heal." },
    { label: "Rebuild your identity", description: "Rediscover who you are outside the relationship." },
    { label: "Lean on support", description: "Friends, family, or therapy speed healing." },
    { label: "Don't rush closure", description: "Peace comes from acceptance, not answers from your ex." },
  ],
  "long-distance": [
    { label: "Schedule regular check-ins", description: "Consistent communication maintains connection." },
    { label: "Plan virtual dates", description: "Shared activities keep the relationship fun." },
    { label: "Build trust intentionally", description: "Distance requires extra transparency and reliability." },
    { label: "Have an end-date plan", description: "Knowing when the distance will end reduces anxiety." },
    { label: "Prioritise quality over quantity", description: "Deep conversations matter more than constant texts." },
  ],
  "marriage": [
    { label: "Make bids for connection daily", description: "Small moments of attention build emotional bank accounts." },
    { label: "Practice softened startups", description: "How you begin a conversation determines how it ends." },
    { label: "Repair after every conflict", description: "Don't let disagreements become lingering resentments." },
    { label: "Maintain your individuality", description: "Differentiation keeps the relationship dynamic." },
    { label: "Create shared meaning", description: "Rituals, traditions, and values strengthen your bond." },
  ],
  "emotional-intimacy": [
    { label: "Share vulnerable feelings", description: "Name what you're really feeling, not just what's surface." },
    { label: "Listen with empathy", description: "Feel with your partner, not just for them." },
    { label: "Create daily connection rituals", description: "Small consistent moments of closeness build intimacy." },
    { label: "Repair after rupture", description: "Every disconnection is an opportunity to reconnect deeper." },
    { label: "Stay curious about your partner", description: "People change — keep learning each other." },
  ],
  "self-love": [
    { label: "Notice your inner critic", description: "Observe self-critical thoughts without believing them." },
    { label: "Set one boundary today", description: "Protect your time, energy, or feelings." },
    { label: "Practice self-compassion", description: "Speak to yourself like you would a dear friend." },
    { label: "Validate your own feelings", description: "Your emotions matter because they're yours." },
    { label: "Celebrate small wins", description: "Acknowledge progress, not just perfection." },
  ],
  "first-relationships": [
    { label: "Stay connected to friends", description: "Don't abandon your support system for a partner." },
    { label: "Communicate your feelings", description: "Say what you feel, even if it's uncomfortable." },
    { label: "Set boundaries early", description: "Know your limits and communicate them clearly." },
    { label: "Trust your instincts", description: "If something feels wrong, pay attention." },
    { label: "Know that not every love lasts", description: "First relationships are for learning, not forever." },
  ],
  "attachment-styles": [
    { label: "Identify your pattern", description: "Understanding your attachment style is the first step." },
    { label: "Notice your triggers", description: "What activates your fear of abandonment or engulfment?" },
    { label: "Communicate your needs", description: "Tell your partner what feels safe and what doesn't." },
    { label: "Practice self-soothing", description: "Learn to regulate your nervous system before reacting." },
    { label: "Seek earned security", description: "Healing attachment patterns is possible with intention." },
  ],
  "boundaries": [
    { label: "Know your limits", description: "What drains you? What feels violating?" },
    { label: "Communicate clearly", description: "State your boundary directly, not aggressively." },
    { label: "Hold the line", description: "Boundaries without consequences are just suggestions." },
    { label: "Expect pushback", description: "People who benefited from your lack of boundaries may resist." },
    { label: "Start small", description: "Practice with low-stakes boundaries first." },
  ],
  "conflict-resolution": [
    { label: "Start softly", description: "Complaints, not criticism. Requests, not demands." },
    { label: "Watch for the four horsemen", description: "Criticism, contempt, defensiveness, stonewalling." },
    { label: "Take breaks when flooded", description: "A 20-minute pause helps your nervous system reset." },
    { label: "Repair thoroughly", description: "Acknowledge, apologise, and adjust after conflict." },
    { label: "Stay curious", description: "Seek to understand, not to win." },
  ],
  "family-relationships": [
    { label: "Set clear boundaries", description: "Define what's acceptable and what isn't." },
    { label: "Present a united front", description: "Agree with your partner before engaging family." },
    { label: "Limit triangulation", description: "Communicate directly, not through third parties." },
    { label: "Protect your partnership", description: "Your primary relationship comes first." },
    { label: "Choose your battles", description: "Not every issue requires confrontation." },
  ],
};

export function CategoryChecklist({ categorySlug }: CategoryChecklistProps) {
  const items = CHECKLISTS[categorySlug];
  if (!items || items.length === 0) return null;

  return (
    <section aria-label="Checklist" className="mb-16 sm:mb-20">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-1 h-6 bg-gradient-to-b from-rose-400 to-purple-400 rounded-full" />
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Quick Checklist</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-white/5 bg-white/[0.02] p-5 flex items-start gap-4 hover:border-emerald-500/20 transition-all duration-300"
          >
            <div className="w-6 h-6 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
              </svg>
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm mb-0.5">{item.label}</h3>
              <p className="text-xs text-white/40">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}