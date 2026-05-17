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
    queryFn: async () => {
      const wordCards = await fetchWordCards(babyId);

      console.log("raw word cards response", wordCards);
      console.log(
        "raw word cards category snapshot",
        wordCards.map((wordCard) => ({
          baby_card_id: wordCard.baby_card_id,
          card_id: wordCard.card_id,
          category: wordCard.category,
          text: wordCard.text,
        })),
      );

      return wordCards;
    },
    queryKey: getWordCardsQueryKey(babyId),
    retry: false,
    select: (wordCards) => {
      const readModel = createWordCardsReadModel(wordCards);

      console.log("word cards read model", readModel);
      console.log("word cards categories", readModel.categories);

      return readModel;
    },
  });
};
