interface KeyConcept {
  title: string;
  description: string;
  link?: string;
}

interface KeyConceptsProps {
  categorySlug: string;
}

const CONCEPTS_BY_CATEGORY: Record<string, KeyConcept[]> = {
  "red-flags": [
    { title: "Pattern Recognition", description: "Learn to distinguish one-off mistakes from recurring unhealthy patterns." },
    { title: "Boundary Testing", description: "How to test whether concerning behaviour will change when you set a limit." },
    { title: "Love Bombing", description: "Overwhelming early affection used as a control tactic." },
    { title: "Gaslighting", description: "Emotional manipulation that makes you question your reality." },
    { title: "Continuum of Abuse", description: "Understanding how unhealthy patterns escalate over time." },
  ],
  "green-flags": [
    { title: "Emotional Safety", description: "The ability to express your feelings without fear of punishment or dismissal." },
    { title: "Consistent Honesty", description: "Reliable truthfulness even when it's uncomfortable." },
    { title: "Accountability", description: "Taking responsibility without deflection or blame-shifting." },
    { title: "Repair Attempts", description: "The skill of reconnecting after conflict." },
    { title: "Differentiation", description: "Maintaining your identity while staying connected." },
  ],
  "communication": [
    { title: "Active Listening", description: "Listening to understand, not to reply." },
    { title: "Non-Violent Communication", description: "Expressing needs without blame or criticism." },
    { title: "I-Statements", description: "Owning your feelings instead of accusing your partner." },
    { title: "Emotional Validation", description: "Acknowledging feelings before trying to solve problems." },
    { title: "Repair Attempts", description: "Bids to de-escalate and reconnect during conflict." },
  ],
  "trust": [
    { title: "Trust Bank Account", description: "Small reliable deposits build trust over time." },
    { title: "Vulnerability", description: "The willingness to be seen and still feel safe." },
    { title: "Radical Transparency", description: "Voluntary openness that reassures without being demanded." },
    { title: "Betrayal Trauma", description: "The psychological impact of broken trust." },
    { title: "Consistency Over Intensity", description: "Why small reliable actions matter more than grand gestures." },
  ],
  "dating-tips": [
    { title: "Red Flag Scanning", description: "Watching for warning signs without becoming overly suspicious." },
    { title: "Emotional Availability", description: "Recognising if someone is ready for a real relationship." },
    { title: "Relationshipping", description: "Gradually building exclusivity and commitment." },
    { title: "Attachment Style Awareness", description: "Understanding how your attachment style affects dating." },
    { title: "Vulnerability Hangover", description: "Managing discomfort after opening up." },
  ],
  "breakups": [
    { title: "Grief Cycle", description: "The stages of loss experienced after a relationship ends." },
    { title: "No Contact", description: "A boundary practice that supports healing after a breakup." },
    { title: "Radical Acceptance", description: "Accepting the reality of the loss without fighting it." },
    { title: "Identity Rebuilding", description: "Rediscovering who you are outside the relationship." },
    { title: "Closure", description: "Finding peace through acceptance, not answers from your ex." },
  ],
  "long-distance": [
    { title: "Communication Rituals", description: "Regular check-ins that maintain connection across distance." },
    { title: "Digital Intimacy", description: "Deepening emotional closeness through technology." },
    { title: "Trust Across Miles", description: "Building and maintaining trust without physical proximity." },
    { title: "The Distance Paradox", description: "How distance can accelerate emotional intimacy." },
    { title: "End Date Planning", description: "Having a shared timeline for closing the distance." },
  ],
  "marriage": [
    { title: "The Four Horsemen", description: "Gottman's four communication patterns that predict divorce." },
    { title: "Bids for Connection", description: "Small moments where partners reach out for attention." },
    { title: "Emotional Bank Account", description: "Deposits of positive interaction that strengthen marriage." },
    { title: "Differentiation", description: "Staying connected while maintaining individuality." },
    { title: "Shared Meaning", description: "Creating rituals and values that define your marriage." },
  ],
  "emotional-intimacy": [
    { title: "Vulnerability", description: "The willingness to share your inner world with your partner." },
    { title: "Empathic Resonance", description: "Feeling with your partner, not just for them." },
    { title: "Soft vs. Hard Emotions", description: "Naming vulnerable feelings instead of anger or defensiveness." },
    { title: "Protest Behaviour", description: "Reactive patterns that push partners away when you need them most." },
    { title: "Rupture and Repair", description: "The cycle of disconnection and reconnection that builds trust." },
  ],
  "self-love": [
    { title: "Self-Worth", description: "The belief that you are inherently deserving of love and respect." },
    { title: "Inner Critic", description: "The internal voice that undermines confidence and self-compassion." },
    { title: "Codependency", description: "Over-relying on others for your sense of identity and worth." },
    { title: "Compassionate Boundary Setting", description: "Protecting your wellbeing while staying connected." },
    { title: "Self-Validation", description: "Learning to approve of yourself without external validation." },
  ],
  "first-relationships": [
    { title: "Attachment Foundation", description: "How your first relationship shapes your attachment patterns." },
    { title: "Emotional Literacy", description: "Learning to name and communicate your feelings." },
    { title: "Consent and Boundaries", description: "Understanding and respecting limits in a relationship." },
    { title: "Relationship Myths", description: "Unlearning unrealistic expectations about love." },
    { title: "Self-Abandonment", description: "Losing yourself in a relationship and how to avoid it." },
  ],
  "attachment-styles": [
    { title: "Secure Attachment", description: "Comfortable with intimacy and independence, trusting and trustworthy." },
    { title: "Anxious Attachment", description: "Fear of abandonment, needs reassurance, seeks closeness." },
    { title: "Avoidant Attachment", description: "Values independence, uncomfortable with closeness, self-reliant." },
    { title: "Fearful-Avoidant", description: "Desires closeness but fears it, push-pull dynamic." },
    { title: "Earned Security", description: "Moving toward secure attachment through self-awareness and healing." },
  ],
  "boundaries": [
    { title: "Physical Boundaries", description: "Your comfort zone for touch, space, and privacy." },
    { title: "Emotional Boundaries", description: "Separating your feelings from others' feelings." },
    { title: "Time Boundaries", description: "Protecting your time and energy from over-commitment." },
    { title: "Material Boundaries", description: "Guidelines around sharing possessions and money." },
    { title: "Consequences", description: "What happens when a boundary is crossed." },
  ],
  "conflict-resolution": [
    { title: "The Four Horsemen", description: "Criticism, contempt, defensiveness, and stonewalling." },
    { title: "Softened Startup", description: "How you begin a conversation determines how it ends." },
    { title: "Physiological Flooding", description: "When your nervous system makes productive conversation impossible." },
    { title: "Time-Outs", description: "Taking a break to self-soothe before continuing a difficult talk." },
    { title: "Aftermath of a Fight", description: "The repair conversation that turns conflict into connection." },
  ],
  "family-relationships": [
    { title: "Differentiation", description: "Staying connected to family while maintaining your own identity." },
    { title: "Triangulation", description: "When a third party is drawn into a conflict between two people." },
    { title: "Enmeshment", description: "Blurred boundaries where individual identities are lost." },
    { title: "United Front", description: "Presenting as a team with your partner to extended family." },
    { title: "Chosen Family", description: "Building supportive relationships beyond biological ties." },
  ],
};

export function KeyConcepts({ categorySlug }: KeyConceptsProps) {
  const concepts = CONCEPTS_BY_CATEGORY[categorySlug];
  if (!concepts || concepts.length === 0) return null;

  return (
    <section aria-label="Key concepts" className="mb-16 sm:mb-20">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-1 h-6 bg-gradient-to-b from-rose-400 to-purple-400 rounded-full" />
        <h2 className="text-2xl sm:text-3xl font-bold text-white">Key Concepts</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {concepts.map((concept) => (
          <div
            key={concept.title}
            className="rounded-xl border border-white/5 bg-white/[0.02] p-5 hover:border-rose-500/20 transition-all duration-300"
          >
            <h3 className="text-white font-semibold mb-1">{concept.title}</h3>
            <p className="text-sm text-white/40 leading-relaxed">{concept.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}