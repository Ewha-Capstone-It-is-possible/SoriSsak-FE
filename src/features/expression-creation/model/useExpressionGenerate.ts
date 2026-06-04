import { useState } from "react";
import { TEST_BABY_ID } from "@/shared/configs";
import {
  generateExpression,
  type GenerateExpressionWord,
  type GeneratedExpression,
} from "../api";

type GenerateExpressionParams = {
  words: GenerateExpressionWord[];
  emotion?: string;
};

/**
 * 멀티모달 '말하기' 호출 훅.
 * 선택 단어 배열 → 백엔드 `/expressions/generate` → AI 문장 보정 + 이미지 + 음성.
 * 백엔드/AI 가 항상 graceful 응답하지만, 네트워크 자체 실패 시엔 null 을 돌려준다.
 */
export function useExpressionGenerate() {
  const [hasGenerateError, setHasGenerateError] = useState(false);
  const [isGeneratePending, setIsGeneratePending] = useState(false);

  const generate = async ({
    words,
    emotion = "happy",
  }: GenerateExpressionParams): Promise<GeneratedExpression | null> => {
    if (words.length === 0) {
      return null;
    }

    setIsGeneratePending(true);
    setHasGenerateError(false);

    try {
      return await generateExpression({
        baby_id: TEST_BABY_ID,
        words,
        emotion,
        save: true,
      });
    } catch {
      setHasGenerateError(true);
      return null;
    } finally {
      setIsGeneratePending(false);
    }
  };

  return {
    generate,
    hasGenerateError,
    isGeneratePending,
  };
}
