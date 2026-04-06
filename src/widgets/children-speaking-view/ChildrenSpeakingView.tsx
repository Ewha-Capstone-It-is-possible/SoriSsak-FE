import { router } from "expo-router";
import { ScreenPlaceholder } from "@/shared/ui";

export function ChildrenSpeakingView() {
  return (
    <ScreenPlaceholder
      eyebrow="Children"
      title="말하기 메인 화면"
      description="아동 화면 진입 직후 보일 `children/speaking` 라우트를 먼저 만들어 두었습니다. 이후 푸터와 본문 기능을 이 화면에 확장하면 됩니다."
      actionLabel="배지 보기"
      onActionPress={() => {
        router.push("/children/badge");
      }}
    />
  );
}
