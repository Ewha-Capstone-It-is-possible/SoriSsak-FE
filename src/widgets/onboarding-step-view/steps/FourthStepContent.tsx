import type { ReactNode } from "react";
import {
  AppleIcon,
  BananaIcon,
  LoveIcon,
  MomIcon,
  StarFillIcon,
  WritingIcon,
} from "@/shared/assets/icons";
import { Button, IconTextButton, InputBox } from "@/shared/ui";
import { Text, View } from "react-native";

const FREQUENT_PHRASE_OPTIONS = [
  { label: "놀이터", value: "놀이터" },
  {
    icon: <AppleIcon color="#73B6FF" height={18} width={18} />,
    label: "물",
    value: "물",
  },
  { icon: <MomIcon height={18} width={18} />, label: "엄마", value: "엄마" },
  {
    icon: <WritingIcon color="#73B6FF" height={18} width={18} />,
    label: "화장실",
    value: "화장실",
  },
  {
    icon: <AppleIcon color="#FF6B6B" height={18} width={18} />,
    label: "사과",
    value: "사과",
  },
  {
    icon: <BananaIcon color="#F7C948" height={18} width={18} />,
    label: "바나나",
    value: "바나나",
  },
  { label: "쉬고 싶어요", value: "쉬고 싶어요" },
] as const;

const FAVORITE_WORD_OPTIONS = [
  {
    icon: <StarFillIcon color="#FFDE02" height={18} width={18} />,
    label: "안아줘",
    value: "hug-me",
  },
] as const;

const RECOMMENDED_WORD_OPTIONS = [
  {
    icon: <AppleIcon color="#73B6FF" height={18} width={18} />,
    label: "물",
    value: "water",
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
    icon: <LoveIcon color="#FF74A7" height={18} width={18} />,
    label: "안아줘",
    value: "hug-me",
  },
] as const;

export type FrequentPhraseValue =
  (typeof FREQUENT_PHRASE_OPTIONS)[number]["value"];
export type FavoriteWordValue = (typeof FAVORITE_WORD_OPTIONS)[number]["value"];
export type RecommendedWordValue =
  (typeof RECOMMENDED_WORD_OPTIONS)[number]["value"];

type FourthStepContentProps = {
  customFrequentPhrases: string[];
  frequentPhraseInput: string;
  selectedFavoriteWords: FavoriteWordValue[];
  selectedFrequentPhrases: FrequentPhraseValue[];
  selectedRecommendedWords: RecommendedWordValue[];
  onAddFrequentPhrase: () => void;
  onChangeFrequentPhraseInput: (value: string) => void;
  onToggleFavoriteWord: (value: FavoriteWordValue) => void;
  onToggleFrequentPhrase: (value: FrequentPhraseValue) => void;
  onToggleRecommendedWord: (value: RecommendedWordValue) => void;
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
  selectedFavoriteWords,
  selectedFrequentPhrases,
  selectedRecommendedWords,
  onAddFrequentPhrase,
  onChangeFrequentPhraseInput,
  onToggleFavoriteWord,
  onToggleFrequentPhrase,
  onToggleRecommendedWord,
}: FourthStepContentProps) {
  return (
    <View className="pb-10">
      <View className="self-start rounded-full bg-[#DDF5D6] px-3 py-[7px]">
        <Text className="typo-caption_12_md text-[#7DA26F]">약 5분 소요</Text>
      </View>

      <Text className="mt-5 typo-kid_23_b text-black_10">
        자주 사용하는 단어 설정
      </Text>
      <Text className="mt-5 typo-kid_20_b text-black_10">
        자주 사용하는 단어 입력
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
          containerClassName="min-w-0 w-[86px]"
          label="추가"
          onPress={onAddFrequentPhrase}
          variant="secondary"
        />
      </View>

      <View
        className="mt-4 flex-row flex-wrap"
        style={{ columnGap: 10, rowGap: 10 }}
      >
        {FREQUENT_PHRASE_OPTIONS.map(({ icon, label, value }) => (
          <SelectionChip
            icon={icon}
            isSelected={selectedFrequentPhrases.includes(value)}
            key={value}
            label={label}
            onPress={() => onToggleFrequentPhrase(value)}
          />
        ))}
        {customFrequentPhrases.map((phrase) => (
          <SelectionChip isSelected key={phrase} label={phrase} />
        ))}
      </View>

      <View className="mt-10">
        <Text className="typo-kid_20_b text-black_10">즐겨찾기 추가</Text>

        <View
          className="mt-5 flex-row flex-wrap"
          style={{ columnGap: 10, rowGap: 10 }}
        >
          {FAVORITE_WORD_OPTIONS.map(({ icon, label, value }) => (
            <SelectionChip
              icon={icon}
              isSelected={selectedFavoriteWords.includes(value)}
              key={value}
              label={label}
              onPress={() => onToggleFavoriteWord(value)}
            />
          ))}
        </View>
      </View>

      <View className="mt-10">
        <Text className="typo-kid_20_b text-black_10">추천 단어 일부 선택</Text>

        <View
          className="mt-5 flex-row flex-wrap"
          style={{ columnGap: 10, rowGap: 10 }}
        >
          {RECOMMENDED_WORD_OPTIONS.map(({ icon, label, value }) => (
            <SelectionChip
              icon={icon}
              isSelected={selectedRecommendedWords.includes(value)}
              key={value}
              label={label}
              onPress={() => onToggleRecommendedWord(value)}
            />
          ))}
        </View>
      </View>
    </View>
  );
}
