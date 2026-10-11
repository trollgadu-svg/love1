interface SEOContentBlockProps {
  category: string;
  title: string;
}

export default function SEOContentBlock({
  category,
  title,
}: SEOContentBlockProps) {
  // Generate dynamic SEO content based on category
  const getContent = (cat: string) => {
    const contentMap: Record<
      string,
      { heading: string; paragraphs: string[] }
    > = {
      "Real Love": {
        heading: "The Power Of Real Love Stories",
        paragraphs: [
          "Real love stories matter because they show us that genuine connection is not a myth—it's something real people experience every day. In a world saturated with idealized romantic narratives, authentic love stories offer something more valuable: truth. These narratives show the real conversations, the ordinary moments that become extraordinary, and the small decisions that build lasting relationships.",
          "What makes a real love story compelling is its honesty. It doesn't pretend that love is always easy or that relationships follow a perfect trajectory. Instead, it captures the reality of two imperfect people choosing each other repeatedly—through challenges, doubts, and growth. Real love stories show how relationships are built on communication, vulnerability, and the daily choice to show up for someone.",
          "Reading real love stories helps us understand our own relationships better. They validate our experiences, normalize our struggles, and remind us that the emotions we feel are shared by others. When we see someone else navigate the awkwardness of a first date, the vulnerability of saying 'I love you' for the first time, or the commitment required for long-term partnership, we feel less alone in our own journeys.",
          "Real love stories also inspire us to believe in connection. In an age of dating apps and surface-level interactions, these narratives celebrate the possibility of genuine, deep love. They show that meaningful relationships still happen—through chance meetings, persistent pursuit, or the gradual realization that a friend has become your person. These stories keep hope alive.",
          "Perhaps most importantly, real love stories celebrate what makes relationships beautiful: the choice to be vulnerable with someone, the decision to grow together, and the commitment to build something meaningful despite uncertainty. They remind us that love is not about perfection—it's about showing up, being authentic, and choosing someone even when it would be easier not to.",
        ],
      },
      Heartbreak: {
        heading: "Why Heartbreak Stories Matter",
        paragraphs: [
          "Heartbreak stories occupy a unique and important place in our cultural conversation about love. While we celebrate romantic connections and happy endings, heartbreak stories acknowledge the other side of love—the pain that comes when relationships end. These narratives are not depressing; rather, they're profoundly human and often deeply healing.",
          "What makes heartbreak stories important is their honesty about loss. Love always carries the possibility of pain. When we open our hearts to someone, we risk being hurt. Heartbreak stories don't shy away from this reality. Instead, they explore it fully, validating that loss is a legitimate grief worthy of our emotional attention and time.",
          "Reading heartbreak stories provides a form of comfort that statistics and advice cannot. When you're in pain, seeing someone else's journey through similar loss reminds you that you're not alone. It shows that survival is possible, that healing is real, and that heartbreak doesn't have to define your entire life. These stories become companions during lonely times.",
          "Heartbreak narratives also celebrate resilience and growth. The most powerful heartbreak stories aren't about staying broken—they're about how we rebuild ourselves after loss. They show that heartbreak can be a catalyst for personal discovery, for setting boundaries, for choosing better partners in the future, and for understanding ourselves more deeply.",
          "Perhaps the greatest gift of heartbreak stories is that they give permission to grieve. In a culture that often pushes us to 'move on' quickly, these stories say: your pain is real, your feelings matter, and it's okay to take time to heal. They remind us that the relationships we grieve shaped us, and that honoring our loss is an act of self-compassion.",
        ],
      },
      Proposal: {
        heading: "The Meaning Behind Proposal Stories",
        paragraphs: [
          "Proposal stories celebrate one of life's most significant moments: the public declaration of private love. A proposal is more than a question—it's a commitment, a promise, and often the culmination of a shared journey. These stories capture the emotion, creativity, and meaning behind someone choosing to spend their life with another person.",
          "What makes proposal stories captivating is the vulnerability they showcase. Before a proposal, there's uncertainty. Will they say yes? Is this the right time? Have we talked enough about forever? Proposal stories show the nervous planning, the moment of truth, and the emotional payoff of one person's love being validated by another's enthusiastic yes.",
          "These narratives also celebrate different kinds of proposals. Some are elaborate and public, with friends and family present. Others are intimate and private, meaningful precisely because they're shared between two people. Proposal stories show that there's no single 'right way' to propose—only the way that feels authentic to your relationship.",
          "Reading proposal stories serves multiple purposes. For people considering a proposal, these narratives offer inspiration and ideas. For people already married or partnered, they offer nostalgia and a chance to remember their own proposal moment. For singles, they reinforce belief in romantic love and commitment. For everyone, they celebrate the choice to build a life with someone.",
          "Ultimately, proposal stories matter because they honor a specific moment when love becomes explicit commitment. They celebrate the people who had the courage to ask and the people who had the courage to say yes. They remind us that forever love starts with one person choosing another, and that choice—repeated daily—builds a life worth living together.",
        ],
      },
      Soulmate: {
        heading: "Soulmate Stories And The Search For Connection",
        paragraphs: [
          "Soulmate stories tap into a deep human longing: the belief that there's someone out there who understands us completely, who's meant for us, who completes us in some essential way. Whether or not you believe in cosmic destiny, soulmate narratives explore something real—the experience of meeting someone and feeling like you've come home.",
          "What makes soulmate stories powerful is their celebration of deep compatibility and recognition. A soulmate connection often involves an element of surprise: meeting someone at just the right moment, discovering shared values you didn't expect, or realizing that someone you've known casually has become essential to your life. These stories capture that 'how did I get this lucky?' feeling.",
          "Soulmate narratives also explore the idea that meeting your soulmate changes your life trajectory. Before, you were on one path; after, you're on another—often a better one because you're not traveling alone. These stories show how love can expand our world, deepen our understanding of ourselves, and open possibilities we never imagined.",
          "Reading soulmate stories serves an important function: it keeps hope alive. In a world that sometimes feels lonely and disconnected, these narratives remind us that deep, meaningful connection is possible. They suggest that somewhere out there is someone who gets you, who sees you, who wants to build a life with you. That belief sustains us through difficult times.",
          "Whether soulmates are cosmic destiny or people we deliberately build deep connections with, soulmate stories celebrate something real and beautiful: the experience of being truly known and deeply loved by another person. They honor the recognition, the growth, and the profound joy of finding your person and choosing to stay.",
        ],
      },
      College: {
        heading: "The Unique Beauty Of College Love Stories",
        paragraphs: [
          "College love stories capture a unique moment in life when independence, self-discovery, and romantic possibility converge. The college years represent a transition from adolescence to adulthood, and relationships formed during this time often feel especially meaningful because they happen during such a transformative period.",
          "What makes college romance special is the intensity of connection that's possible when two people are discovering who they are while discovering each other. College friendships often feel closer than friendships from other life periods, and when romance emerges from that foundation, it carries a particular depth. These are friendships that turned into love—built on years of inside jokes, late-night conversations, and mutual support.",
          "College love stories also celebrate the freedom and possibility of university life. Away from family expectations and childhood constraints, college students can explore their identity and their romantic preferences more openly. The campus becomes a backdrop for first loves, experimentation, personal growth, and the early stages of potentially lifelong relationships.",
          "Reading college love stories offers multiple benefits. For current college students, these narratives validate the intensity of college relationships and suggest that connections formed during university years can be real and lasting. For graduates, they offer nostalgia and a chance to remember the people and moments that shaped them. For everyone, they celebrate the importance of the college years in our romantic development.",
          "Perhaps most importantly, college love stories celebrate what's possible when two people grow together. They show that the relationships formed during our formative adult years often become our most meaningful partnerships. They remind us that the friends we study with, celebrate with, and support through challenges can become the people we spend our lives with.",
        ],
      },
      "Long Distance": {
        heading: "Long Distance Love: When Distance Tests And Strengthens Bonds",
        paragraphs: [
          "Long distance love stories explore one of modern relationship's biggest challenges: maintaining connection across physical separation. These narratives show that while distance is difficult, it's not insurmountable. Long distance relationships require intentionality, communication, and profound commitment—qualities that, when present, can create unexpectedly strong bonds.",
          "What makes long distance stories compelling is their honesty about the challenges. Time zones create scheduling problems. Missing someone becomes a constant ache. Physical intimacy must be reimagined. These practical difficulties are real, and long distance stories acknowledge them while also showing that they're survivable with the right partner and mindset.",
          "Long distance narratives also celebrate the creativity and intentionality required to maintain connection. Couples must plan visits, schedule video calls, send thoughtful messages, and find ways to create intimacy without physical proximity. These stories show that effort—genuine, consistent effort—can keep love alive despite distance.",
          "Reading long distance stories provides crucial reassurance for couples navigating their own distance. These narratives answer the question: does long distance work? The answer, based on countless real stories, is yes—when both people are committed and willing to do the work. They show that separation doesn't have to mean separation of hearts.",
          "Long distance stories also explore different resolutions. Some couples eventually reunite in the same location. Others master the long distance dynamic and thrive with periodic visits. Still others discover that the distance was temporary, leading to a new phase of their relationship. What matters is that these stories celebrate couples who chose each other despite obstacles, proving that love is worth the distance.",
        ],
      },
      Romantic: {
        heading: "The Art Of Romance: Celebrating Love Through Tenderness And Intention",
        paragraphs: [
          "Romantic love stories celebrate the art of showing love through tenderness, creativity, and consistent effort. Romance isn't confined to grand gestures or special occasions—it's a daily practice of choosing to make someone feel valued, seen, and desired. These stories explore what it means to invest in the beauty and meaning of a relationship.",
          "What makes romantic stories compelling is their celebration of both passion and partnership. They show love as exciting and electric, but also as comfortable and safe. They depict romance as butterflies and also as the quiet satisfaction of having someone who knows exactly how you like your coffee. Romantic stories honor both the spark and the steady warmth of lasting love.",
          "These narratives also explore the small romantic gestures that accumulate into a beautiful life together. A love letter. A planned surprise. A knowing look across a crowded room. Flowers for no reason. A day planned around someone's interests. Romantic stories show that romance is often built from tiny acts of attention and care, not from perfect moments.",
          "Reading romantic stories reminds us that romance is worth pursuing and preserving in our own relationships. In long-term partnerships, it's easy to let romance fade in favor of routine. But romantic stories suggest that making an effort—planning dates, expressing affection, creating beautiful moments—keeps relationships alive and vibrant.",
          "Ultimately, romantic love stories celebrate the belief that two people can build a life that's both passionate and grounded, exciting and comfortable, spontaneous and intentional. They remind us that romance is not a phase that fades—it's a practice we can choose to maintain, and when we do, it transforms ordinary relationships into beautiful love stories.",
        ],
      },
      Emotional: {
        heading: "The Depth Of Emotional Love: Exploring The Full Spectrum Of Human Connection",
        paragraphs: [
          "Emotional love stories dive deep into the internal experience of loving and being loved. They explore the feelings that drive relationships: vulnerability, hope, fear, joy, longing, and the profound satisfaction of being truly known by another person. These narratives honor the fact that love is, fundamentally, an emotional experience.",
          "What makes emotional stories powerful is their refusal to shy away from the full spectrum of feeling. They show relationships as complex—containing both joy and struggle, excitement and doubt, passion and tenderness. They suggest that emotional depth is a strength, not a weakness, and that vulnerability is essential to genuine love.",
          "These narratives also explore what it means to grow emotionally within a relationship. Love often challenges us, pushes us to become better versions of ourselves, and requires us to examine our patterns and wounds. Emotional stories show this growth process as beautiful and necessary, not as something that weakens the relationship but rather deepens it.",
          "Reading emotional stories provides several benefits. They validate the intensity of the feelings we experience. They normalize emotional complexity. They suggest that crying, worrying, hoping, and deeply feeling are all signs of a rich emotional life, not signs of weakness. They celebrate people who love with their whole hearts.",
          "Ultimately, emotional love stories matter because they insist on the reality and importance of our feelings. They say: your emotions matter, your vulnerabilities matter, your capacity to love deeply matters. They celebrate the people brave enough to love fully, to feel fully, and to build relationships on the foundation of emotional honesty and authenticity.",
        ],
      },
    };

    return (
      contentMap[cat] || {
        heading: "The Meaning Of Love Stories",
        paragraphs: [
          "Love stories matter because they remind us that we're not alone in our experiences. They validate our feelings and suggest that meaningful connection is possible.",
          "These narratives celebrate human connection in all its complexity—the joy, the challenges, the growth, and the meaning we find in loving and being loved by another person.",
        ],
      }
    );
  };

  const content = getContent(category);

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
      <article className="prose prose-lg max-w-none">
        <h2 className="text-3xl sm:text-4xl font-black text-[#09122C] mb-8">
          {content.heading}
        </h2>

        <div className="space-y-6">
          {content.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-lg leading-relaxed text-gray-700 text-justify"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </section>
  );
}
