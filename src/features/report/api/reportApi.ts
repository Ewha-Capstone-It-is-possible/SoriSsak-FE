import {
  ApiRequestError,
  type ApiResponse,
  apiClient,
  unwrapApiResponse,
} from "@/shared/apis";

export type ReportTopWord = {
  count: number;
  text: string;
};

export type ReportSummary = {
  average_sentence_length: number;
  category_chart_url: string | null;
  emotion_chart_url: string | null;
  emotion_counts: Record<string, number>;
  insight: string;
  recent_sentences: string[];
  top_words: ReportTopWord[];
  total_selections: number;
  total_sentences: number;
  unique_words: number;
  words_chart_url: string | null;
};

type FetchReportSummaryParams = {
  babyId: number;
  days: number;
};

const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null;
};

const getStringValue = (value: unknown) => {
  return typeof value === "string" ? value : "";
};

const getNullableStringValue = (value: unknown) => {
  return typeof value === "string" ? value : null;
};

const getNumberValue = (value: unknown) => {
  return typeof value === "number" ? value : 0;
};

const getStringArrayValue = (value: unknown) => {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is string => typeof item === "string");
};

const getEmotionCountsValue = (value: unknown) => {
  if (!isRecord(value)) {
    return {};
  }

  return Object.entries(value).reduce<Record<string, number>>(
    (emotionCounts, [key, count]) => {
      if (typeof count !== "number") {
        return emotionCounts;
      }

      return {
        ...emotionCounts,
        [key]: count,
      };
    },
    {},
  );
};

const getTopWordsValue = (value: unknown) => {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.reduce<ReportTopWord[]>((topWords, item) => {
    if (!isRecord(item)) {
      return topWords;
    }

    const text = getStringValue(item.text);

    if (!text) {
      return topWords;
    }

    return [
      ...topWords,
      {
        count: getNumberValue(item.count),
        text,
      },
    ];
  }, []);
};

const checkIsWrappedReportResponse = (
  value: unknown,
): value is ApiResponse<unknown> => {
  return isRecord(value) && typeof value.success === "boolean";
};

const normalizeReportSummary = (value: unknown): ReportSummary => {
  if (!isRecord(value)) {
    throw new ApiRequestError("리포트 응답 형식이 올바르지 않습니다.");
  }

  return {
    average_sentence_length: getNumberValue(value.average_sentence_length),
    category_chart_url: getNullableStringValue(value.category_chart_url),
    emotion_chart_url: getNullableStringValue(value.emotion_chart_url),
    emotion_counts: getEmotionCountsValue(value.emotion_counts),
    insight: getStringValue(value.insight),
    recent_sentences: getStringArrayValue(value.recent_sentences),
    top_words: getTopWordsValue(value.top_words),
    total_selections: getNumberValue(value.total_selections),
    total_sentences: getNumberValue(value.total_sentences),
    unique_words: getNumberValue(value.unique_words),
    words_chart_url: getNullableStringValue(value.words_chart_url),
  };
};

export const fetchReportSummary = async ({
  babyId,
  days,
}: FetchReportSummaryParams): Promise<ReportSummary | null> => {
  try {
    const response = await apiClient.get<unknown>(`/reports/${babyId}`, {
      params: {
        days,
      },
    });
    const responseData = response.data;
    const resolvedData = checkIsWrappedReportResponse(responseData)
      ? unwrapApiResponse(responseData)
      : responseData;

    return normalizeReportSummary(resolvedData);
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 404) {
      return null;
    }

    throw error;
  }
};
