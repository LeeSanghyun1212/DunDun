import React, { useRef, useState } from "react";
import { Dimensions, View, Text, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CalendarList, LocaleConfig } from "react-native-calendars";
import { styles } from "../styles/CalendarScreenStyle";
import { isHoliday } from "../utils/holidays";
import ScheduleModal from "../components/ScheduleModal";

LocaleConfig.locales["ko"] = {
  monthNames: [
    "1월", "2월", "3월", "4월", "5월", "6월",
    "7월", "8월", "9월", "10월", "11월", "12월",
  ],
  monthNamesShort: [
    "1월", "2월", "3월", "4월", "5월", "6월",
    "7월", "8월", "9월", "10월", "11월", "12월",
  ],
  dayNames: ["일요일", "월요일", "화요일", "수요일", "목요일", "금요일", "토요일"],
  dayNamesShort: ["일", "월", "화", "수", "목", "금", "토"],
};
LocaleConfig.defaultLocale = "ko";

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

export default function CalendarScreen() {
  const today = new Date();
  const todayStr = today.toISOString().split("T")[0];
  const [currentDate, setCurrentDate] = useState(todayStr);
  const [containerHeight, setContainerHeight] = useState(0);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [schedules, setSchedules] = useState<Record<string, { title: string; color: string }[]>>({});
  const schedulesRef = useRef(schedules);
  schedulesRef.current = schedules;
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

  const handleDayPress = (dateStr: string) => {
    setSelectedDate(dateStr);
    setModalVisible(true);
  };

  const handleSave = (dateStr: string, title: string, color: string) => {
    setSchedules((prev) => ({
      ...prev,
      [dateStr]: [...(prev[dateStr] ?? []), { title, color }],
    }));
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
            extraData={schedules}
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
                if (date.day > 15) {
                  displayMonth += 1;
                  if (displayMonth > 12) { displayMonth = 1; displayYear += 1; }
                } else {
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
              const daySchedules = schedulesRef.current[date.dateString] ?? [];
              return (
                <TouchableOpacity
                  style={[styles.dayCell, { height: cellHeight }]}
                  onPress={() => handleDayPress(date.dateString)}
                  activeOpacity={0.6}
                >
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
                  {daySchedules.map((s, i) => (
                    <Text
                      key={i}
                      style={[styles.scheduleText, { backgroundColor: s.color }]}
                      numberOfLines={1}
                    >
                      {s.title}
                    </Text>
                  ))}
                </TouchableOpacity>
              );
            }}
          />
        )}
      </View>

      <ScheduleModal
        visible={modalVisible}
        dateStr={selectedDate}
        onClose={() => setModalVisible(false)}
        onSave={handleSave}
      />
    </SafeAreaView>
  );
}
