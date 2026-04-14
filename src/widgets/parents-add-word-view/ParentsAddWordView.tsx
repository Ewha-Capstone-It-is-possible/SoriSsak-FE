import {
  FamilyIcon,
  GroceryIcon,
  HappinessIcon,
  PlusIcon,
  SportsIcon,
} from "@/shared/assets/icons";
import { Button, InputModal, MessageModal, SelectionModal } from "@/shared/ui";
import { router } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";
import { ParentsScreenScaffold } from "../parents-screen-scaffold/ParentsScreenScaffold";

type DemoModalKey = "message" | "input" | "selection" | null;

type CategoryOption = {
  id: string;
  label: string;
};

const INITIAL_CATEGORY_OPTIONS: CategoryOption[] = [
  { id: "family", label: "가족" },
  { id: "food", label: "음식" },
  { id: "emotion", label: "감정" },
  { id: "activity", label: "활동" },
];

function renderCategoryIcon(categoryId: string) {
  switch (categoryId) {
    case "family":
      return <FamilyIcon height={28} width={28} />;
    case "food":
      return <GroceryIcon height={28} width={28} />;
    case "emotion":
      return <HappinessIcon height={28} width={28} />;
    case "activity":
      return <SportsIcon height={28} width={28} />;
    default:
      return <PlusIcon color="#8C8C8C" height={20} width={20} />;
  }
}

export function ParentsAddWordView() {
  const [activeModal, setActiveModal] = useState<DemoModalKey>(null);
  const [password, setPassword] = useState("");
  const [customCategory, setCustomCategory] = useState("");
  const [categoryOptions, setCategoryOptions] = useState(
    INITIAL_CATEGORY_OPTIONS,
  );
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([
    "family",
    "food",
  ]);

  const selectedCategoryLabels = categoryOptions
    .filter((option) => selectedCategoryIds.includes(option.id))
    .map((option) => option.label)
    .join(", ");

  const handleCloseModal = () => {
    setActiveModal(null);
  };

  const handleToggleCategory = (categoryId: string) => {
    setSelectedCategoryIds((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId],
    );
  };

  const handleConfirmCategory = () => {
    const trimmedCategory = customCategory.trim();

    if (trimmedCategory) {
      const normalizedLabel = trimmedCategory.toLowerCase();
      const existingOption = categoryOptions.find(
        (option) => option.label.toLowerCase() === normalizedLabel,
      );

      if (existingOption) {
        setSelectedCategoryIds((prev) =>
          prev.includes(existingOption.id)
            ? prev
            : [...prev, existingOption.id],
        );
      } else {
        const nextCategoryId = `custom-${normalizedLabel.replace(/\s+/g, "-")}`;

        setCategoryOptions((prev) => [
          ...prev,
          {
            id: nextCategoryId,
            label: trimmedCategory,
          },
        ]);
        setSelectedCategoryIds((prev) => [...prev, nextCategoryId]);
      }

      setCustomCategory("");
    }

    handleCloseModal();
  };

  return (
    <ParentsScreenScaffold activeTab="home">
      <View className="rounded-[30px] border border-black_4 bg-black_1 px-6 py-8">
        <View className="h-12 w-12 items-center justify-center rounded-[16px] bg-[#F3F0E8]">
          <PlusIcon color="#A3A3A3" height={22} width={22} />
        </View>

        <Text className="mt-5 typo-kid_23_b text-black_10">모달 컴포넌트</Text>
        <Text className="mt-3 typo-tx_16_md text-black_8">
          공통 베이스 위에 메시지형, 입력형, 선택형을 조합해서 쓰도록
          구성했습니다. 이 화면에서 3가지 타입을 바로 확인할 수 있습니다.
        </Text>

        <View className="mt-8 gap-3">
          <Button
            fullWidth
            label="기본 모달 보기"
            onPress={() => {
              setActiveModal("message");
            }}
            containerClassName="h-[54px] rounded-[20px]"
            textClassName="typo-kid_16_b"
          />
          <Button
            fullWidth
            label="입력 모달 보기"
            onPress={() => {
              setActiveModal("input");
            }}
            variant="secondary"
            containerClassName="h-[54px] rounded-[20px]"
            textClassName="typo-kid_16_b"
          />
          <Button
            fullWidth
            label="카테고리 모달 보기"
            onPress={() => {
              setActiveModal("selection");
            }}
            variant="login"
            containerClassName="h-[54px] rounded-[20px]"
            textClassName="typo-kid_16_b"
          />
        </View>
      </View>

      <View className="mt-4 rounded-[30px] border border-black_4 bg-black_1 px-6 py-6">
        <Text className="typo-kid_18_b text-black_10">현재 데모 상태</Text>
        <Text className="mt-3 typo-tx_16_md text-black_8">
          선택 카테고리: {selectedCategoryLabels || "없음"}
        </Text>
        <Text className="mt-2 typo-tx_16_md text-black_8">
          입력값: {password || "없음"}
        </Text>

        <Button
          fullWidth
          label="홈으로 돌아가기"
          onPress={() => {
            router.replace("/parents/home");
          }}
          containerClassName="mt-6 h-[54px] rounded-[20px]"
          textClassName="typo-kid_16_b"
        />
      </View>

      <MessageModal
        onPrimaryActionPress={handleCloseModal}
        onRequestClose={handleCloseModal}
        primaryActionLabel="확인"
        title="로그인 되었습니다."
        visible={activeModal === "message"}
      />

      <InputModal
        inputProps={{
          autoCapitalize: "none",
          autoCorrect: false,
          placeholder: "비밀번호를 입력해주세요.",
          secureTextEntry: true,
        }}
        onChangeText={setPassword}
        onPrimaryActionPress={handleCloseModal}
        onRequestClose={handleCloseModal}
        primaryActionDisabled={!password.trim()}
        primaryActionLabel="확인"
        title="비밀번호를 입력해주세요."
        value={password}
        visible={activeModal === "input"}
      />

      <SelectionModal
        inputProps={{
          placeholder: "새 카테고리 입력",
        }}
        inputValue={customCategory}
        onInputChangeText={setCustomCategory}
        onOptionPress={(option) => {
          handleToggleCategory(option.id);
        }}
        onPrimaryActionPress={handleConfirmCategory}
        onRequestClose={handleCloseModal}
        options={categoryOptions.map((option) => ({
          id: option.id,
          label: option.label,
          leading: renderCategoryIcon(option.id),
          selected: selectedCategoryIds.includes(option.id),
        }))}
        primaryActionLabel="확인"
        title={"어느 카테고리에\n추가하시겠습니까?"}
        visible={activeModal === "selection"}
      />
    </ParentsScreenScaffold>
  );
}
