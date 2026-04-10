import { PlusIcon } from "@/shared/assets/icons";
import { router } from "expo-router";
import { ParentsPlaceholderCard } from "../parents-placeholder-card/ParentsPlaceholderCard";
import { ParentsScreenScaffold } from "../parents-screen-scaffold/ParentsScreenScaffold";

export function ParentsAddWordView() {
  return (
    <ParentsScreenScaffold activeTab="home">
      <ParentsPlaceholderCard
        description="부모 홈의 카테고리 카드에서 단어 추가를 눌렀을 때 들어오는 상세 뎁스입니다. 이후 카테고리 선택, 단어 입력, 음성 설정 같은 세부 흐름을 이 아래에 붙이면 됩니다."
        icon={<PlusIcon color="#A3A3A3" height={22} width={22} />}
        onPrimaryActionPress={() => {
          router.replace("/parents/home");
        }}
        primaryActionLabel="홈으로 돌아가기"
        title="단어 추가"
      />
    </ParentsScreenScaffold>
  );
}
