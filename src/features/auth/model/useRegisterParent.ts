import { useState } from "react";
import {
  registerParent as registerParentApi,
  type AuthSession,
  type RegisterParentRequest,
} from "../api";

const useRegisterParent = () => {
  const [isRegisterParentPending, setIsRegisterParentPending] = useState(false);

  const registerParent = async (
    payload: RegisterParentRequest,
  ): Promise<AuthSession> => {
    setIsRegisterParentPending(true);

    try {
      return await registerParentApi(payload);
    } finally {
      setIsRegisterParentPending(false);
    }
  };

  return {
    isRegisterParentPending,
    registerParent,
  };
};

export default useRegisterParent;
