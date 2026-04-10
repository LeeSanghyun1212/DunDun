import React, { useState } from "react";
import { View, Text, useWindowDimensions } from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Calendar, LocaleConfig } from "react-native-calendars";
import { styles } from "../styles/CalendarScreenStyle";
import { fs } from "../utils/responsive";

LocaleConfig.locales["ko"] = {
  monthNames: ["1월","2월","3월","4월","5월","6월","7월","8월","9월","10월","11월","12월"],
  monthNamesShort: ["1월","2월","3월","4월","5월","6월","7월","8월","9월","10월","11월","12월"],
  dayNames: ["일요일","월요일","화요일","수요일","목요일","금요일","토요일"],
  dayNamesShort: ["일", "월", "화", "수", "목", "금", "토"],
};
LocaleConfig.defaultLocale = "ko";

const HEADER_HEIGHT = 50;
const DAY_NAMES_HEIGHT = 30;
const TAB_BAR_HEIGHT = 10;

const getWeeksInMonth = (year: number, month: number) => {
  const firstDay = new Date(year, month - 1, 1).getDay();
  const daysInMonth = new Date(year, month, 0).getDate();
  return Math.ceil((firstDay + daysInMonth) / 7);
};

export default function CalendarScreen() {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const today = new Date();
  const [rows, setRows] = useState(getWeeksInMonth(today.getFullYear(), today.getMonth() + 1));

  const cellHeight = Math.floor(
    (height - insets.top - insets.bottom - TAB_BAR_HEIGHT - HEADER_HEIGHT - DAY_NAMES_HEIGHT) / rows
  );

  return (
    <SafeAreaView style={styles.container}>
      <Calendar
        style={{ paddingHorizontal: 0 }}
        enableSwipeMonths
        // @ts-ignore
        monthFormat="yyyy년 MMMM"
        onMonthChange={(date) => setRows(getWeeksInMonth(date.year, date.month))}
        theme={{
          todayTextColor: "#4A90E2",
          selectedDayBackgroundColor: "#4A90E2",
          arrowColor: "#4A90E2",
          textMonthFontSize: fs(20),
          textMonthFontWeight: "bold",
          // @ts-ignore
          "stylesheet.calendar.main": {
            week: {
              marginVertical: 0,
              flexDirection: "row",
              justifyContent: "space-around",
            },
          },
        }}
        dayComponent={({ date, state }: any) => (
          <View style={[styles.dayCell, { height: cellHeight }]}>
            <Text
              style={[
                styles.dayText,
                state === "today" && styles.todayText,
                state === "disabled" && styles.disabledText,
              ]}
            >
              {date.day}
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
}
