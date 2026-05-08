import { useQuery } from "@tanstack/react-query";
import { TEST_BABY_ID } from "@/shared/configs";
import { fetchChildProfile } from "../api";

const CHILD_PROFILE_QUERY_KEY = ["child-profile", TEST_BABY_ID] as const;

export const useChildProfileQuery = () => {
  return useQuery({
    queryKey: CHILD_PROFILE_QUERY_KEY,
    queryFn: () => fetchChildProfile(TEST_BABY_ID),
    retry: false,
  });
};
