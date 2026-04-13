import { SetIcon } from "@/shared/assets/icons";
import { ParentsPlaceholderCard } from "../parents-placeholder-card/ParentsPlaceholderCard";
import { ParentsScreenScaffold } from "../parents-screen-scaffold/ParentsScreenScaffold";

export function ParentsSettingView() {
  return (
    <ParentsScreenScaffold activeTab="setting">
      <ParentsPlaceholderCard
        description="설정은 항목별 상세 화면이 더 붙을 가능성이 커서, 현재 `setting` 폴더 아래에 세부 페이지를 계속 추가할 수 있게 진입점만 열어 둔 상태입니다."
        icon={<SetIcon color="#A3A3A3" height={22} width={22} />}
        title="설정 홈"
      />
    </ParentsScreenScaffold>
  );
}
