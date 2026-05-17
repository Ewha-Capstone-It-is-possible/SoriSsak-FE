import { useOnboardingStore } from "@/features/onboarding";
import ProfileImg from "@/shared/assets/images/ProfileImg.png";
import type { ImageSourcePropType } from "react-native";
import { Image, Text, View } from "react-native";

type ChildrenProfileHeroProps = {
  imageSource?: ImageSourcePropType;
  name?: string;
};

export default function ChildrenProfileHero({
  imageSource,
  name,
}: ChildrenProfileHeroProps) {
  const { childName, profileImageUri } = useOnboardingStore();
  const resolvedName = (name ?? childName) || "민준";
  const resolvedImageSource =
    imageSource ?? (profileImageUri ? { uri: profileImageUri } : ProfileImg);

  return (
    <View className="items-center">
      <View className="h-[130px] w-[130px] overflow-hidden rounded-full bg-black_1">
        <Image
          source={resolvedImageSource}
          style={{ height: "100%", width: "100%" }}
        />
      </View>
      <Text className="mt-6 typo-kid_23_b text-black_10">{resolvedName}</Text>
    </View>
  );
}
