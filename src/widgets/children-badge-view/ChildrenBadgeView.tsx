import { router } from "expo-router";
import { BottomNavBar, Button, ScreenPlaceholder } from "@/shared/ui";

export function ChildrenBadgeView() {
  return (
    <ScreenPlaceholder
      eyebrow="Children"
      title="말하기 배지 화면"
      description="같은 하단 네비게이션 바를 그대로 재사용하면서 버튼 라벨과 이동 대상만 바꾼 예시입니다. 배지 목록을 붙여도 하단 구조는 유지할 수 있습니다."
      bottomBar={
        <BottomNavBar>
          <Button
            label="말하기"
            onPress={() => {
              router.replace("/children/speaking");
            }}
            variant="secondary"
            containerClassName="flex-1"
          />
          <Button
            label="배지 보기"
            onPress={() => {
              router.replace("/children/badge");
            }}
            containerClassName="flex-1"
          />
        </BottomNavBar>
      }
    />
  );
}
