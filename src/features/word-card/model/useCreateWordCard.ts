import { useState } from "react";
import {
  createWordCard as createWordCardApi,
  type CreateWordCardRequest,
} from "../api/createWordCardApi";

const useCreateWordCard = () => {
  const [hasCreateWordCardError, setHasCreateWordCardError] = useState(false);
  const [isCreateWordCardPending, setIsCreateWordCardPending] =
    useState(false);

  const createWordCard = async (payload: CreateWordCardRequest) => {
    setIsCreateWordCardPending(true);
    setHasCreateWordCardError(false);

    try {
      return await createWordCardApi(payload);
    } catch (error) {
      setHasCreateWordCardError(true);
      throw error;
    } finally {
      setIsCreateWordCardPending(false);
    }
  };

  return {
    createWordCard,
    hasCreateWordCardError,
    isCreateWordCardPending,
  };
};

export default useCreateWordCard;
