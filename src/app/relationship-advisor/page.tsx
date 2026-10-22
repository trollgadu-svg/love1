const pageUrl = "https://www.myloveverse.com/relationship-advisor";

import type { Metadata } from 'next';
import Link from 'next/link';
import { RelationshipAdvisor } from '@/modules/relationship/components/RelationshipAdvisor/RelationshipAdvisor'

export const metadata: Metadata = {
  title: "Relationship Reading Finder | LoveVerse",
  description:
    "Describe your concern to find related LoveVerse editorial guides and reflection prompts. This reading finder is not a counselor, diagnosis, or professional advice service.",
  
    openGraph: {
      title: "Relationship Reading Finder | LoveVerse",
      description: "Get personalized relationship advice powered by LoveVerse",
      url: "https://www.myloveverse.com/relationship-advisor",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/loveverse-og.jpg",
          width: 1200,
          height: 630,
          alt: "Relationship Reading Finder | LoveVerse",
        },
      ],
    },
  alternates: { canonical: pageUrl,
  },

    twitter: {
      card: "summary_large_image",
      title: "Relationship Reading Finder | LoveVerse",
      description: "Get personalized relationship advice powered by LoveVerse",
      images: ["/og/loveverse-og.jpg"],
    },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://www.myloveverse.com/relationship-advisor',
      url: "https://www.myloveverse.com/relationship-advisor",
      name: 'LoveVerse Relationship Advisor — Personalized Guidance from Editorial Guides',
      description:
        "Describe your concern to find related LoveVerse editorial guides and reflection prompts. This reading finder is not a counselor, diagnosis, or professional advice service.",
      isPartOf: {
        '@id': 'https://www.myloveverse.com/#website',
      },
      breadcrumb: {
        '@id': 'https://www.myloveverse.com/relationship-advisor/#breadcrumb',
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://www.myloveverse.com/relationship-advisor/#breadcrumb',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.myloveverse.com/' },
        { '@type': 'ListItem', position: 2, name: 'Relationship Advisor', item: 'https://www.myloveverse.com/relationship-advisor' },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://www.myloveverse.com/relationship-advisor/#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is LoveVerse Relationship Advisor?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'LoveVerse Relationship Advisor is a free tool that analyzes your relationship situation and provides personalized guidance based on our editorial relationship guides. It matches your concerns to relevant advice from the LoveVerse Editorial Team.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does the Relationship Advisor work?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Simply describe your situation in the text area. Our matching engine analyzes your words against our relationship library, identifies key themes, and presents you with tailored advice, relevant articles, and actionable steps — with links to editorial reading.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can the Relationship Advisor replace therapy?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'No. LoveVerse Relationship Advisor is an educational tool designed to provide guidance and information. It is not a substitute for professional mental health services, therapy, or counseling.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do I rebuild trust in my relationship?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Rebuilding trust requires open communication, consistency, accountability, and patience. LoveVerse has multiple Editorial Guides on rebuilding trust after betrayal, infidelity, and broken promises.',
          },
        },
        {
          '@type': 'Question',
          name: 'What are red flags in a relationship?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Common red flags include lack of communication, controlling behavior, dishonesty, disrespect, jealousy, and emotional unavailability. LoveVerse offers comprehensive guides on identifying and addressing relationship red flags.',
          },
        },
      ],
    },
    {
      '@type': 'HowTo',
      '@id': 'https://www.myloveverse.com/relationship-advisor/#howto',
      name: 'How to Use LoveVerse Relationship Advisor',
      description: 'Get personalized relationship advice in four simple steps.',
      step: [
        { '@type': 'HowToStep', position: 1, name: 'Describe your situation', text: 'Write a few sentences about what\'s happening in your relationship.' },
        { '@type': 'HowToStep', position: 2, name: 'We search our relationship library', text: 'Our engine scans 120+ Editorial Guides to find the most relevant advice for your unique situation.' },
        { '@type': 'HowToStep', position: 3, name: 'We combine relevant advice', text: 'We pull key takeaways from multiple guides to give you a comprehensive, personalized response.' },
        { '@type': 'HowToStep', position: 4, name: 'Read Editorial Guides', text: 'Each piece of advice links back to the original editorial guide so you can dive deeper.' },
      ],
    },
    {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://www.myloveverse.com/relationship-advisor?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
    {
      '@type': 'WebApplication',
      '@id': 'https://www.myloveverse.com/relationship-advisor/#software',
      name: 'LoveVerse Relationship Advisor',
      applicationCategory: 'WebApplication',
      operatingSystem: 'All',
      description: 'Personalized relationship guidance tool that matches your situation to editorial relationship articles.',
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.myloveverse.com/#organization',
      name: 'LoveVerse',
      url: 'https://www.myloveverse.com',
    },
  ],
};

export default function RelationshipAdvisorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="bg-[#0a0a0f] px-5 py-10 text-white">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold">Find relationship reading for your situation</h1>
          <p className="mt-4 leading-relaxed">This tool matches words in your description with LoveVerse editorial guides. It does not contact a therapist, evaluate your partner, or provide a clinical assessment. A matching score measures how closely an article fits your words, not how likely advice is to work.</p>
          <p className="mt-4 leading-relaxed">Start with a short, anonymous description of what you want to understand, such as ?we interrupt each other during disagreements.? Read the suggested guide in full and consider whether it fits your circumstances before acting. Avoid entering names, contact details, or other identifying information.</p>
          <p className="mt-4 leading-relaxed">For ongoing distress or relationship problems, consider qualified professional support. If you feel unsafe, prioritize your safety and seek help from local emergency services or someone you trust.</p>
          <p className="mt-4"><Link className="underline" href="/editorial-policy">Read our editorial policy</Link> or <Link className="underline" href="/relationship-advice">browse the relationship guides</Link>.</p>
        </div>
      </section>
      <RelationshipAdvisor />
    </>
  );
}