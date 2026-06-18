import type { RecommendedWord } from "@/features/word-recommendation/api/wordRecommendationApi";
import {
  createReadableRecommendedWordCard,
  type ReadableWordCard,
} from "./wordCardReadModel";

function normalizeWordText(value: string) {
  return value.trim().replace(/\s+/g, " ").toLowerCase();
}

function resolveRecommendedWordCard({
  recommendedWord,
  words,
}: {
  recommendedWord: RecommendedWord;
  words: ReadableWordCard[];
}) {
  if (recommendedWord.baby_card_id !== null) {
    const matchedBabyCard = words.find(
      (word) => word.baby_card_id === recommendedWord.baby_card_id,
    );

    if (matchedBabyCard) {
      return matchedBabyCard;
    }
  }

  if (recommendedWord.card_id !== null) {
    const matchedCard = words.find(
      (word) => word.card_id === recommendedWord.card_id,
    );

    if (matchedCard) {
      return matchedCard;
    }
  }

  return words.find(
    (word) =>
      normalizeWordText(word.text) === normalizeWordText(recommendedWord.text),
  );
}

export function createRecommendationWordCards({
  recommendedWords,
  selectedWordKeys,
  words,
}: {
  recommendedWords: RecommendedWord[];
  selectedWordKeys: string[];
  words: ReadableWordCard[];
}) {
  const selectedWordKeySet = new Set(selectedWordKeys);
  const seenWordKeys = new Set<string>();

  return recommendedWords
    .map((recommendedWord) => {
      const resolvedRecommendedWord = resolveRecommendedWordCard({
        recommendedWord,
        words,
      });

      if (resolvedRecommendedWord) {
        return resolvedRecommendedWord;
      }

      return createReadableRecommendedWordCard(recommendedWord);
    })
    .filter((word): word is ReadableWordCard => Boolean(word))
    .filter((word) => !selectedWordKeySet.has(word.key))
    .filter((word) => {
      if (seenWordKeys.has(word.key)) {
        return false;
      }

      seenWordKeys.add(word.key);
      return true;
    });
}
