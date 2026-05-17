import { DEMO_ONBOARDING_DATA } from "@/shared/configs";
import ProfileImg from "@/shared/assets/images/ProfileImg.png";
import type { ImageSourcePropType } from "react-native";
import { Image, Text, View } from "react-native";

type ChildrenProfileHeroProps = {
  imageSource?: ImageSourcePropType;
  name?: string;
};

export default function ChildrenProfileHero({
  imageSource = ProfileImg,
  name = DEMO_ONBOARDING_DATA.child.name,
}: ChildrenProfileHeroProps) {
  return (
    <View className="items-center">
      <View className="h-[130px] w-[130px] overflow-hidden rounded-full bg-black_1">
        <Image source={imageSource} style={{ height: "100%", width: "100%" }} />
      </View>
      <Text className="mt-6 typo-kid_23_b text-black_10">{name}</Text>
    </View>
  );
}
