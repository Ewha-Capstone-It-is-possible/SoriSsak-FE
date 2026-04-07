import type { ReactNode } from "react";
import { Text, View } from "react-native";
import {
  AppleIcon,
  BananaIcon,
  CarrotIcon,
  GroceryIcon,
  PencilIcon,
  RobotIcon,
  StarFillIcon,
  StrawberryIcon,
  ToothIcon,
  WritingIcon,
} from "@/shared/assets/icons";
import { Button, IconTextButton, InputBox } from "@/shared/ui";

const FAVORITE_CATEGORY_OPTIONS = [
  {
    icon: <StarFillIcon color="#FFDE02" height={18} width={18} />,
    label: "즐겨찾기",
    value: "favorite",
  },
  {
    icon: <GroceryIcon color="#FFAE2E" height={18} width={18} />,
    label: "음식",
    value: "food",
  },
] as const;

const RECOMMENDED_PHRASE_OPTIONS = [
  {
    icon: <RobotIcon color="#7F7F7F" height={18} width={18} />,
    label: "로봇",
    value: "robot",
  },
  {
    icon: <ToothIcon color="#FDBA45" height={18} width={18} />,
    label: "양치",
    value: "tooth",
  },
  {
    icon: <AppleIcon color="#FF6B6B" height={18} width={18} />,
    label: "사과",
    value: "apple",
  },
  {
    icon: <BananaIcon color="#F7C948" height={18} width={18} />,
    label: "바나나",
    value: "banana",
  },
  {
    icon: <CarrotIcon color="#FF914D" height={18} width={18} />,
    label: "당근",
    value: "carrot",
  },
  {
    icon: <WritingIcon color="#73B6FF" height={18} width={18} />,
    label: "공책",
    value: "notebook",
  },
  {
    icon: <PencilIcon color="#FFCA63" height={18} width={18} />,
    label: "연필",
    value: "pencil",
  },
  {
    icon: <StrawberryIcon color="#FF5E7E" height={18} width={18} />,
    label: "딸기",
    value: "strawberry",
  },
] as const;

export type FavoriteCategoryValue =
  (typeof FAVORITE_CATEGORY_OPTIONS)[number]["value"];
export type RecommendedPhraseValue =
  (typeof RECOMMENDED_PHRASE_OPTIONS)[number]["value"];

type FourthStepContentProps = {
  customFrequentPhrases: string[];
  frequentPhraseInput: string;
  selectedFavoriteCategories: FavoriteCategoryValue[];
  selectedRecommendedPhrases: RecommendedPhraseValue[];
  onAddFrequentPhrase: () => void;
  onChangeFrequentPhraseInput: (value: string) => void;
  onToggleFavoriteCategory: (value: FavoriteCategoryValue) => void;
  onToggleRecommendedPhrase: (value: RecommendedPhraseValue) => void;
};

function SelectionChip({
  label,
  icon,
  isSelected = false,
  onPress,
}: {
  label: string;
  icon?: ReactNode;
  isSelected?: boolean;
  onPress?: () => void;
}) {
  return (
    <IconTextButton
      accessibilityRole="button"
      containerClassName="self-start"
      icon={icon}
      label={label}
      onPress={onPress}
      style={({ pressed }) => ({
        borderColor: isSelected ? "#FFDE02" : "#EAEAEA",
        opacity: pressed ? 0.8 : 1,
      })}
    />
  );
}

export function FourthStepContent({
  customFrequentPhrases,
  frequentPhraseInput,
  selectedFavoriteCategories,
  selectedRecommendedPhrases,
  onAddFrequentPhrase,
  onChangeFrequentPhraseInput,
  onToggleFavoriteCategory,
  onToggleRecommendedPhrase,
}: FourthStepContentProps) {
  return (
    <View className="pb-10">
      <View className="self-start rounded-full bg-[#DDF5D6] px-3 py-[7px]">
        <Text className="typo-caption_12_md text-[#7DA26F]">약 5분 소요</Text>
      </View>

      <Text className="mt-5 typo-kid_23_b text-black_10">인지 발달 평가</Text>
      <Text className="mt-5 typo-kid_20_b text-black_10">
        자주 사용하는 단어와 문장
      </Text>

      <View className="mt-[50px] flex-row items-center gap-3">
        <InputBox
          containerClassName="flex-1"
          onChangeText={onChangeFrequentPhraseInput}
          onSubmitEditing={onAddFrequentPhrase}
          placeholder="단어나 문장을 입력해주세요"
          placeholderTextColor="#D0D0D0"
          returnKeyType="done"
          value={frequentPhraseInput}
        />
        <Button
          label="추가"
          onPress={onAddFrequentPhrase}
          variant="secondary"
          containerClassName="min-w-0 w-[86px]"
        />
      </View>

      {customFrequentPhrases.length > 0 ? (
        <View
          className="mt-4 flex-row flex-wrap"
          style={{ columnGap: 10, rowGap: 10 }}
        >
          {customFrequentPhrases.map((phrase) => (
            <SelectionChip key={phrase} label={phrase} />
          ))}
        </View>
      ) : null}

      <View className="mt-10">
        <Text className="typo-kid_20_b text-black_10">
          즐겨찾기 및 카테고리 분류
        </Text>

        <View className="mt-5 flex-row items-center" style={{ columnGap: 15 }}>
          {FAVORITE_CATEGORY_OPTIONS.map(({ icon, label, value }) => (
            <SelectionChip
              icon={icon}
              isSelected={selectedFavoriteCategories.includes(value)}
              key={value}
              label={label}
              onPress={() => onToggleFavoriteCategory(value)}
            />
          ))}
        </View>
      </View>

      <View className="mt-10">
        <Text className="typo-kid_20_b text-black_10">추천 단어 및 문장</Text>

        <View
          className="mt-5 flex-row flex-wrap"
          style={{ columnGap: 10, rowGap: 10 }}
        >
          {RECOMMENDED_PHRASE_OPTIONS.map(({ icon, label, value }) => (
            <SelectionChip
              icon={icon}
              isSelected={selectedRecommendedPhrases.includes(value)}
              key={value}
              label={label}
              onPress={() => onToggleRecommendedPhrase(value)}
            />
          ))}
        </View>
      </View>
    </View>
  );
}
