import { StyleSheet } from "react-native";
import { fs } from "../utils/responsive";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  // 커스텀 헤더
  monthRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 25,
    paddingBottom: 12,
  },
  monthTitle: {
    fontSize: fs(22),
    fontWeight: "bold",
    color: "#222",
  },
  arrowButton: {
    padding: 8,
  },
  arrowText: {
    fontSize: fs(22),
    color: "#4A90E2",
    lineHeight: fs(30),
  },
  dayNamesRow: {
    flexDirection: "row",
    paddingBottom: 8,
  },
  dayNameText: {
    flex: 1,
    textAlign: "center",
    fontSize: fs(12),
    fontWeight: "bold",
    color: "#555",
  },
  // 날짜 셀
  dayCell: {
    width: "100%",
    alignItems: "center",
    borderTopWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#e0e0e0",
  },
  dayNumberContainer: {
    width: 20,
    height: 20,
    marginTop: 4,
    alignItems: "center",
    justifyContent: "center",
  },
  todayCircle: {
    backgroundColor: "#4A90E2",
    borderRadius: 999,
  },
  dayText: {
    fontSize: fs(10),
    color: "#222",
  },
  todayText: {
    color: "#fff",
    fontWeight: "bold",
  },
  disabledText: {
    color: "#d9e1e8",
  },
  scheduleText: {
    fontSize: fs(9),
    color: "#fff",
    backgroundColor: "#4A90E2",
    borderRadius: 3,
    overflow: "hidden",
    paddingHorizontal: 3,
    paddingVertical: 1,
    marginTop: 2,
    alignSelf: "stretch",
    marginHorizontal: 2,
  },
  holidayText: {
    color: "#E53935",
  },
  saturdayText: {
    color: "#1E88E5",
  },
});
