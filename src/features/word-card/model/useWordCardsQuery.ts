import { useQuery } from "@tanstack/react-query";
import { TEST_BABY_ID } from "@/shared/configs";
import { fetchWordCards } from "../api";
import { createWordCardsReadModel } from "./wordCardReadModel";

const hasValidBabyId = (babyId: number) => {
  return babyId > 0;
};

export const getWordCardsQueryKey = (babyId: number) => {
  return ["word-cards", babyId] as const;
};

type UseWordCardsQueryProps = {
  babyId?: number;
  enabled?: boolean;
};

export const useWordCardsQuery = ({
  babyId = TEST_BABY_ID,
  enabled = true,
}: UseWordCardsQueryProps = {}) => {
  return useQuery({
    enabled: enabled && hasValidBabyId(babyId),
    queryFn: () => fetchWordCards(babyId),
    queryKey: getWordCardsQueryKey(babyId),
    retry: false,
    select: createWordCardsReadModel,
  });
};
