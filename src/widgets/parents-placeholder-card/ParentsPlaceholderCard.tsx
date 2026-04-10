import type { ReactNode } from "react";
import { Text, View } from "react-native";
import { Button } from "@/shared/ui";

type ParentsPlaceholderCardProps = {
  description: string;
  icon: ReactNode;
  primaryActionLabel?: string;
  onPrimaryActionPress?: () => void;
  secondaryActionLabel?: string;
  onSecondaryActionPress?: () => void;
  title: string;
};

export function ParentsPlaceholderCard({
  description,
  icon,
  primaryActionLabel,
  onPrimaryActionPress,
  secondaryActionLabel,
  onSecondaryActionPress,
  title,
}: ParentsPlaceholderCardProps) {
  return (
    <View className="rounded-[30px] border border-black_4 bg-black_1 px-6 py-8">
      <View className="h-12 w-12 items-center justify-center rounded-[16px] bg-[#F3F0E8]">
        {icon}
      </View>

      <Text className="mt-5 typo-kid_23_b text-black_10">{title}</Text>
      <Text className="mt-3 typo-tx_16_md text-black_8">{description}</Text>

      {primaryActionLabel ? (
        <Button
          fullWidth
          label={primaryActionLabel}
          onPress={onPrimaryActionPress}
          containerClassName="mt-8 h-[54px] rounded-[20px]"
          textClassName="typo-kid_16_b"
        />
      ) : null}

      {secondaryActionLabel ? (
        <Button
          fullWidth
          label={secondaryActionLabel}
          onPress={onSecondaryActionPress}
          variant="secondary"
          containerClassName="mt-3 h-[54px] rounded-[20px]"
          textClassName="typo-kid_16_b"
        />
      ) : null}
    </View>
  );
}
