import React from "react";
import { View, Text } from "react-native";
import { styles } from "../styles/LedgerScreenStyle";

export default function LedgerScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>가계부 내역</Text>
    </View>
  );
}
