import { BannerReportIcon } from "@/shared/assets/icons";
import { router } from "expo-router";
import { ParentsPlaceholderCard } from "../parents-placeholder-card/ParentsPlaceholderCard";
import { ParentsScreenScaffold } from "../parents-screen-scaffold/ParentsScreenScaffold";

export function ParentsReportView() {
  return (
    <ParentsScreenScaffold activeTab="statistics">
      <ParentsPlaceholderCard
        description="통계 홈에서 이어지는 리포트 상세 페이지 자리입니다. 기간 필터나 주간/월간 리포트 카드가 붙어도 현재 구조에서 계속 확장할 수 있습니다."
        icon={<BannerReportIcon color="#A3A3A3" height={22} width={22} />}
        onPrimaryActionPress={() => {
          router.replace("/parents/statistics");
        }}
        primaryActionLabel="통계 홈으로"
        title="리포트"
      />
    </ParentsScreenScaffold>
  );
}
