import { useOnboardingStore } from "@/features/onboarding";
import ProfileImg from "@/shared/assets/images/ProfileImg.png";
import type { ImageSourcePropType } from "react-native";
import { Image, Text, View } from "react-native";

type ChildrenProfileHeroProps = {
  imageSize?: number;
  imageSource?: ImageSourcePropType;
  name?: string;
  nameSpacing?: number;
};

export default function ChildrenProfileHero({
  imageSize = 130,
  imageSource,
  name,
  nameSpacing = 24,
}: ChildrenProfileHeroProps) {
  const { childName, profileImageUri } = useOnboardingStore();
  const resolvedName = (name ?? childName) || "민준";
  const resolvedImageSource =
    imageSource ?? (profileImageUri ? { uri: profileImageUri } : ProfileImg);

  return (
    <View className="items-center">
      <View
        className="overflow-hidden rounded-full bg-black_1"
        style={{ height: imageSize, width: imageSize }}
      >
        <Image
          source={resolvedImageSource}
          style={{ height: "100%", width: "100%" }}
        />
      </View>
      <Text
        className="typo-kid_23_b text-black_10"
        style={{ marginTop: nameSpacing }}
      >
        {resolvedName}
      </Text>
    </View>
  );
}
