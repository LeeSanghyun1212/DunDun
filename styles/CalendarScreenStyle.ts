import { StyleSheet } from "react-native";
import { fs, wp, hp } from "../utils/responsive";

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
    borderTopWidth: 0.5,
    borderRightWidth: 0.5,
    borderBottomWidth: 0.5,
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
  // 뱃지 공통 베이스
  scheduleText: {
    fontSize: fs(9),
    color: "#fff",
    overflow: "hidden",
    paddingHorizontal: 3,
    paddingVertical: 1,
    marginTop: 2,
    alignSelf: "stretch",
  },
  // 단일 날짜 일정
  scheduleBadgeSingle: {
    marginHorizontal: 2,
    borderRadius: 3,
  },
  // 연속 일정: 시작일
  scheduleBadgeStart: {
    marginLeft: 2,
    marginRight: 0,
    borderTopLeftRadius: 3,
    borderBottomLeftRadius: 3,
  },
  // 연속 일정: 중간일
  scheduleBadgeMiddle: {
    marginHorizontal: 0,
  },
  // 빈 lane 높이 유지용 투명 spacer
  scheduleSpacer: {
    opacity: 0,
  },
  // 연속 일정: 종료일
  scheduleBadgeEnd: {
    marginLeft: 0,
    marginRight: 2,
    borderTopRightRadius: 3,
    borderBottomRightRadius: 3,
  },
  holidayText: {
    color: "#E53935",
  },
  saturdayText: {
    color: "#1E88E5",
  },
  toast: {
    position: "absolute",
    top: "50%",
    alignSelf: "center",
    backgroundColor: "rgba(50, 50, 50, 0.85)",
    borderRadius: wp(20),
    paddingHorizontal: wp(18),
    paddingVertical: hp(8),
    zIndex: 999,
  },
  toastText: {
    color: "#fff",
    fontSize: fs(13),
  },
  dayCellInRange: {
    backgroundColor: "rgba(74, 144, 226, 0.12)",
  },
  dayCellRangeEdge: {
    backgroundColor: "rgba(74, 144, 226, 0.28)",
  },
});
