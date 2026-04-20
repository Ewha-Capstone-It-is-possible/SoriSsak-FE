import { KakaoIcon, LogoIcon } from "@/shared/assets/icons";
import { Button, InputBox, MessageModal } from "@/shared/ui";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { AuthScreen } from "../auth-shell/AuthScreen";

export function LoginView() {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [isLoginModalVisible, setIsLoginModalVisible] = useState(false);

  const handleStartShortOnboarding = () => {
    router.push({
      pathname: "/onboarding/[step]",
      params: { flow: "short", step: "1" },
    });
  };

  const handleStartDefaultOnboarding = () => {
    router.push({
      pathname: "/onboarding/[step]",
      params: { step: "1" },
    });
  };

  const handleOpenLoginModal = () => {
    setIsLoginModalVisible(true);
  };

  const handleCloseLoginModal = () => {
    setIsLoginModalVisible(false);
  };

  const handleConfirmLogin = () => {
    handleCloseLoginModal();
    handleStartShortOnboarding();
  };

  return (
    <AuthScreen>
      <View className="flex-1">
        <View className="items-center mt-10">
          <LogoIcon height={126} width={190} />
          <Text className="mt-4 typo-kid_18_b text-[#E0B600]">
            아이와 함께할 준비가 되었나요?
          </Text>
        </View>

        <View className="items-center gap-5 mt-12">
          <InputBox
            autoCapitalize="none"
            autoCorrect={false}
            containerClassName="w-full"
            label="아이디"
            labelClassName="typo-kid_20_b"
            onChangeText={setUserId}
            placeholder="아이디를 입력하세요."
            placeholderTextColor="#BFBFBF"
            textContentType="username"
            value={userId}
          />
          <InputBox
            autoCapitalize="none"
            autoCorrect={false}
            containerClassName="w-full"
            label="비밀번호"
            labelClassName="typo-kid_20_b"
            onChangeText={setPassword}
            placeholder="비밀번호를 입력해주세요."
            placeholderTextColor="#BFBFBF"
            secureTextEntry
            textContentType="password"
            value={password}
          />

          <Button
            fullWidth
            label="로그인"
            onPress={handleOpenLoginModal}
            variant="login"
            containerClassName="mt-2"
          />

          <Text className="pt-1 text-center typo-caption_14_md text-black_7">
            계정을 잊으셨나요?
          </Text>
        </View>

        <View className="pt-10 ">
          <View className="h-px bg-[#E7E7D7]" />

          <Button
            fullWidth
            label="카카오로 시작하기"
            onPress={handleStartDefaultOnboarding}
            icon={<KakaoIcon />}
            containerClassName="mt-10"
          />

          <Pressable
            className="items-center py-6"
            onPress={() => {
              router.push("/login/sign-up");
            }}
          >
            <Text className="underline typo-caption_14_md text-black_7">
              회원가입
            </Text>
          </Pressable>
        </View>
      </View>

      <MessageModal
        closeOnBackdropPress={false}
        onPrimaryActionPress={handleConfirmLogin}
        onRequestClose={handleCloseLoginModal}
        primaryActionLabel="확인"
        title="로그인 되었습니다."
        visible={isLoginModalVisible}
      />
    </AuthScreen>
  );
}
