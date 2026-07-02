"use client";

import { ReactNode } from "react";
import { PremiumArticleLayout } from "./PremiumArticleLayout";
import type { TableOfContents } from "@/modules/relationship/types";

interface ArticleLayoutProps {
  children: ReactNode;
  toc?: TableOfContents[];
  sidebar?: ReactNode;
}

export function ArticleLayout({ children, toc, sidebar }: ArticleLayoutProps) {
  return (
    <PremiumArticleLayout toc={toc} sidebar={sidebar}>
      {children}
    </PremiumArticleLayout>
  );
}
