import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import type { BaseModalProps } from "./modal.types";

function joinClasses(...classNames: (string | undefined | false | null)[]) {
  return classNames.filter(Boolean).join(" ");
}

export function BaseModal({
  visible,
  onRequestClose,
  closeOnBackdropPress = false,
  showCloseButton = false,
  closeButtonAccessibilityLabel = "닫기",
  contentContainerClassName,
  overlayClassName,
  maxWidth = 313,
  children,
}: BaseModalProps) {
  return (
    <Modal
      animationType="fade"
      onRequestClose={onRequestClose}
      statusBarTranslucent
      transparent
      visible={visible}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className={joinClasses("flex-1 justify-center px-7", overlayClassName)}
        style={styles.overlay}
      >
        <Pressable
          onPress={closeOnBackdropPress ? onRequestClose : undefined}
          style={StyleSheet.absoluteFillObject}
        />

        <View
          className={joinClasses(
            "w-full self-center rounded-[30px] bg-black_1 px-6 py-6",
            contentContainerClassName,
          )}
          style={{ maxWidth }}
        >
          {showCloseButton ? (
            <Pressable
              accessibilityLabel={closeButtonAccessibilityLabel}
              accessibilityRole="button"
              className="absolute right-4 top-4 z-10 h-10 w-10 items-center justify-center rounded-full"
              hitSlop={8}
              onPress={onRequestClose}
            >
              <Text className="typo-title_20_bd text-black_10">X</Text>
            </Pressable>
          ) : null}

          {children}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    backgroundColor: "rgba(18, 18, 18, 0.45)",
  },
});
