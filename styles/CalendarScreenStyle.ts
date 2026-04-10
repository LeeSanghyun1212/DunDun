import { StyleSheet } from "react-native";
import { fs } from "../utils/responsive";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  dayCell: {
    width: "100%",
    alignItems: "center",
    paddingTop: 6,
    borderTopWidth: 1,
    borderRightWidth: 1,
    borderColor: "#e0e0e0",
  },
  dayText: {
    fontSize: fs(10),
    color: "#222",
  },
  todayText: {
    color: "#4A90E2",
    fontWeight: "bold",
  },
  disabledText: {
    color: "#d9e1e8",
  },
});
