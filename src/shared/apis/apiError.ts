import { isAxiosError } from "axios";
import type {
  ApiFailureResponse,
  ApiValidationErrorDetail,
  ApiValidationErrorResponse,
} from "./apiResponse";

type ApiRequestErrorProps = {
  status?: number;
  code?: string;
  responseData?: unknown;
};

type ApiResponseErrorData =
  | ApiFailureResponse
  | ApiValidationErrorResponse
  | {
      detail: string;
    };

const DEFAULT_API_ERROR_MESSAGE = "요청 처리 중 오류가 발생했습니다.";
const NETWORK_ERROR_MESSAGE = "네트워크 연결을 확인해주세요.";
const TIMEOUT_ERROR_MESSAGE = "요청 시간이 초과되었습니다.";
const SERVER_ERROR_MESSAGE = "서버 오류가 발생했습니다.";
const API_TIMEOUT_ERROR_CODE = "ECONNABORTED";
const API_NETWORK_ERROR_CODE = "ERR_NETWORK";

export class ApiRequestError extends Error {
  status?: number;
  code?: string;
  responseData?: unknown;

  constructor(
    message: string,
    { status, code, responseData }: ApiRequestErrorProps = {},
  ) {
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
    this.code = code;
    this.responseData = responseData;
  }
}

const isRecord = (value: unknown): value is Record<string, unknown> => {
  return typeof value === "object" && value !== null;
};

const hasStringDetail = (
  value: unknown,
): value is {
  detail: string;
} => {
  return isRecord(value) && typeof value.detail === "string";
};

const hasApiFailureResponse = (value: unknown): value is ApiFailureResponse => {
  if (!isRecord(value) || value.success !== false || !isRecord(value.error)) {
    return false;
  }

  return (
    typeof value.error.code === "string" &&
    typeof value.error.message === "string"
  );
};

const hasValidationDetail = (
  value: unknown,
): value is ApiValidationErrorDetail => {
  if (!isRecord(value) || !Array.isArray(value.loc)) {
    return false;
  }

  return typeof value.type === "string" && typeof value.msg === "string";
};

const hasValidationDetailArray = (
  value: unknown,
): value is ApiValidationErrorResponse => {
  if (!isRecord(value) || !Array.isArray(value.detail)) {
    return false;
  }

  return value.detail.every(hasValidationDetail);
};

const getApiErrorCode = (responseData: unknown, axiosErrorCode?: string) => {
  if (hasApiFailureResponse(responseData)) {
    return responseData.error.code;
  }

  return axiosErrorCode;
};

const createApiErrorMessage = ({
  responseData,
  status,
  axiosErrorCode,
  fallbackMessage,
}: {
  responseData: unknown;
  status?: number;
  axiosErrorCode?: string;
  fallbackMessage: string;
}) => {
  if (hasApiFailureResponse(responseData)) {
    return responseData.error.message;
  }

  if (hasStringDetail(responseData)) {
    return responseData.detail;
  }

  if (hasValidationDetailArray(responseData)) {
    return responseData.detail.map(({ msg }) => msg).join(", ");
  }

  if (axiosErrorCode === API_TIMEOUT_ERROR_CODE) {
    return TIMEOUT_ERROR_MESSAGE;
  }

  if (fallbackMessage === "Network Error") {
    return NETWORK_ERROR_MESSAGE;
  }

  if (status !== undefined && status >= 500) {
    return SERVER_ERROR_MESSAGE;
  }

  return fallbackMessage || DEFAULT_API_ERROR_MESSAGE;
};

export const createApiRequestError = (error: unknown) => {
  if (!isAxiosError<ApiResponseErrorData>(error)) {
    if (error instanceof Error) {
      return error;
    }

    return new ApiRequestError(DEFAULT_API_ERROR_MESSAGE);
  }

  const responseData = error.response?.data;
  const status = error.response?.status;
  const message = createApiErrorMessage({
    responseData,
    status,
    axiosErrorCode: error.code,
    fallbackMessage: error.message,
  });

  return new ApiRequestError(message, {
    status,
    code: getApiErrorCode(responseData, error.code),
    responseData,
  });
};

export const checkIsApiTimeoutError = (error: unknown) => {
  return (
    error instanceof ApiRequestError &&
    error.code === API_TIMEOUT_ERROR_CODE
  );
};

export const checkIsApiConnectionError = (error: unknown) => {
  return (
    error instanceof ApiRequestError &&
    (error.code === API_TIMEOUT_ERROR_CODE ||
      error.code === API_NETWORK_ERROR_CODE)
  );
};
