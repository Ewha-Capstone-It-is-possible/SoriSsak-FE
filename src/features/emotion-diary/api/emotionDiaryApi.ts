import {
  ApiRequestError,
  apiClient,
  type ApiSuccessResponse,
  unwrapApiResponse,
} from "@/shared/apis";

export type EmotionDiary = {
  date: string;
  diary: string;
  mood: string;
  sentences: string[];
};

type FetchEmotionDiaryParams = {
  babyId: number;
  date: string;
};

const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null;
};

const getStringValue = (value: unknown) => {
  return typeof value === "string" ? value : "";
};

const getStringArrayValue = (value: unknown) => {
  if (!Array.isArray(value)) {
    return [];
  }

  return value.filter((item): item is string => typeof item === "string");
};

const checkIsWrappedEmotionDiaryResponse = (
  value: unknown,
): value is ApiSuccessResponse<unknown> => {
  return isRecord(value) && value.success === true && "data" in value;
};

const normalizeEmotionDiary = (value: unknown): EmotionDiary => {
  if (!isRecord(value)) {
    throw new ApiRequestError("감정일기 응답 형식이 올바르지 않습니다.");
  }

  return {
    date: getStringValue(value.date),
    diary: getStringValue(value.diary),
    mood: getStringValue(value.mood),
    sentences: getStringArrayValue(value.sentences),
  };
};

export const fetchEmotionDiary = async ({
  babyId,
  date,
}: FetchEmotionDiaryParams): Promise<EmotionDiary | null> => {
  try {
    const response = await apiClient.get<unknown>(`/reports/${babyId}/diary`, {
      params: {
        date,
      },
    });
    const responseData = response.data;
    const resolvedData = checkIsWrappedEmotionDiaryResponse(responseData)
      ? unwrapApiResponse(responseData)
      : responseData;

    return normalizeEmotionDiary(resolvedData);
  } catch (error) {
    if (error instanceof ApiRequestError && error.status === 404) {
      return null;
    }

    throw error;
  }
};
