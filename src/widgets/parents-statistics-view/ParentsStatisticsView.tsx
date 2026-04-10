import { BannerReportIcon } from "@/shared/assets/icons";
import { router } from "expo-router";
import { ParentsPlaceholderCard } from "../parents-placeholder-card/ParentsPlaceholderCard";
import { ParentsScreenScaffold } from "../parents-screen-scaffold/ParentsScreenScaffold";

export function ParentsStatisticsView() {
  return (
    <ParentsScreenScaffold activeTab="statistics">
      <ParentsPlaceholderCard
        description="통계 홈에서는 아이 사용 기록, 최근 변화, 리포트 진입점을 묶는 구조로 확장하면 됩니다. 지금은 리포트 뎁스만 먼저 연결해 두었습니다."
        icon={<BannerReportIcon color="#A3A3A3" height={22} width={22} />}
        onPrimaryActionPress={() => {
          router.push("/parents/statistics/report");
        }}
        primaryActionLabel="리포트 보기"
        title="통계 홈"
      />
    </ParentsScreenScaffold>
  );
}
