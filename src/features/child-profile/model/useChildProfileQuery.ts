import { useQuery } from "@tanstack/react-query";
import { TEST_BABY_ID } from "@/shared/configs";
import { fetchChildProfile } from "../api";
import { createChildProfileReadModel } from "./childProfileReadModel";

const hasValidBabyId = (babyId: number) => {
  return babyId > 0;
};

export const getChildProfileQueryKey = (babyId: number) => {
  return ["child-profile", babyId] as const;
};

type UseChildProfileQueryProps = {
  babyId?: number;
  enabled?: boolean;
};

export const useChildProfileQuery = ({
  babyId = TEST_BABY_ID,
  enabled = true,
}: UseChildProfileQueryProps = {}) => {
  return useQuery({
    enabled: enabled && hasValidBabyId(babyId),
    queryFn: () => fetchChildProfile(babyId),
    queryKey: getChildProfileQueryKey(babyId),
    retry: false,
    select: createChildProfileReadModel,
  });
};
