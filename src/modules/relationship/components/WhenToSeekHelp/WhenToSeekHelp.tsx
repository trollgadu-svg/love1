interface WhenToSeekHelpProps {
  categorySlug: string;
}

const HELP_DATA: Record<string, { signs: string[]; note: string }> = {
  "red-flags": {
    signs: [
      "You feel physically unsafe or intimidated by your partner",
      "There is any form of physical, emotional, or financial abuse",
      "You are walking on eggshells to avoid conflict",
      "Your partner controls who you see, where you go, or what you spend",
      "You feel isolated from friends and family",
    ],
    note: "If any of these apply, your safety comes first. Contact a local domestic abuse helpline or a trusted person who can help you make a safety plan.",
  },
  "green-flags": { signs: ["This category typically doesn't require professional intervention — green flags are signs of health."], note: "If you're unsure whether your relationship is healthy, a couples therapist can provide an objective perspective." },
  "communication": { signs: ["Arguments frequently escalate into shouting, name-calling, or stonewalling", "You avoid important conversations because they always end badly", "You feel unheard, dismissed, or invalidated regularly", "Communication breakdown is affecting your mental health", "Your partner refuses to try new communication strategies"], note: "A couples therapist or relationship coach can teach evidence-based communication frameworks tailored to your specific dynamics." },
  "trust": { signs: ["Trust has been broken by infidelity or significant betrayal", "You're unable to trust even when your partner is consistently reliable", "Trust issues are affecting your daily mental health", "Past trauma is interfering with current relationship trust", "You or your partner have considered ending the relationship due to trust issues"], note: "Rebuilding trust after significant betrayal often requires professional support. A therapist can provide a structured process for both partners." },
  "dating-tips": { signs: ["Dating is causing significant anxiety or depression", "You repeatedly attract unavailable or harmful partners", "You feel unable to set boundaries or communicate your needs", "Dating burnout is affecting your self-worth", "You're recovering from a traumatic dating experience"], note: "A therapist or dating coach can help you identify patterns, build confidence, and develop healthier approaches to dating." },
  "breakups": { signs: ["You're unable to function in daily life due to grief", "Symptoms of depression persist for weeks", "You're using alcohol, drugs, or other harmful coping mechanisms", "You feel hopeless or have thoughts of self-harm", "You've lost interest in activities you once enjoyed for more than two weeks"], note: "Breakup grief can be intense and may benefit from therapy. If you're experiencing thoughts of self-harm, please contact a crisis helpline immediately." },
  "long-distance": { signs: ["Distance is causing persistent anxiety or depression", "Trust issues are escalating despite your best efforts", "You feel disconnected and don't know how to reconnect", "The distance has no planned end date and feels indefinite", "Communication has become purely transactional"], note: "A relationship coach or couples therapist can help you develop strategies specific to long-distance challenges." },
  "marriage": { signs: ["You're considering separation or divorce", "Contempt, criticism, or stonewalling have become regular patterns", "You've tried to resolve issues on your own but nothing changes", "Intimacy (emotional or physical) has completely broken down", "One or both partners are unwilling to work on the marriage"], note: "Marriage counselling (couples therapy) is most effective when both partners are willing. Many couples wait too long — reaching out early makes a significant difference." },
  "emotional-intimacy": { signs: ["You feel lonely even when you're together", "You've stopped sharing your inner world with your partner", "Vulnerability feels impossible or terrifying", "Physical intimacy has declined alongside emotional connection", "You don't feel your partner truly knows you anymore"], note: "Rebuilding emotional intimacy often requires a safe, guided environment. A couples therapist can facilitate deeper conversations." },
  "self-love": { signs: ["Your self-worth is consistently tied to others' approval", "You struggle with chronic people-pleasing at your own expense", "You have difficulty identifying or asserting your needs", "Self-critical thoughts are affecting your daily life", "You've experienced trauma that affects your sense of self"], note: "Individual therapy, particularly with a focus on self-compassion and self-worth, can be transformative. Self-love is a skill that can be learned with support." },
  "first-relationships": { signs: ["The relationship is causing you significant distress or anxiety", "You feel pressured to do things you're not comfortable with", "You've lost touch with friends or interests since starting the relationship", "You feel controlled, manipulated, or unsafe", "You're unsure what 'healthy' looks like in a relationship"], note: "It's normal for first relationships to feel confusing. A therapist or trusted adult can help you gain clarity about what's healthy." },
  "attachment-styles": { signs: ["Your attachment patterns are causing repeated relationship failures", "You feel trapped in cycles of anxious-avoidant relationships", "Attachment-related anxiety or avoidance is affecting your daily life", "You want to heal but don't know where to start", "Childhood trauma is impacting your current relationships"], note: "Attachment healing is one of the most rewarding therapeutic journeys. A therapist trained in attachment theory can guide you toward earned security." },
  "boundaries": { signs: ["You consistently feel resentful or taken advantage of", "You struggle to say no without guilt or anxiety", "Your boundaries are regularly violated despite clear communication", "You feel responsible for managing others' feelings", "Boundary issues are affecting your mental or physical health"], note: "Learning to set and hold boundaries is a skill. A therapist can help you understand why boundaries are difficult and practice them in a safe environment." },
  "conflict-resolution": { signs: ["Arguments escalate to yelling, name-calling, or physical reactions", "You or your partner stonewall or give silent treatment for days", "Conflict leaves you feeling hopeless about the relationship", "You avoid conflict entirely, letting resentment build", "Past unresolved conflicts keep resurfacing in new arguments"], note: "If conflict patterns feel stuck or destructive, couples therapy can provide a structured space to learn new ways of relating." },
  "family-relationships": { signs: ["Family dynamics are causing significant stress in your relationship", "Your partner feels attacked or invalidated by your family", "You're considering cutting ties with family members", "Family expectations conflict with your values or relationship choices", "You feel torn between loyalty to your family and your partner"], note: "Family dynamics are deeply ingrained and can be difficult to navigate alone. A family therapist or couples counsellor can help." },
};

export function WhenToSeekHelp({ categorySlug }: WhenToSeekHelpProps) {
  const data = HELP_DATA[categorySlug];
  if (!data) return null;

  return (
    <section aria-label="When to seek professional help" className="mb-16 sm:mb-20">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-1 h-6 bg-gradient-to-b from-rose-400 to-purple-400 rounded-full" />
        <h2 className="text-2xl sm:text-3xl font-bold text-white">When to Seek Professional Help</h2>
      </div>
      <div className="rounded-2xl border border-amber-500/20 bg-gradient-to-br from-amber-500/[0.03] to-rose-500/[0.03] p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
            <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-white">Signs It's Time to Talk to a Professional</h3>
        </div>
        <ul className="space-y-2 mb-6">
          {data.signs.map((sign) => (
            <li key={sign} className="flex items-start gap-3 text-sm text-white/50">
              <span className="text-amber-400/60 mt-0.5 flex-shrink-0">•</span>
              {sign}
            </li>
          ))}
        </ul>
        <div className="rounded-xl border border-white/5 bg-white/[0.02] p-4">
          <p className="text-sm text-white/40 leading-relaxed">{data.note}</p>
        </div>
      </div>
    </section>
  );
}