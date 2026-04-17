export type ApiSuccessResponse<TData> = {
  success: true;
  data: TData;
  message: string;
};

export type ApiFailureResponse = {
  success: false;
  error: {
    code: string;
    message: string;
  };
};

export type ApiResponse<TData> =
  | ApiSuccessResponse<TData>
  | ApiFailureResponse;

export type ApiNotFoundResponse = {
  detail: string;
};

export type ApiValidationErrorDetail = {
  type: string;
  loc: Array<number | string>;
  msg: string;
};

export type ApiValidationErrorResponse = {
  detail: ApiValidationErrorDetail[];
};

export function unwrapApiResponse<TData>(response: ApiResponse<TData>): TData {
  if (!response.success) {
    throw new Error(response.error.message);
  }

  return response.data;
}
