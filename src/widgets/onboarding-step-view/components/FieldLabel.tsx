import { Text, View } from "react-native";

type FieldLabelProps = {
  label: string;
};

export function FieldLabel({ label }: FieldLabelProps) {
  return (
    <View className="flex-row items-center">
      <Text className="typo-kid_20_b text-black_10">{label}</Text>
      <Text className="ml-1 typo-kid_20_b text-error">*</Text>
    </View>
  );
}
