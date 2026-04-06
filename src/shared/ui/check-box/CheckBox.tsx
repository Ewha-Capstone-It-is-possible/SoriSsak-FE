import CheckIcon from "@/shared/assets/icons/icon-check.svg";
import { Pressable, type PressableProps, View } from "react-native";
import type { TextProps } from "react-native";
import type { SvgProps } from "react-native-svg";

export type CheckBoxProps = Omit<PressableProps, "children"> & {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  boxClassName?: string;
  iconProps?: SvgProps;
};

export type CheckBoxWithLabelProps = CheckBoxProps & {
  label: string;
  labelClassName?: string;
  labelProps?: Omit<TextProps, "children">;
};

export function joinClasses(
  ...classNames: (string | undefined | false | null)[]
) {
  return classNames.filter(Boolean).join(" ");
}

export function createCheckBoxPressHandler({
  checked = false,
  onCheckedChange,
  onPress,
}: Pick<CheckBoxProps, "checked" | "onCheckedChange" | "onPress">): NonNullable<
  PressableProps["onPress"]
> {
  return (event) => {
    onCheckedChange?.(!checked);
    onPress?.(event);
  };
}

type CheckBoxIndicatorProps = Pick<
  CheckBoxProps,
  "checked" | "disabled" | "boxClassName" | "iconProps"
>;

export function CheckBoxIndicator({
  checked = false,
  disabled = false,
  boxClassName,
  iconProps,
}: CheckBoxIndicatorProps) {
  const isDisabled = disabled ?? false;

  return (
    <View
      className={joinClasses(
        "h-5 w-5 items-center justify-center rounded-[6px] border",
        checked
          ? isDisabled
            ? "border-yellow_2 bg-yellow_2"
            : "border-yellow_3 bg-yellow_3"
          : isDisabled
            ? "border-black_4 bg-black_2"
            : "border-black_4 bg-black_1",
        boxClassName,
      )}
      pointerEvents="none"
    >
      {checked ? (
        <CheckIcon height={9} width={12} {...iconProps} />
      ) : null}
    </View>
  );
}

export function CheckBox({
  checked = false,
  onCheckedChange,
  className,
  boxClassName,
  iconProps,
  disabled = false,
  hitSlop = 8,
  onPress,
  ...props
}: CheckBoxProps) {
  const isDisabled = disabled ?? false;

  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked, disabled: isDisabled }}
      className={joinClasses("self-start", className)}
      disabled={isDisabled}
      hitSlop={hitSlop}
      onPress={createCheckBoxPressHandler({
        checked,
        onCheckedChange,
        onPress,
      })}
      {...props}
    >
      <CheckBoxIndicator
        boxClassName={boxClassName}
        checked={checked}
        disabled={isDisabled}
        iconProps={iconProps}
      />
    </Pressable>
  );
}
