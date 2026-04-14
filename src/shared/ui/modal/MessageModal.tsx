import GreenSvg from "@/shared/assets/icons/Green.svg";
import { Text, View } from "react-native";
import { Button } from "../button/Button";
import type { MessageModalProps } from "./modal.types";
import { BaseModal } from "./BaseModal";

function joinClasses(...classNames: (string | undefined | false | null)[]) {
  return classNames.filter(Boolean).join(" ");
}

export function MessageModal({
  icon,
  title,
  description,
  primaryActionLabel,
  onPrimaryActionPress,
  primaryActionVariant = "primary",
  primaryActionDisabled = false,
  secondaryActionLabel,
  onSecondaryActionPress,
  secondaryActionVariant = "secondary",
  secondaryActionDisabled = false,
  titleClassName,
  descriptionClassName,
  showCloseButton = false,
  closeOnBackdropPress = true,
  ...baseModalProps
}: MessageModalProps) {
  const hasBothActions = Boolean(primaryActionLabel && secondaryActionLabel);
  const hasActions = Boolean(primaryActionLabel || secondaryActionLabel);
  const resolvedIcon = icon ?? <GreenSvg height={42} width={40} />;

  return (
    <BaseModal
      closeOnBackdropPress={closeOnBackdropPress}
      showCloseButton={showCloseButton}
      {...baseModalProps}
    >
      <View className="items-center">
        <View className="mb-5">{resolvedIcon}</View>

        <Text
          className={joinClasses(
            "text-center typo-kid_23_b text-black_10",
            titleClassName,
          )}
        >
          {title}
        </Text>

        {description ? (
          <Text
            className={joinClasses(
              "mt-3 text-center typo-caption_14_rg text-black_8",
              descriptionClassName,
            )}
          >
            {description}
          </Text>
        ) : null}
      </View>

      {hasActions ? (
        <View
          className={joinClasses(
            "mt-6",
            hasBothActions ? "flex-row gap-3" : "gap-0",
          )}
        >
          {secondaryActionLabel ? (
            <Button
              containerClassName={hasBothActions ? "flex-1" : "w-full"}
              disabled={secondaryActionDisabled}
              fullWidth
              label={secondaryActionLabel}
              onPress={onSecondaryActionPress}
              variant={secondaryActionVariant}
            />
          ) : null}

          {primaryActionLabel ? (
            <Button
              containerClassName={hasBothActions ? "flex-1" : "w-full"}
              disabled={primaryActionDisabled}
              fullWidth
              label={primaryActionLabel}
              onPress={onPrimaryActionPress}
              variant={primaryActionVariant}
            />
          ) : null}
        </View>
      ) : null}
    </BaseModal>
  );
}
