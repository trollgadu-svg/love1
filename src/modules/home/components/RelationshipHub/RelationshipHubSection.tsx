'use client';

import { RelationshipHero } from './RelationshipHero';
import { RelationshipSearch } from './RelationshipSearch';
import { RelationshipStats } from './RelationshipStats';
import { RelationshipCategories } from './RelationshipCategories';
import { PopularGuides } from './PopularGuides';
import { LatestGuides } from './LatestGuides';
import { AIAdvisorCard } from './AIAdvisorCard';

export function RelationshipHubSection() {
  return (
    <section className="relative bg-white">
      {/* Hero */}
      <RelationshipHero />

      {/* Search */}
      <RelationshipSearch />

      {/* Stats */}
      <RelationshipStats />

      {/* Categories */}
      <RelationshipCategories />

      {/* Popular Guides */}
      <PopularGuides />

      {/* Latest Articles */}
      <LatestGuides />
      {/* AI Advisor */}
      <AIAdvisorCard />
    </section>
  );
}

export {
  RelationshipHero,
  RelationshipSearch,
  RelationshipStats,
  RelationshipCategories,
  PopularGuides,
  LatestGuides,
  AIAdvisorCard,
};
