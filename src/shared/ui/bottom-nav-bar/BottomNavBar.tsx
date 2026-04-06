import type { ReactNode } from "react";
import { StyleSheet, View, type ViewProps } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type BottomNavBarProps = Omit<ViewProps, "children"> & {
  children: ReactNode;
  containerClassName?: string;
  contentClassName?: string;
};

function joinClasses(...classNames: (string | undefined | false)[]) {
  return classNames.filter(Boolean).join(" ");
}

const BOTTOM_NAV_BAR_BOTTOM_PADDING = 30;

const styles = StyleSheet.create({
  shadow: {
    elevation: 18,
    shadowColor: "#121212",
    shadowOffset: { width: 0, height: -10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
  },
});

export function BottomNavBar({
  children,
  containerClassName,
  contentClassName,
  style,
  ...props
}: BottomNavBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      {...props}
      className={joinClasses(
        "mt-auto bg-black_1 px-[30px] pt-[30px]",
        containerClassName,
      )}
      style={[
        styles.shadow,
        {
          paddingBottom: insets.bottom + BOTTOM_NAV_BAR_BOTTOM_PADDING,
        },
        style,
      ]}
    >
      <View
        className={joinClasses(
          "flex-row items-center justify-center gap-5",
          contentClassName,
        )}
      >
        {children}
      </View>
    </View>
  );
}
