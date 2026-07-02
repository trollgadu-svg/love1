import { AdviceLayout } from "@/modules/relationship/layouts";
import { ArticleSkeleton } from "@/modules/relationship/components";

export default function RelationshipAdviceLoading() {
  return (
    <AdviceLayout>
      <ArticleSkeleton />
    </AdviceLayout>
  );
}