const pageUrl = "https://myloveverse.com/relationship-advisor";

import type { Metadata } from 'next';
import { RelationshipAdvisor } from '@/modules/relationship/components/RelationshipAdvisor/RelationshipAdvisor'
import { getSEOTitle } from '@/lib/seo-utils';;

const optimizedTitle = getSEOTitle(__filename);
export const metadata: Metadata = {
  title: optimizedTitle || "LoveVerse Relationship Advisor | Personalized Couples Guidance | Personalized Couples Guidance | Expert Personalized Guidance | LoveVerse",
  description:
    "Get personalized relationship advice powered by LoveVerse's expert relationship library. Describe your situation and receive guidance based on real articles from relationship experts.",
  
    openGraph: {
      title: "LoveVerse Relationship Advisor | Personalized Couples Guidance | Personalized Couples Guidance | Expert Personalized Guidance | LoveVerse",
      description: "Get personalized relationship advice powered by LoveVerse",
      url: "https://myloveverse.com/relationship-advisor",
      type: "website",
      siteName: "LoveVerse",
      images: [
        {
          url: "/og/loveverse-og.jpg",
          width: 1200,
          height: 630,
          alt: "LoveVerse Relationship Advisor | Personalized Couples Guidance | Personalized Couples Guidance | Expert Personalized Guidance | LoveVerse",
        },
      ],
    },
  alternates: { canonical: pageUrl,
  },

    twitter: {
      card: "summary_large_image",
      title: "LoveVerse Relationship Advisor | Personalized Couples Guidance | Personalized Couples Guidance | Expert Personalized Guidance | LoveVerse",
      description: "Get personalized relationship advice powered by LoveVerse",
      images: ["/og/loveverse-og.jpg"],
    },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': 'https://myloveverse.com/relationship-advisor',
      url: "https://myloveverse.com/relationship-advisor",
      name: 'LoveVerse Relationship Advisor — Personalized Guidance from Expert Guides',
      description:
        "Get personalized relationship advice powered by LoveVerse's expert relationship library. Describe your situation and receive guidance based on real articles from relationship experts.",
      isPartOf: {
        '@id': 'https://myloveverse.com/#website',
      },
      breadcrumb: {
        '@id': 'https://myloveverse.com/relationship-advisor/#breadcrumb',
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': 'https://myloveverse.com/relationship-advisor/#breadcrumb',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://myloveverse.com/' },
        { '@type': 'ListItem', position: 2, name: 'Relationship Advisor', item: 'https://myloveverse.com/relationship-advisor' },
      ],
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://myloveverse.com/relationship-advisor/#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is LoveVerse Relationship Advisor?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'LoveVerse Relationship Advisor is a free tool that analyzes your relationship situation and provides personalized guidance based on our library of 120+ expert-written relationship articles. It matches your concerns to relevant advice from certified relationship experts.',
          },
        },
        {
          '@type': 'Question',
          name: 'How does the Relationship Advisor work?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Simply describe your situation in the text area. Our matching engine analyzes your words against our relationship library, identifies key themes, and presents you with tailored advice, relevant articles, and actionable steps — all backed by expert content.',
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
            text: 'Rebuilding trust requires open communication, consistency, accountability, and patience. LoveVerse has multiple expert guides on rebuilding trust after betrayal, infidelity, and broken promises.',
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
      '@id': 'https://myloveverse.com/relationship-advisor/#howto',
      name: 'How to Use LoveVerse Relationship Advisor',
      description: 'Get personalized relationship advice in four simple steps.',
      step: [
        { '@type': 'HowToStep', position: 1, name: 'Describe your situation', text: 'Write a few sentences about what\'s happening in your relationship.' },
        { '@type': 'HowToStep', position: 2, name: 'We search our relationship library', text: 'Our engine scans 120+ expert guides to find the most relevant advice for your unique situation.' },
        { '@type': 'HowToStep', position: 3, name: 'We combine relevant advice', text: 'We pull key takeaways from multiple guides to give you a comprehensive, personalized response.' },
        { '@type': 'HowToStep', position: 4, name: 'Read expert guides', text: 'Each piece of advice links back to the original expert guide so you can dive deeper.' },
      ],
    },
    {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://myloveverse.com/relationship-advisor?q={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://myloveverse.com/relationship-advisor/#software',
      name: 'LoveVerse Relationship Advisor',
      applicationCategory: 'WebApplication',
      operatingSystem: 'All',
      description: 'Personalized relationship guidance tool that matches your situation to expert-written relationship articles.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@type': 'Organization',
      '@id': 'https://myloveverse.com/#organization',
      name: 'LoveVerse',
      url: 'https://myloveverse.com',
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
      <RelationshipAdvisor />
    </>
  );
}