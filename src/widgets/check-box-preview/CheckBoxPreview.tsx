import { useState } from "react";
import { Text, View } from "react-native";
import { CheckBox } from "@/shared/ui/check-box/CheckBox";
import { CheckBoxWithLabel } from "@/shared/ui/check-box/CheckBoxWithLabel";

export function CheckBoxPreview() {
  const [isSingleChecked, setIsSingleChecked] = useState(true);
  const [isSingleUnchecked, setIsSingleUnchecked] = useState(false);
  const [isLabelChecked, setIsLabelChecked] = useState(true);

  return (
    <View className="flex-1 bg-black_2 px-6 py-10">
      <Text className="mb-8 typo-title_23_eb text-black_10">체크박스</Text>
      <View className="rounded-[24px] bg-black_1 p-6">
        <Text className="mb-4 typo-tx_16_bd text-black_10">단독</Text>
        <View className="mb-6 flex-row gap-6">
          <View className="items-center">
            <CheckBox
              checked={isSingleChecked}
              onCheckedChange={setIsSingleChecked}
            />
            <Text className="mt-2 typo-caption_12_md text-black_8">
              {isSingleChecked ? "체크" : "미체크"}
            </Text>
          </View>
          <View className="items-center">
            <CheckBox
              checked={isSingleUnchecked}
              onCheckedChange={setIsSingleUnchecked}
            />
            <Text className="mt-2 typo-caption_12_md text-black_8">
              {isSingleUnchecked ? "체크" : "미체크"}
            </Text>
          </View>
        </View>
        <View className="mb-10 flex-row items-center">
          <CheckBox checked disabled />
          <CheckBox className="ml-4" disabled />
        </View>

        <Text className="mb-4 typo-tx_16_bd text-black_10">라벨 포함</Text>
        <View>
          <CheckBoxWithLabel
            checked={isLabelChecked}
            label="앱 내 알림"
            labelClassName="typo-title_26_eb"
            onCheckedChange={setIsLabelChecked}
          />
          <CheckBoxWithLabel
            className="mt-4"
            checked={false}
            label="푸시 수신 동의"
          />
          <CheckBoxWithLabel
            className="mt-4"
            checked
            disabled
            label="비활성 체크"
          />
        </View>
      </View>
    </View>
  );
}
