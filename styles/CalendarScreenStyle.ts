import { StyleSheet } from "react-native";
import { wp } from "../utils/responsive";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  calendar: {
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    paddingBottom: wp(8),
  },
});
