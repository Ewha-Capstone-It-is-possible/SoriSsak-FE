import { router } from "expo-router";
import { ScreenPlaceholder } from "@/shared/ui";

export function SignUpView() {
  return (
    <ScreenPlaceholder
      eyebrow="회원가입"
      title="회원가입 화면은 다음 단계에서 붙일 예정이에요."
      description="지금은 auth 라우트와 이동 동선만 먼저 잡아두었습니다. 이후 이 자리에 회원가입 폼을 확장하면 됩니다."
      actionLabel="로그인으로 돌아가기"
      onActionPress={() => {
        router.replace("/login");
      }}
    />
  );
}
