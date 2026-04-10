import React, { useRef, useState } from "react";
import { Dimensions, View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CalendarList } from "react-native-calendars";
import { styles } from "../styles/LedgerScreenStyle";
import { isHoliday } from "../utils/holidays";

const DAY_NAMES = ["일", "월", "화", "수", "목", "금", "토"];
const SCREEN_WIDTH = Dimensions.get("window").width;

const getWeeksInMonth = (year: number, month: number) => {
  const firstDay = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();
  return Math.ceil((firstDay + daysInMonth) / 7);
};

const formatMonthYear = (dateStr: string) => {
  const date = new Date(dateStr);
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월`;
};

export default function LedgerScreen() {
  const today = new Date();
  const todayStr = today.toISOString().split("T")[0];
  const [currentDate, setCurrentDate] = useState(todayStr);
  const [containerHeight, setContainerHeight] = useState(0);
  const [headerHeight, setHeaderHeight] = useState(0);
  const calendarRef = useRef<any>(null);

  const calendarHeight =
    containerHeight > 0 && headerHeight > 0
      ? containerHeight - headerHeight
      : 0;

  const goToMonth = (delta: 1 | -1) => {
    const date = new Date(currentDate);
    date.setMonth(date.getMonth() + delta);
    const newDate = date.toISOString().split("T")[0];
    setCurrentDate(newDate);
    calendarRef.current?.scrollToMonth(newDate);
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View
        style={{ flex: 1 }}
        onLayout={(e) => setContainerHeight(e.nativeEvent.layout.height)}
      >
        {/* 커스텀 헤더 */}
        <View onLayout={(e) => setHeaderHeight(e.nativeEvent.layout.height)}>
          <View style={styles.monthRow}>
            <TouchableOpacity
              onPress={() => goToMonth(-1)}
              style={styles.arrowButton}
            >
              <Text style={styles.arrowText}>{"‹"}</Text>
            </TouchableOpacity>
            <Text style={styles.monthTitle}>
              {formatMonthYear(currentDate)}
            </Text>
            <TouchableOpacity
              onPress={() => goToMonth(1)}
              style={styles.arrowButton}
            >
              <Text style={styles.arrowText}>{"›"}</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.dayNamesRow}>
            {DAY_NAMES.map((day) => (
              <Text key={day} style={styles.dayNameText}>
                {day}
              </Text>
            ))}
          </View>
        </View>

        {/* 수평 스와이프 달력 */}
        {calendarHeight > 0 && (
          <CalendarList
            ref={calendarRef}
            current={todayStr}
            horizontal={true}
            pagingEnabled={true}
            calendarWidth={SCREEN_WIDTH}
            calendarHeight={calendarHeight}
            scrollEnabled={true}
            showScrollIndicator={false}
            hideExtraDays={false}
            customHeader={() => <View />}
            calendarStyle={{ paddingLeft: 0, paddingRight: 0 }}
            onMonthChange={(date) => {
              const newDate = `${date.year}-${String(date.month).padStart(2, "0")}-01`;
              setCurrentDate(newDate);
            }}
            theme={{
              todayTextColor: "#4A90E2",
              selectedDayBackgroundColor: "#4A90E2",
              // @ts-ignore
              "stylesheet.calendar.main": {
                week: {
                  marginVertical: 0,
                  flexDirection: "row",
                  justifyContent: "space-around",
                },
              },
            }}
            dayComponent={({ date, state }: any) => {
              const d = new Date(date.dateString);
              let displayYear = d.getFullYear();
              let displayMonth = d.getMonth() + 1;
              if (state === "disabled") {
                // 이전 달 trailing days (day 큰 값) → 다음 달 캘린더에 표시됨
                if (date.day > 15) {
                  displayMonth += 1;
                  if (displayMonth > 12) { displayMonth = 1; displayYear += 1; }
                } else {
                  // 다음 달 leading days (day 작은 값) → 이전 달 캘린더에 표시됨
                  displayMonth -= 1;
                  if (displayMonth < 1) { displayMonth = 12; displayYear -= 1; }
                }
              }
              const rows = getWeeksInMonth(displayYear, displayMonth);
              const cellHeight = calendarHeight / rows;
              const dayOfWeek = d.getDay();
              const holiday = isHoliday(date.dateString);
              const isRed = dayOfWeek === 0 || holiday;
              const isBlue = dayOfWeek === 6;
              return (
                <View style={[styles.dayCell, { height: cellHeight }]}>
                  <View
                    style={[
                      styles.dayNumberContainer,
                      state === "today" && styles.todayCircle,
                    ]}
                  >
                    <Text
                      style={[
                        styles.dayText,
                        state === "today" && styles.todayText,
                        state === "disabled" && styles.disabledText,
                        isRed && state !== "disabled" && styles.holidayText,
                        isBlue && state !== "disabled" && styles.saturdayText,
                      ]}
                    >
                      {date.day}
                    </Text>
                  </View>
                </View>
              );
            }}
          />
        )}
      </View>
    </SafeAreaView>
  );
}
