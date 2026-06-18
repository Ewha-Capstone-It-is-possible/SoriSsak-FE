import { apiClient, type ApiSuccessResponse, unwrapApiResponse } from "@/shared/apis";

export type ParentAccount = {
  parent_id: number;
  baby_id: number;
  parent_name: string;
  email: string;
  is_active: boolean;
  created_at: string;
};

export type AuthSession = {
  access_token: string;
  token_type: string;
  expires_at: string;
  parent: ParentAccount;
};

export type RegisterParentRequest = {
  baby_id: number;
  parent_name: string;
  email: string;
  password: string;
};

export type RegisterParentResponse = ApiSuccessResponse<AuthSession>;

export async function registerParent(
  payload: RegisterParentRequest,
): Promise<AuthSession> {
  const response = await apiClient.post<RegisterParentResponse>(
    "/auth/register",
    payload,
  );

  return unwrapApiResponse(response.data);
}
