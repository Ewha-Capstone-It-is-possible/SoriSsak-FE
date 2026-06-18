import { useQuery } from "@tanstack/react-query";
import { TEST_BABY_ID } from "@/shared/configs";
import { fetchEmotionDiary } from "../api";

const hasValidBabyId = (babyId: number) => {
  return babyId > 0;
};

export const getEmotionDiaryQueryKey = (babyId: number, date: string) => {
  return ["emotion-diary", babyId, date] as const;
};

type UseEmotionDiaryQueryProps = {
  babyId?: number;
  date: string;
  enabled?: boolean;
};

export const useEmotionDiaryQuery = ({
  babyId = TEST_BABY_ID,
  date,
  enabled = true,
}: UseEmotionDiaryQueryProps) => {
  return useQuery({
    enabled: enabled && hasValidBabyId(babyId) && Boolean(date),
    queryFn: () =>
      fetchEmotionDiary({
        babyId,
        date,
      }),
    queryKey: getEmotionDiaryQueryKey(babyId, date),
    retry: false,
  });
};
