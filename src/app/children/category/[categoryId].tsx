import { ChildrenCategoryWordsView } from "@/widgets/children-category-words-view/ChildrenCategoryWordsView";
import { useLocalSearchParams } from "expo-router";

export default function ChildrenCategoryWordsScreen() {
  const { categoryId } = useLocalSearchParams<{
    categoryId?: string | string[];
  }>();
  const resolvedCategoryId = Array.isArray(categoryId)
    ? categoryId[0]
    : categoryId;

  return <ChildrenCategoryWordsView categoryId={resolvedCategoryId} />;
}
