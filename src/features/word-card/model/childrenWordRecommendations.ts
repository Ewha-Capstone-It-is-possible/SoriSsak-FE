import type { ParentsManagedWord } from "./parentsWordStore";

const DEFAULT_RECOMMENDATION_LIMIT = 5;

const CURATED_CHILD_WORD_RECOMMENDATIONS: Record<string, string[]> = {
  "뽀로로": ["보다", "텔레비전", "만화영화", "리모컨", "크롱"],
  "보다": ["텔레비전", "만화영화", "리모컨", "책", "크롱"],
  "텔레비전": ["보다", "뽀로로", "만화영화", "리모컨", "크롱"],
  "만화영화": ["보다", "뽀로로", "텔레비전", "리모컨", "크롱"],
  "크롱": ["뽀로로", "보다", "텔레비전", "만화영화", "리모컨"],
  "피크닉": ["마시다", "주스", "도시락", "돗자리", "물"],
  "마시다": ["물", "주스", "우유", "컵", "피크닉"],
  "주스": ["마시다", "피크닉", "물", "우유", "컵"],
  "도시락": ["피크닉", "마시다", "주스", "물", "돗자리"],
  "돗자리": ["피크닉", "도시락", "주스", "물", "마시다"],
};

function normalizeWordText(value: string) {
  return value.trim().replace(/\s+/g, " ").toLowerCase();
}

function dedupeWords(words: ParentsManagedWord[]) {
  const seenTexts = new Set<string>();

  return words.filter((word) => {
    const normalizedText = normalizeWordText(word.text);

    if (seenTexts.has(normalizedText)) {
      return false;
    }

    seenTexts.add(normalizedText);
    return true;
  });
}

export function buildChildrenWordRecommendations({
  words,
  selectedWordKeys,
  limit = DEFAULT_RECOMMENDATION_LIMIT,
}: {
  words: ParentsManagedWord[];
  selectedWordKeys: string[];
  limit?: number;
}) {
  if (selectedWordKeys.length === 0 || words.length === 0) {
    return [];
  }

  const wordByKey = new Map(words.map((word) => [word.key, word] as const));
  const lastSelectedWord = [...selectedWordKeys]
    .reverse()
    .map((key) => wordByKey.get(key))
    .find((word): word is ParentsManagedWord => Boolean(word));

  if (!lastSelectedWord) {
    return [];
  }

  const normalizedSelectedTexts = new Set(
    selectedWordKeys
      .map((key) => wordByKey.get(key)?.text)
      .filter((text): text is string => Boolean(text))
      .map(normalizeWordText),
  );
  const wordByText = new Map(
    words.map((word) => [normalizeWordText(word.text), word] as const),
  );
  const curatedWords =
    CURATED_CHILD_WORD_RECOMMENDATIONS[normalizeWordText(lastSelectedWord.text)]
      ?.map((text) => wordByText.get(normalizeWordText(text)))
      .filter((word): word is ParentsManagedWord => Boolean(word))
      .filter(
        (word) => !normalizedSelectedTexts.has(normalizeWordText(word.text)),
      ) ?? [];
  const sameCategoryWords = words.filter(
    (word) =>
      word.categoryId === lastSelectedWord.categoryId &&
      !normalizedSelectedTexts.has(normalizeWordText(word.text)) &&
      normalizeWordText(word.text) !== normalizeWordText(lastSelectedWord.text),
  );
  const fallbackWords = words.filter(
    (word) =>
      !normalizedSelectedTexts.has(normalizeWordText(word.text)) &&
      normalizeWordText(word.text) !== normalizeWordText(lastSelectedWord.text),
  );

  return dedupeWords([
    ...curatedWords,
    ...sameCategoryWords,
    ...fallbackWords,
  ]).slice(0, limit);
}
