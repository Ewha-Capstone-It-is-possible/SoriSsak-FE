import { apiClient } from "@/shared/apis/apiClient";
import {
  type ApiSuccessResponse,
  unwrapApiResponse,
} from "@/shared/apis/apiResponse";

export const CHILD_SEX = {
  MALE: "M",
  FEMALE: "F",
} as const;

export type ChildSex = (typeof CHILD_SEX)[keyof typeof CHILD_SEX];

export type ChildProfile = {
  baby_id: number;
  baby_name: string;
  sex: ChildSex;
  birth: string;
  created_at: string;
  updated_at: string;
};

export type ChildProfileResponse = ApiSuccessResponse<ChildProfile>;

export async function fetchChildProfile(
  babyId: number,
): Promise<ChildProfile> {
  const response = await apiClient.get<ChildProfileResponse>(
    `/children/${babyId}`,
  );

  return unwrapApiResponse(response.data);
}
