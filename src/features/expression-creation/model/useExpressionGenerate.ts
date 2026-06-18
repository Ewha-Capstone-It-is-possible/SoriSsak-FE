import { useState } from "react";
import {
  generateExpression as generateExpressionApi,
  type GenerateExpressionRequest,
  type GeneratedExpression,
} from "../api";

const useExpressionGenerate = () => {
  const [hasGenerateExpressionError, setHasGenerateExpressionError] =
    useState(false);
  const [isGenerateExpressionPending, setIsGenerateExpressionPending] =
    useState(false);

  const generateExpression = async (
    payload: GenerateExpressionRequest,
  ): Promise<GeneratedExpression> => {
    setIsGenerateExpressionPending(true);
    setHasGenerateExpressionError(false);

    try {
      return await generateExpressionApi(payload);
    } catch (error) {
      setHasGenerateExpressionError(true);
      throw error;
    } finally {
      setIsGenerateExpressionPending(false);
    }
  };

  return {
    generateExpression,
    hasGenerateExpressionError,
    isGenerateExpressionPending,
  };
};

export default useExpressionGenerate;
