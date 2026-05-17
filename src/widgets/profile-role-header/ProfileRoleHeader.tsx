import { useChildProfileQuery } from "@/features/child-profile";
import { useOnboardingStore } from "@/features/onboarding";
import ProfileImg from "@/shared/assets/images/ProfileImg.png";
import type { ImageSourcePropType } from "react-native";
import { Image, Pressable, Text, View } from "react-native";

type RoleType = "children" | "parents";

type ProfileRoleHeaderProps = {
  activeRole: RoleType;
  imageSource?: ImageSourcePropType;
  name?: string;
  onChildrenPress?: () => void;
  onParentsPress?: () => void;
};

type RoleToggleButtonProps = {
  isActive: boolean;
  label: string;
  onPress?: () => void;
  activeClassName: string;
};

function joinClasses(...classNames: (string | false | null | undefined)[]) {
  return classNames.filter(Boolean).join(" ");
}

function RoleToggleButton({
  isActive,
  label,
  onPress,
  activeClassName,
}: RoleToggleButtonProps) {
  return (
    <Pressable
      accessibilityLabel={label}
      accessibilityRole="button"
      accessibilityState={{ selected: isActive }}
      className={joinClasses(
        "min-w-[52px] items-center rounded-[14px] px-4 py-[10px]",
        isActive && activeClassName,
      )}
      onPress={onPress}
      style={({ pressed }) => ({
        opacity: pressed ? 0.8 : 1,
      })}
    >
      <Text
        className={joinClasses(
          "typo-kid_14_b",
          isActive ? "text-black_10" : "text-black_6",
        )}
      >
        {label}
      </Text>
    </Pressable>
  );
}

export function ProfileRoleHeader({
  activeRole,
  imageSource,
  name,
  onChildrenPress,
  onParentsPress,
}: ProfileRoleHeaderProps) {
  const { data } = useChildProfileQuery();
  const { childName, profileImageUri } = useOnboardingStore();
  const activeClassName =
    activeRole === "children" ? "bg-yellow_3" : "bg-[#F3F0E8]";
  const resolvedName = ((name ?? childName) || data?.name) ?? "민준";
  const resolvedImageSource =
    imageSource ?? (profileImageUri ? { uri: profileImageUri } : ProfileImg);

  return (
    <View className="flex-row items-center justify-between">
      <View className="flex-row items-center">
        <View className="h-[42px] w-[42px] overflow-hidden rounded-full border border-black_4 bg-black_1">
          <Image
            source={resolvedImageSource}
            style={{ height: "100%", width: "100%" }}
          />
        </View>
        <Text className="ml-3 typo-kid_20_b text-black_10">{resolvedName}</Text>
      </View>

      <View className="flex-row items-center rounded-[18px] border border-black_5 bg-black_1 p-[3px]">
        <RoleToggleButton
          activeClassName={activeClassName}
          isActive={activeRole === "children"}
          label="아이"
          onPress={onChildrenPress}
        />
        <RoleToggleButton
          activeClassName={activeClassName}
          isActive={activeRole === "parents"}
          label="부모"
          onPress={onParentsPress}
        />
      </View>
    </View>
  );
}
