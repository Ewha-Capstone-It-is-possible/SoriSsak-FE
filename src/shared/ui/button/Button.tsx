import { Pressable, Text, type PressableProps } from "react-native";
import type { ButtonVariant } from "./button.types";

type ButtonProps = Omit<PressableProps, "children"> & {
  label: string;
  variant?: ButtonVariant;
  fullWidth?: boolean;
  isSelected?: boolean;
  containerClassName?: string;
  textClassName?: string;
};

function joinClasses(...classNames: (string | undefined | false)[]) {
  return classNames.filter(Boolean).join(" ");
}

function resolveContainerClassName(
  variant: ButtonVariant,
  isSelected: boolean,
) {
  if (variant === "outline") {
    return isSelected
      ? "border border-yellow_3 bg-black_1"
      : "border border-black_4 bg-black_1";
  }

  if (variant === "secondary") {
    return "border border-black_5 bg-black_3";
  }

  return "border border-yellow_3 bg-yellow_3";
}

function resolveTextClassName(variant: ButtonVariant, isSelected: boolean) {
  if (variant === "outline") {
    return isSelected ? "text-black_10" : "text-black_7";
  }

  return "text-black_10";
}

export function Button({
  label,
  variant = "primary",
  fullWidth = false,
  isSelected = false,
  containerClassName,
  textClassName,
  disabled,
  accessibilityRole,
  style,
  ...props
}: ButtonProps) {
  return (
    <Pressable
      {...props}
      accessibilityRole={accessibilityRole ?? "button"}
      className={joinClasses(
        "h-[47px] min-w-[105px] flex-row items-center justify-center rounded-[15px] px-5",
        resolveContainerClassName(variant, isSelected),
        fullWidth && "w-full min-w-0",
        containerClassName,
      )}
      disabled={disabled}
      style={(state) => {
        const opacityStyle = {
          opacity: disabled ? 0.45 : state.pressed ? 0.8 : 1,
        };

        if (typeof style === "function") {
          return [opacityStyle, style(state)];
        }

        return [opacityStyle, style];
      }}
    >
      <Text
        className={joinClasses(
          "typo-kid_14_b",
          resolveTextClassName(variant, isSelected),
          textClassName,
        )}
      >
        {label}
      </Text>
    </Pressable>
  );
}
