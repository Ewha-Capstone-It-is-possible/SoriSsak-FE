import { useState } from "react";
import { TEST_BABY_ID } from "@/shared/configs";
import { createExpression, type ExpressionRecord } from "../api";

type SaveExpressionParams = {
  playedTts: boolean;
  sentenceText: string;
};

export function useExpressionSave() {
  const [hasSaveExpressionError, setHasSaveExpressionError] = useState(false);
  const [isSaveExpressionPending, setIsSaveExpressionPending] = useState(false);

  const saveExpression = async ({
    playedTts,
    sentenceText,
  }: SaveExpressionParams): Promise<ExpressionRecord | null> => {
    const trimmedSentenceText = sentenceText.trim();

    if (!trimmedSentenceText) {
      return null;
    }

    setIsSaveExpressionPending(true);
    setHasSaveExpressionError(false);

    try {
      return await createExpression({
        baby_id: TEST_BABY_ID,
        played_tts: playedTts,
        sentence_text: trimmedSentenceText,
      });
    } catch {
      setHasSaveExpressionError(true);
      return null;
    } finally {
      setIsSaveExpressionPending(false);
    }
  };

  return {
    hasSaveExpressionError,
    isSaveExpressionPending,
    saveExpression,
  };
}
