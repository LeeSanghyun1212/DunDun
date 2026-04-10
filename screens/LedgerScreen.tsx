import React from "react";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { styles } from "../styles/LedgerScreenStyle";

export default function LedgerScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.text}>가계부 내역</Text>
    </SafeAreaView>
  );
}
