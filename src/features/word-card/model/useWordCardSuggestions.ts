import { useState } from "react";
import {
  fetchWordCardSuggestions as fetchWordCardSuggestionsApi,
  type SuggestedWord,
  type WordCardSuggestRequest,
} from "../api/wordCardSuggestApi";

const useWordCardSuggestions = () => {
  const [hasWordCardSuggestError, setHasWordCardSuggestError] =
    useState(false);
  const [isWordCardSuggestPending, setIsWordCardSuggestPending] =
    useState(false);

  const fetchWordCardSuggestions = async (
    payload: WordCardSuggestRequest,
  ): Promise<SuggestedWord[]> => {
    setIsWordCardSuggestPending(true);
    setHasWordCardSuggestError(false);

    try {
      return await fetchWordCardSuggestionsApi(payload);
    } catch (error) {
      setHasWordCardSuggestError(true);
      throw error;
    } finally {
      setIsWordCardSuggestPending(false);
    }
  };

  return {
    fetchWordCardSuggestions,
    hasWordCardSuggestError,
    isWordCardSuggestPending,
  };
};

export default useWordCardSuggestions;
