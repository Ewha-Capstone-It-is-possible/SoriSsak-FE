import { useRegisterParent } from "@/features/auth";
import { ApiRequestError } from "@/shared/apis";
import { LogoIcon } from "@/shared/assets/icons";
import { TEST_BABY_ID } from "@/shared/configs";
import { BottomNavBar, Button, Header, InputBox } from "@/shared/ui";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View,
  type TextInputProps,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type SignUpFieldLabelProps = {
  label: string;
  isRequired?: boolean;
};

type SignUpInputFieldProps = {
  label: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  value: string;
  isRequired?: boolean;
  autoCapitalize?: TextInputProps["autoCapitalize"];
  autoCorrect?: boolean;
  keyboardType?: TextInputProps["keyboardType"];
  secureTextEntry?: boolean;
  textContentType?: TextInputProps["textContentType"];
};

const SIGN_UP_PLACEHOLDER_TEXT_COLOR = "#D0D0D0";

const SignUpFieldLabel = ({
  label,
  isRequired = true,
}: SignUpFieldLabelProps) => {
  return (
    <View className="flex-row items-center">
      <Text className="typo-kid_20_b text-black_10">{label}</Text>
      {isRequired ? (
        <Text className="ml-1 typo-kid_20_b text-error">*</Text>
      ) : null}
    </View>
  );
};

const SignUpInputField = ({
  label,
  onChangeText,
  placeholder,
  value,
  isRequired = true,
  autoCapitalize = "none",
  autoCorrect = false,
  keyboardType,
  secureTextEntry = false,
  textContentType,
}: SignUpInputFieldProps) => {
  return (
    <View className="gap-[10px]">
      <SignUpFieldLabel isRequired={isRequired} label={label} />
      <InputBox
        autoCapitalize={autoCapitalize}
        autoCorrect={autoCorrect}
        keyboardType={keyboardType}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={SIGN_UP_PLACEHOLDER_TEXT_COLOR}
        secureTextEntry={secureTextEntry}
        textContentType={textContentType}
        value={value}
      />
    </View>
  );
};

export const SignUpView = () => {
  const { isRegisterParentPending, registerParent } = useRegisterParent();
  const [parentName, setParentName] = useState("");
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const handlePressBack = () => {
    if (router.canGoBack()) {
      router.back();
      return;
    }

    router.replace("/login");
  };

  const handleCheckDuplicateId = () => {
    Alert.alert(
      "안내",
      "현재 회원가입 API는 이메일 기반이라 아이디 중복 확인을 사용하지 않습니다.",
    );
  };

  const handlePressNext = async () => {
    const trimmedParentName = parentName.trim();
    const trimmedPassword = password.trim();
    const trimmedPasswordConfirm = passwordConfirm.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (
      !trimmedParentName ||
      !trimmedPassword ||
      !trimmedPasswordConfirm ||
      !normalizedEmail
    ) {
      Alert.alert("필수 항목을 모두 입력해주세요.");
      return;
    }

    if (trimmedPassword !== trimmedPasswordConfirm) {
      Alert.alert("비밀번호가 일치하지 않습니다.");
      return;
    }

    try {
      await registerParent({
        baby_id: TEST_BABY_ID,
        parent_name: trimmedParentName,
        email: normalizedEmail,
        password: trimmedPassword,
      });

      router.push({
        pathname: "/onboarding/[step]",
        params: { step: "1" },
      });
    } catch (error) {
      if (error instanceof ApiRequestError) {
        Alert.alert("회원가입에 실패했어요.", error.message);
        return;
      }

      Alert.alert("회원가입에 실패했어요.", "잠시 후 다시 시도해주세요.");
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-yellow_1" edges={["top"]}>
      <StatusBar style="dark" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1"
      >
        <View className="flex-1 bg-yellow_1">
          <Header
            containerClassName="px-4 py-3"
            label="회원가입"
            onPressLeftArrow={handlePressBack}
            showLeftArrow
          />

          <View className="items-center px-6 pt-2">
            <LogoIcon height={54} width={82} />
          </View>

          <ScrollView
            className="flex-1"
            contentContainerStyle={{ paddingBottom: 32 }}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View className="px-6 pb-8">
              <View className="gap-6">
                <SignUpInputField
                  autoCapitalize="words"
                  label="부모이름"
                  onChangeText={setParentName}
                  placeholder="부모 이름을 입력해주세요."
                  textContentType="name"
                  value={parentName}
                />

                <View className="gap-[10px]">
                  <SignUpFieldLabel isRequired={false} label="아이디" />
                  <View className="flex-row items-center gap-3">
                    <View className="flex-1">
                      <InputBox
                        autoCapitalize="none"
                        autoCorrect={false}
                        onChangeText={setUserId}
                        placeholder="아이디를 입력해주세요."
                        placeholderTextColor={SIGN_UP_PLACEHOLDER_TEXT_COLOR}
                        textContentType="username"
                        value={userId}
                      />
                    </View>
                    <Button
                      disabled={isRegisterParentPending}
                      label="중복 확인"
                      onPress={handleCheckDuplicateId}
                      variant="outline"
                    />
                  </View>
                </View>

                <SignUpInputField
                  label="비밀번호"
                  onChangeText={setPassword}
                  placeholder="비밀번호를 입력해주세요."
                  secureTextEntry
                  textContentType="newPassword"
                  value={password}
                />

                <SignUpInputField
                  label="비밀번호 확인"
                  onChangeText={setPasswordConfirm}
                  placeholder="비밀번호를 다시 입력해주세요."
                  secureTextEntry
                  textContentType="password"
                  value={passwordConfirm}
                />

                <SignUpInputField
                  keyboardType="email-address"
                  label="이메일"
                  onChangeText={setEmail}
                  placeholder="이메일을 입력해주세요."
                  textContentType="emailAddress"
                  value={email}
                />

                <SignUpInputField
                  keyboardType="phone-pad"
                  isRequired={false}
                  label="핸드폰 번호"
                  onChangeText={setPhoneNumber}
                  placeholder="핸드폰 번호를 입력해주세요."
                  textContentType="telephoneNumber"
                  value={phoneNumber}
                />
              </View>
            </View>
          </ScrollView>

          <BottomNavBar>
            <Button
              disabled={isRegisterParentPending}
              fullWidth
              label={isRegisterParentPending ? "회원가입 중..." : "다음"}
              onPress={() => {
                void handlePressNext();
              }}
            />
          </BottomNavBar>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
