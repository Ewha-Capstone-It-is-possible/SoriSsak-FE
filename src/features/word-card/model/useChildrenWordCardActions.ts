import { TEST_BABY_ID } from "@/shared/configs";
import { fetchWordRecommendations } from "@/features/word-recommendation/api/wordRecommendationApi";
import { createWordUsageLog } from "@/features/word-usage-log/api/wordUsageLogApi";
import { useEffect, useRef, useState } from "react";
import {
  addChildrenSelectedWord,
  removeChildrenSelectedWord,
} from "./childrenSelectedWordsStore";
import { createRecommendationWordCards } from "./recommendationWordCards";
import type { ReadableWordCard } from "./wordCardReadModel";

type ChildrenWordCardActionContext = {
  categoryId?: string;
  categoryLabel?: string;
  screen: string;
};

type UseChildrenWordCardActionsProps = {
  context: ChildrenWordCardActionContext;
  selectedWordKeys: string[];
  words: ReadableWordCard[];
};

function createLogContextJson({
  context,
  word,
}: {
  context: ChildrenWordCardActionContext;
  word: ReadableWordCard;
}) {
  return {
    category: context.categoryLabel ?? word.category?.name ?? null,
    category_id: context.categoryId ?? word.categoryId,
    screen: context.screen,
  };
}

function createSelectedWords({
  selectedWordKeys,
  words,
}: {
  selectedWordKeys: string[];
  words: ReadableWordCard[];
}) {
  return selectedWordKeys
    .map((selectedWordKey) =>
      words.find((word) => word.key === selectedWordKey),
    )
    .filter((word): word is ReadableWordCard => Boolean(word));
}

async function requestRecommendations({
  onRecommendationError,
  onRecommendationPendingChange,
  onRecommendedWordsChange,
  requestId,
  requestIdRef,
  selectedWordKeys,
  word,
  words,
}: {
  onRecommendationError: (nextValue: boolean) => void;
  onRecommendationPendingChange: (nextValue: boolean) => void;
  onRecommendedWordsChange: (nextValue: ReadableWordCard[]) => void;
  requestId: number;
  requestIdRef: { current: number };
  selectedWordKeys: string[];
  word: ReadableWordCard;
  words: ReadableWordCard[];
}) {
  onRecommendationPendingChange(true);
  onRecommendationError(false);

  try {
    const recommendationResult = await fetchWordRecommendations({
      baby_id: TEST_BABY_ID,
      selected_baby_card_id: word.baby_card_id ?? null,
      selected_card_id: word.card_id ?? null,
    });

    if (requestIdRef.current !== requestId) {
      return;
    }

    onRecommendedWordsChange(
      createRecommendationWordCards({
        recommendedWords: recommendationResult.recommended_words,
        selectedWordKeys,
        words,
      }),
    );
  } catch {
    if (requestIdRef.current !== requestId) {
      return;
    }

    onRecommendedWordsChange([]);
    onRecommendationError(true);
  } finally {
    if (requestIdRef.current === requestId) {
      onRecommendationPendingChange(false);
    }
  }
}

export function useChildrenWordCardActions({
  context,
  selectedWordKeys,
  words,
}: UseChildrenWordCardActionsProps) {
  const recommendationRequestIdRef = useRef(0);
  const latestSelectedWordRef = useRef<ReadableWordCard | null>(null);
  const selectedWordKeysRef = useRef(selectedWordKeys);
  const wordsRef = useRef(words);
  const selectedWords = createSelectedWords({
    selectedWordKeys,
    words,
  });
  const latestSelectedWord =
    selectedWords.length > 0 ? selectedWords[selectedWords.length - 1] : null;
  const latestSelectedWordKey = latestSelectedWord?.key ?? null;
  const selectedWordKeysSignature = selectedWordKeys.join(",");
  const [isRecommendationPending, setIsRecommendationPending] = useState(false);
  const [hasRecommendationError, setHasRecommendationError] = useState(false);
  const [recommendedWords, setRecommendedWords] = useState<ReadableWordCard[]>(
    [],
  );

  useEffect(() => {
    selectedWordKeysRef.current = selectedWordKeys;
  }, [selectedWordKeys]);

  useEffect(() => {
    latestSelectedWordRef.current = latestSelectedWord;
  }, [latestSelectedWord]);

  useEffect(() => {
    wordsRef.current = words;
  }, [words]);

  useEffect(() => {
    const currentLatestSelectedWord = latestSelectedWordRef.current;

    if (!currentLatestSelectedWord) {
      recommendationRequestIdRef.current += 1;
      setRecommendedWords((currentRecommendedWords) => {
        if (currentRecommendedWords.length === 0) {
          return currentRecommendedWords;
        }

        return [];
      });
      setHasRecommendationError(false);
      setIsRecommendationPending(false);
      return;
    }

    recommendationRequestIdRef.current += 1;
    const requestId = recommendationRequestIdRef.current;

    void requestRecommendations({
      onRecommendationError: setHasRecommendationError,
      onRecommendationPendingChange: setIsRecommendationPending,
      onRecommendedWordsChange: setRecommendedWords,
      requestId,
      requestIdRef: recommendationRequestIdRef,
      selectedWordKeys: selectedWordKeysRef.current,
      word: currentLatestSelectedWord,
      words: wordsRef.current,
    });
  }, [latestSelectedWordKey, selectedWordKeysSignature]);

  const handleSelectWord = (word: ReadableWordCard) => {
    const isAlreadySelected = selectedWordKeys.includes(word.key);

    addChildrenSelectedWord(word.key);

    void createWordUsageLog({
      baby_card_id: word.baby_card_id ?? null,
      baby_id: TEST_BABY_ID,
      card_id: word.card_id ?? null,
      context_json: createLogContextJson({
        context,
        word,
      }),
      text_snapshot: word.text,
      used_at: new Date().toISOString(),
    }).catch(() => {
      return null;
    });

    if (!isAlreadySelected) {
      return;
    }

    recommendationRequestIdRef.current += 1;
    const requestId = recommendationRequestIdRef.current;

    void requestRecommendations({
      onRecommendationError: setHasRecommendationError,
      onRecommendationPendingChange: setIsRecommendationPending,
      onRecommendedWordsChange: setRecommendedWords,
      requestId,
      requestIdRef: recommendationRequestIdRef,
      selectedWordKeys: selectedWordKeysRef.current,
      word,
      words: wordsRef.current,
    });
  };

  const handleRemoveSelectedWord = (key: string) => {
    removeChildrenSelectedWord(key);
  };

  const retryRecommendations = () => {
    if (!latestSelectedWord) {
      return;
    }

    recommendationRequestIdRef.current += 1;
    const requestId = recommendationRequestIdRef.current;

    void requestRecommendations({
      onRecommendationError: setHasRecommendationError,
      onRecommendationPendingChange: setIsRecommendationPending,
      onRecommendedWordsChange: setRecommendedWords,
      requestId,
      requestIdRef: recommendationRequestIdRef,
      selectedWordKeys: selectedWordKeysRef.current,
      word: latestSelectedWord,
      words: wordsRef.current,
    });
  };

  return {
    handleRemoveSelectedWord,
    handleSelectWord,
    hasRecommendationError,
    isRecommendationPending,
    recommendedWords,
    retryRecommendations,
    selectedWords,
  };
}
