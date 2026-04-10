import { StyleSheet } from "react-native";
import { fs } from "../utils/responsive";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    fontSize: fs(18),
    color: "#888",
  },
});
