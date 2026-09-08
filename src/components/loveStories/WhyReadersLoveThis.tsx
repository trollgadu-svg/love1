interface WhyReadersLoveThisProps {
  title: string;
  category: string;
  excerpt: string;
}

export default function WhyReadersLoveThis({
  title,
  category,
  excerpt,
}: WhyReadersLoveThisProps) {
  // Generate dynamic reasons based on category
  const getReasons = (cat: string) => {
    const reasonMap: Record<string, string[]> = {
      "Real Love": [
        "This story resonates because it captures the raw, unfiltered truth of real relationships—moments of vulnerability, growth, and genuine connection that feel deeply authentic.",
        "Readers connect with the emotional honesty here. Unlike fictional narratives, real love stories show how ordinary people navigate extraordinary feelings, making every reader feel seen and understood.",
        "The journey feels relatable. Whether it's the nervous first conversation, the moments of doubt, or the gradual realization of forever love, this story mirrors experiences many have lived or dream about.",
        "Real love stories inspire hope. They remind us that genuine connections do happen, that patience pays off, and that the best relationships are built on small, meaningful moments rather than grand gestures alone.",
      ],
      Heartbreak: [
        "This story acknowledges the pain that love can bring, which many readers need to see validated. It's a powerful reminder that heartbreak is a legitimate human experience worthy of our emotional honesty.",
        "Readers love heartbreak stories because they offer comfort in knowing they're not alone. When pain feels isolating, seeing someone else's journey through similar loss provides solace and perspective.",
        "The emotional depth here is compelling. Heartbreak stories explore what it truly means to lose someone, to grieve a relationship, and to slowly rebuild yourself—all with raw, unfiltered authenticity.",
        "This narrative teaches resilience. Beyond the pain lies a powerful message: that surviving heartbreak shapes us, that healing is possible, and that endings can lead to unexpected new beginnings.",
      ],
      Proposal: [
        "Proposal stories capture one of life's most anticipated moments, and readers love reliving the excitement, nervousness, and joy through someone else's experience.",
        "The creativity and thoughtfulness in this proposal resonates deeply. Readers appreciate seeing how one person planned something meaningful and personal that reflected their unique love story.",
        "This story offers inspiration for anyone considering a proposal. It shows different ways love can be celebrated and helps readers think about what a meaningful proposal looks like for their own relationship.",
        "The emotional buildup and payoff make these stories irresistible. From the nervous planning stages to the magical moment itself, readers are drawn into the anticipation and the beautiful reality of 'yes.'",
      ],
      "Soulmate": [
        "This story speaks to a universal longing: the desire to believe that there's someone out there made for you, someone who understands you deeply and completely.",
        "Readers love soulmate stories because they celebrate the feeling of coming home to another person. This narrative likely captures that moment of recognition—when two people realize they're meant to be together.",
        "The sense of destiny in this story is captivating. Whether it's synchronicity or pure luck, there's something magical about how two souls found each other exactly when they needed to.",
        "Soulmate narratives validate the intensity of real love. They show that deep, soulmate-level connections are not just fantasy—they're experiences that real people have every day.",
      ],
      College: [
        "College love stories resonate with readers because they capture a unique life chapter filled with independence, self-discovery, and the excitement of meeting someone during transformative years.",
        "The nostalgia factor is powerful. Readers remember their own college days and connect emotionally with stories about late-night conversations, shared dreams, and relationships born in that atmosphere of possibility.",
        "This story likely shows the beauty of friendship turning into love, which is one of the most compelling relationship dynamics. Many readers have experienced or dreamed of that transition.",
        "College relationships feel fresh and genuine because they're about two people discovering who they are while also discovering each other—a combination that creates uniquely memorable love stories.",
      ],
      "Long Distance": [
        "Long distance love stories inspire and comfort couples navigating their own distance. Readers are drawn to stories showing how love can thrive across miles through commitment and creativity.",
        "The resilience required for long distance love is deeply moving. This story likely captures both the challenges and the profound ways distance actually strengthens connection and communication.",
        "Readers love seeing that long distance isn't forever. Whether the story ends with a reunion, a relocation, or a transformed relationship, there's hope embedded in these narratives.",
        "This story validates the legitimacy of long distance relationships, which sometimes face judgment. Seeing a thoughtful, genuine long distance love story helps readers feel supported and understood.",
      ],
      Romantic: [
        "Romantic love stories fulfill a fundamental human desire for beauty, tenderness, and connection. Readers turn to these stories for the pleasure of witnessing love in its most expressive forms.",
        "The poetry and emotion in this narrative likely capture the small, intimate moments that make relationships special—gestures, words, and feelings that make hearts race.",
        "This story probably celebrates both passion and partnership. Readers love seeing romance portrayed as both exciting and comfortable, intense and steady, vulnerable and strong.",
        "Romantic stories remind us why we believe in love. They're not just about feelings but about the commitment to create beauty and meaning with another person every single day.",
      ],
      Emotional: [
        "This story likely carries genuine emotional depth that resonates in readers' chests. Emotional love stories don't shy away from the full spectrum of feeling—joy, fear, hope, and longing.",
        "Readers are drawn to stories that make them feel, and this narrative probably does exactly that. It validates the intensity of emotional experiences and shows that big feelings are beautiful and worth honoring.",
        "The vulnerability here is the strength. By exploring the emotional landscape of love deeply and honestly, this story creates a powerful connection between reader and narrator.",
        "Emotional love stories often address the deeper questions: What does it mean to truly love someone? How do we navigate the complexity of our hearts? This narrative likely offers profound insights.",
      ],
    };

    return (
      reasonMap[cat] || [
        "This story feels genuine and deeply human.",
        "The emotional journey is compelling and relatable.",
        "It captures moments that many people recognize from their own lives.",
        "The narrative celebrates love in all its complexity and beauty.",
      ]
    );
  };

  const reasons = getReasons(category);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
      <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-3xl p-8 sm:p-12 lg:p-16 border border-pink-100">
        <h2 className="text-3xl sm:text-4xl font-black text-[#09122C] mb-4">
          Why Readers Love This Story
        </h2>

        <p className="text-lg text-gray-700 mb-12">
          "{excerpt}" — Discover what makes this love story so compelling.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {reasons.map((reason, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm">
              <div className="flex gap-4">
                <div className="flex-shrink-0 mt-1">
                  <div className="flex items-center justify-center h-8 w-8 rounded-full bg-pink-500 text-white font-bold">
                    {index + 1}
                  </div>
                </div>
                <div>
                  <p className="text-gray-700 leading-relaxed">{reason}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
