import { router } from "expo-router";
import { BottomNavBar, Button, ScreenPlaceholder } from "@/shared/ui";

export function ChildrenSpeakingView() {
  return (
    <ScreenPlaceholder
      eyebrow="Children"
      title="말하기 메인 화면"
      description="하단 네비게이션 바 안에서 현재 화면과 이동할 화면을 함께 보여주도록 구성했습니다. 이후 말하기 본문만 이 화면 위쪽에 채우면 됩니다."
      bottomBar={
        <BottomNavBar>
          <Button
            label="말하기"
            onPress={() => {
              router.replace("/children/speaking");
            }}
            containerClassName="flex-1"
          />
          <Button
            label="배지 보기"
            onPress={() => {
              router.replace("/children/badge");
            }}
            variant="secondary"
            containerClassName="flex-1"
          />
        </BottomNavBar>
      }
    />
  );
}
