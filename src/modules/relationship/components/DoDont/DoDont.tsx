interface DoDontPair {
  title: string;
  dos: string[];
  donts: string[];
}

interface DoDontProps {
  categorySlug: string;
}

const DATA: Record<string, DoDontPair[]> = {
  "red-flags": [
    {
      title: "Responding to Red Flags",
      dos: ["Trust your gut instinct when something feels wrong", "Set a boundary and observe how your partner responds", "Talk to trusted friends for outside perspective", "Document concerning patterns over time", "Prioritise your safety above the relationship"],
      donts: ["Ignore red flags hoping they'll improve on their own", "Make excuses like 'they've been through a lot'", "Let love bombing convince you intensity equals intimacy", "Blame yourself for their behaviour", "Stay because you've already invested time"],
    },
  ],
  "green-flags": [
    {
      title: "Cultivating Healthy Relationships",
      dos: ["Express your feelings openly and honestly", "Respect your partner's boundaries consistently", "Take accountability quickly after mistakes", "Celebrate your partner's independence and growth", "Repair intentionally after every disagreement"],
      donts: ["Mistake calmness for boredom or lack of chemistry", "Ignore green flags just because they feel unfamiliar", "Sacrifice your needs to keep the peace", "Assume healthy love should feel dramatic", "Compare your relationship to curated social media"],
    },
  ],
  "communication": [
    {
      title: "Healthy Communication Habits",
      dos: ["Use 'I feel' statements to express emotions", "Listen with the intent to understand", "Take a time-out when emotions run high", "Validate your partner's feelings first", "Ask clarifying questions before reacting"],
      donts: ["Use 'you always' or 'you never' accusatory language", "Interrupt or plan your response while they're speaking", "Stonewall or give silent treatment", "Assume you know what your partner means", "Bring up past grievances in current arguments"],
    },
  ],
  "trust": [
    {
      title: "Building Lasting Trust",
      dos: ["Be consistently reliable in small things", "Offer transparency freely and voluntarily", "Take full accountability when trust is broken", "Give your partner the benefit of the doubt", "Communicate openly about your needs and concerns"],
      donts: ["Promise what you can't deliver", "Hide information and call it 'protecting' them", "Demand trust without earning it", "Use past betrayals as ammunition in arguments", "Expect trust to rebuild overnight"],
    },
  ],
  "dating-tips": [
    {
      title: "Navigating Modern Dating",
      dos: ["Be clear about what you're looking for", "Trust your instincts about compatibility", "Take breaks when dating feels draining", "Communicate your intentions honestly", "Watch for patterns, not just first-date charm"],
      donts: ["Settle for less than you deserve out of loneliness", "Ignore red flags because someone is attractive", "Over-invest before you know someone well", "Play games or test your date's interest", "Compare every date to an idealised fantasy"],
    },
  ],
  "breakups": [
    {
      title: "Healing After a Breakup",
      dos: ["Allow yourself to grieve the loss fully", "Establish no-contact to support healing", "Lean on friends, family, or a therapist", "Rediscover hobbies and interests you'd set aside", "Give yourself time before dating again"],
      donts: ["Suppress your feelings or pretend you're fine", "Stalk your ex on social media", "Rebound before you've processed the loss", "Blaming yourself for everything that went wrong", "Rush to 'friendship' before you've truly healed"],
    },
  ],
  "long-distance": [
    {
      title: "Thriving Across Distance",
      dos: ["Schedule regular video call dates", "Communicate about your needs and expectations", "Plan virtual shared activities", "Be extra transparent to build trust", "Have a clear plan for closing the distance"],
      donts: ["Let communication become purely transactional", "Assume your partner knows you're thinking of them", "Let jealousy fester without addressing it directly", "Neglect your local friendships and hobbies", "Stay long-distance indefinitely without a plan"],
    },
  ],
  "marriage": [
    {
      title: "Strengthening Your Marriage",
      dos: ["Make daily bids for connection and attention", "Practice softened startups during disagreements", "Repair thoroughly after every conflict", "Maintain your individuality and interests", "Create shared rituals and meaning together"],
      donts: ["Allow contempt or criticism into your communication", "Stonewall or withdraw during difficult conversations", "Keep score of who does what", "Let romance die from neglect", "Assume your partner knows you appreciate them"],
    },
  ],
  "emotional-intimacy": [
    {
      title: "Deepening Emotional Connection",
      dos: ["Share vulnerable feelings even when it's uncomfortable", "Practice empathic listening without fixing", "Create daily rituals of connection", "Repair intentionally after moments of disconnection", "Stay curious about your partner's inner world"],
      donts: ["Shut down or withdraw when things get vulnerable", "Dismiss your partner's feelings as 'too much'", "Let distraction (phones, TV) replace real conversation", "Avoid difficult topics to keep the peace", "Assume emotional intimacy happens naturally"],
    },
  ],
  "self-love": [
    {
      title: "Practicing Self Love",
      dos: ["Notice your inner critic without believing it", "Set and maintain healthy boundaries", "Speak to yourself with the same kindness you'd show a friend", "Celebrate your progress, not just your outcomes", "Prioritise rest and recovery without guilt"],
      donts: ["Tie your self-worth to others' approval", "Say yes when you mean no to avoid disappointing people", "Compare your behind-the-scenes to others' highlights", "Neglect your basic needs in service of others", "Wait until you're 'perfect' to feel worthy of love"],
    },
  ],
  "first-relationships": [
    {
      title: "Navigating Your First Love",
      dos: ["Communicate your feelings openly and honestly", "Stay connected to your friends and support system", "Set boundaries that protect your wellbeing", "Trust your instincts when something feels off", "Remember that first loves are for learning"],
      donts: ["Lose yourself completely in the relationship", "Ignore your friends because you're in love", "Feel pressured to do things you're not ready for", "Stay in a relationship that makes you feel small", "Believe this is your only chance at love"],
    },
  ],
  "attachment-styles": [
    {
      title: "Working With Attachment Patterns",
      dos: ["Learn about your attachment style with curiosity", "Notice your triggers without judging yourself", "Communicate your needs clearly to your partner", "Practice self-soothing before reacting", "Seek relationships that feel calm and secure"],
      donts: ["Use your attachment style as an excuse for behaviour", "Expect your partner to fix your attachment wounds", "Shame yourself for having anxious or avoidant tendencies", "Assume your pattern is permanent and unchangeable", "Attract partners who reinforce your insecure patterns"],
    },
  ],
  "boundaries": [
    {
      title: "Setting Healthy Boundaries",
      dos: ["Identify your limits before you need to communicate them", "State boundaries clearly, calmly, and directly", "Hold your boundaries with compassion and firmness", "Expect pushback from those who benefited from your lack of boundaries", "Start with low-stakes boundaries to build confidence"],
      donts: ["Apologise for having boundaries", "Explain or justify your boundaries excessively", "Change your boundaries because someone pressures you", "Set boundaries you're not willing to enforce", "Wait until you're resentful to speak up"],
    },
  ],
  "conflict-resolution": [
    {
      title: "Resolving Conflict Constructively",
      dos: ["Start conversations with a softened approach", "Take a 20-minute break when you feel flooded", "Focus on the specific issue, not the person", "Use repair attempts to de-escalate and reconnect", "Stay curious about your partner's perspective"],
      donts: ["Start conversations with criticism or blame", "Let contempt enter your tone or body language", "Stonewall or give the silent treatment", "Bring up past grievances as ammunition", "Ignore the need for repair after a fight"],
    },
  ],
  "family-relationships": [
    {
      title: "Navigating Family Dynamics",
      dos: ["Set clear boundaries with extended family", "Present a united front with your partner", "Communicate directly rather than through third parties", "Protect your primary relationship as the priority", "Choose your battles wisely"],
      donts: ["Let family triangulate or manipulate communication", "Complain about your partner to family members", "Sacrifice your partner's needs to please extended family", "Assume your partner knows family dynamics intuitively", "Avoid setting boundaries to keep the peace"],
    },
  ],
};

export function DoDont({ categorySlug }: DoDontProps) {
  const items = DATA[categorySlug];
  if (!items || items.length === 0) return null;

  return (
    <section aria-label="Do's and Don'ts" className="mb-16 sm:mb-20">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-1 h-6 bg-gradient-to-b from-rose-400 to-purple-400 rounded-full" />
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Do's & Don'ts</h2>
      </div>
      {items.map((pair) => (
        <div key={pair.title} className="mb-6">
          <h3 className="text-lg font-semibold text-white mb-4">{pair.title}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Do's */}
            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/[0.03] p-5">
              <h4 className="flex items-center gap-2 text-emerald-400 font-semibold text-sm mb-3">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                </svg>
                Do
              </h4>
              <ul className="space-y-2">
                {pair.dos.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-white/50">
                    <span className="text-emerald-400/60 mt-0.5">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            {/* Don'ts */}
            <div className="rounded-xl border border-rose-500/20 bg-rose-500/[0.03] p-5">
              <h4 className="flex items-center gap-2 text-rose-400 font-semibold text-sm mb-3">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
                Don't
              </h4>
              <ul className="space-y-2">
                {pair.donts.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-white/50">
                    <span className="text-rose-400/60 mt-0.5">•</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}