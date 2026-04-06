import { router } from "expo-router";
import { ScreenPlaceholder } from "@/shared/ui";

export function ChildrenBadgeView() {
  return (
    <ScreenPlaceholder
      eyebrow="Children"
      title="말하기 배지 화면"
      description="배지 조회 화면은 `children/badge` 라우트에 분리해두었습니다. 이후 푸터와 배지 목록 컴포넌트를 이 화면에 붙이면 됩니다."
      actionLabel="말하기 화면으로 돌아가기"
      onActionPress={() => {
        router.replace("/children/speaking");
      }}
    />
  );
}
