import React from "react";
import { Text, View, Pressable, StatusBar, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as WebBrowser from "expo-web-browser";
import { styles } from "../styles/LoginScreenStyle";

WebBrowser.maybeCompleteAuthSession();

const KAKAO_REST_API_KEY = process.env.EXPO_PUBLIC_KAKAO_REST_API_KEY!;
const REDIRECT_URI = process.env.EXPO_PUBLIC_KAKAO_REDIRECT_URI!;

export default function LoginScreen() {
  const handleKakaoLogin = async () => {
    try {
      const authUrl = `https://kauth.kakao.com/oauth/authorize?client_id=${KAKAO_REST_API_KEY}&redirect_uri=${REDIRECT_URI}&response_type=code`;
      const result = await WebBrowser.openAuthSessionAsync(authUrl, REDIRECT_URI);

      if (result.type === "success") {
        const params = new URL(result.url).searchParams;
        const code = params.get("code");
        console.log("획득한 인가 코드:", code);
        Alert.alert("카카오 로그인 성공!", "인가 코드를 받았습니다.");
      }
    } catch (error) {
      console.error("로그인 에러:", error);
      Alert.alert("에러", "로그인 중 오류가 발생했습니다.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.logoContainer}>
        <Text style={styles.logoText}>DunDun</Text>
        <Text style={styles.subText}>내 일상을 든든하게 지켜주는 가계부</Text>
      </View>

      <View style={styles.buttonList}>
        <SocialButton
          title="카카오 로그인"
          color="#FEE500"
          textColor="#000"
          onPress={handleKakaoLogin}
        />
        <SocialButton
          title="네이버 로그인"
          color="#03C75A"
          textColor="#fff"
          onPress={() => alert("네이버 로그인 시도!")}
        />
        <SocialButton
          title="Google 로그인"
          color="#fff"
          textColor="#000"
          borderColor="#ddd"
          onPress={() => alert("구글 로그인 시도!")}
        />
        <SocialButton
          title="Apple 로그인"
          color="#000"
          textColor="#fff"
          onPress={() => alert("애플 로그인 시도!")}
        />
      </View>

      <Text style={styles.footerText}>
        계속 진행하면 서비스 이용약관에 동의하게 됩니다.
      </Text>
    </SafeAreaView>
  );
}

function SocialButton({ title, color, textColor, borderColor, onPress }: any) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        {
          backgroundColor: color,
          borderColor: borderColor || color,
          opacity: pressed ? 0.8 : 1,
        },
      ]}
      onPress={onPress}
    >
      <Text style={[styles.buttonText, { color: textColor }]}>{title}</Text>
    </Pressable>
  );
}
