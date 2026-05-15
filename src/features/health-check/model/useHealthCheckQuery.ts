import { useQuery } from "@tanstack/react-query";
import { fetchHealthCheck } from "../api";

export const HEALTH_CHECK_QUERY_KEY = ["health-check"] as const;

type UseHealthCheckQueryProps = {
  enabled?: boolean;
};

export const useHealthCheckQuery = ({
  enabled = true,
}: UseHealthCheckQueryProps = {}) => {
  return useQuery({
    enabled,
    queryFn: fetchHealthCheck,
    queryKey: HEALTH_CHECK_QUERY_KEY,
    retry: false,
  });
};
