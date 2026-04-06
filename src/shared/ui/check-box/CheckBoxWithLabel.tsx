import { Pressable, Text } from "react-native";
import {
  CheckBoxIndicator,
  createCheckBoxPressHandler,
  joinClasses,
  type CheckBoxWithLabelProps,
} from "./CheckBox";

export function CheckBoxWithLabel({
  label,
  checked = false,
  onCheckedChange,
  className,
  boxClassName,
  iconProps,
  labelClassName,
  labelProps,
  disabled = false,
  hitSlop = 8,
  accessibilityLabel,
  onPress,
  ...props
}: CheckBoxWithLabelProps) {
  const isDisabled = disabled ?? false;

  return (
    <Pressable
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityRole="checkbox"
      accessibilityState={{ checked, disabled: isDisabled }}
      className={joinClasses("flex-row items-center self-start", className)}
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
      <Text
        className={joinClasses(
          "ml-[11px] typo-tx_16_bd text-black_10",
          isDisabled && "text-black_6",
          labelClassName,
        )}
        {...labelProps}
      >
        {label}
      </Text>
    </Pressable>
  );
}
