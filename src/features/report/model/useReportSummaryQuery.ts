import { useQuery } from "@tanstack/react-query";
import { TEST_BABY_ID } from "@/shared/configs";
import { fetchReportSummary } from "../api";

const hasValidBabyId = (babyId: number) => {
  return babyId > 0;
};

export const getReportSummaryQueryKey = (babyId: number, days: number) => {
  return ["report-summary", babyId, days] as const;
};

type UseReportSummaryQueryProps = {
  babyId?: number;
  days: number;
  enabled?: boolean;
};

export const useReportSummaryQuery = ({
  babyId = TEST_BABY_ID,
  days,
  enabled = true,
}: UseReportSummaryQueryProps) => {
  return useQuery({
    enabled: enabled && hasValidBabyId(babyId) && days > 0,
    queryFn: () =>
      fetchReportSummary({
        babyId,
        days,
      }),
    queryKey: getReportSummaryQueryKey(babyId, days),
    retry: false,
  });
};
