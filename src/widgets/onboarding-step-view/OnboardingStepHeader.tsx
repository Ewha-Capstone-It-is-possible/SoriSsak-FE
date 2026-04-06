import { Pressable, Text, View } from "react-native";
import { ArrowLeftIcon } from "@/shared/assets/icons";

type OnboardingStepHeaderProps = {
  currentStep: number;
  totalSteps: number;
  title: string;
  onPressBack: () => void;
};

function joinClasses(...classNames: (string | undefined | false)[]) {
  return classNames.filter(Boolean).join(" ");
}

export function OnboardingStepHeader({
  currentStep,
  totalSteps,
  title,
  onPressBack,
}: OnboardingStepHeaderProps) {
  return (
    <View className="px-[30px] pb-8 pt-3">
      <View className="min-h-11 flex-row items-center">
        <Pressable
          accessibilityLabel="뒤로가기"
          accessibilityRole="button"
          className="-ml-3 h-11 w-11 items-center justify-center"
          hitSlop={8}
          onPress={onPressBack}
          style={({ pressed }) => ({
            opacity: pressed ? 0.72 : 1,
          })}
        >
          <ArrowLeftIcon color="#121212" height={19} width={10} />
        </Pressable>

        <Text
          accessibilityRole="header"
          className="flex-1 px-3 text-center typo-kid_20_b text-black_10"
          numberOfLines={1}
        >
          {title}
        </Text>

        <View className="w-11" />
      </View>

      <View className="mt-8 flex-row items-center gap-[5px]">
        {Array.from({ length: totalSteps }, (_, index) => {
          const stepNumber = index + 1;
          const isCompleted = stepNumber <= currentStep;

          return (
            <View
              className={joinClasses(
                "h-[3px] flex-1 rounded-full",
                isCompleted ? "bg-yellow_3" : "bg-black_4",
              )}
              key={stepNumber}
            />
          );
        })}
      </View>
    </View>
  );
}
