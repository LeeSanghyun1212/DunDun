import React, { useRef, useState, useMemo } from "react";
import { Dimensions, View, Text, TouchableOpacity, Animated } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CalendarList, LocaleConfig } from "react-native-calendars";
import { styles } from "../styles/CalendarScreenStyle";
import { isHoliday } from "../utils/holidays";
import ScheduleModal from "../components/ScheduleModal";
import DayDetailModal from "../components/DayDetailModal";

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

interface ScheduleEntry {
  id: string;           // 백엔드 PK (현재는 로컬 임시 id)
  title: string;
  color: string;
  startDate: string;
  endDate: string;
  startTime?: string;   // HH:MM (선택)
  endTime?: string;     // HH:MM (선택)
}

const getDateRange = (start: string, end: string): string[] => {
  const dates: string[] = [];
  const startDate = new Date(start);
  const endDate = new Date(end);
  const [s, e] = startDate <= endDate ? [startDate, endDate] : [endDate, startDate];
  const current = new Date(s);
  while (current <= e) {
    dates.push(current.toISOString().split("T")[0]);
    current.setDate(current.getDate() + 1);
  }
  return dates;
};

export default function CalendarScreen() {
  const today = new Date();
  const todayStr = today.toISOString().split("T")[0];
  const [currentDate, setCurrentDate] = useState(todayStr);
  const [containerHeight, setContainerHeight] = useState(0);
  const [headerHeight, setHeaderHeight] = useState(0);
  const [modalVisible, setModalVisible] = useState(false);
  const [modalRange, setModalRange] = useState<{ start: string; end: string } | null>(null);
  // 백엔드 응답과 1:1 매핑되는 flat 리스트 (진짜 데이터)
  const [scheduleList, setScheduleList] = useState<ScheduleEntry[]>([]);
  const [rangeStart, setRangeStart] = useState<string | null>(null);
  const [dayDetailVisible, setDayDetailVisible] = useState(false);
  const [dayDetailDate, setDayDetailDate] = useState<string | null>(null);
  const [editingSchedule, setEditingSchedule] = useState<ScheduleEntry | null>(null);

  // 렌더링용 날짜별 맵 (scheduleList에서 파생)
  const schedulesMap = useMemo(() => {
    const map: Record<string, ScheduleEntry[]> = {};
    scheduleList.forEach((entry) => {
      getDateRange(entry.startDate, entry.endDate).forEach((date) => {
        if (!map[date]) map[date] = [];
        map[date].push(entry);
      });
    });
    return map;
  }, [scheduleList]);

  const schedulesMapRef = useRef(schedulesMap);
  schedulesMapRef.current = schedulesMap;

  // 연속 일정 우선(lane 0), 단일 일정은 겹칠 경우 위 lane으로 밀림
  const laneAssignments = useMemo((): Map<string, number> => {
    const assignments = new Map<string, number>();
    const sorted = [...scheduleList].sort((a, b) => {
      const aMulti = a.startDate !== a.endDate ? 0 : 1;
      const bMulti = b.startDate !== b.endDate ? 0 : 1;
      if (aMulti !== bMulti) return aMulti - bMulti; // 연속 일정 먼저
      if (a.startDate !== b.startDate) return a.startDate.localeCompare(b.startDate);
      return b.endDate.localeCompare(a.endDate); // 긴 일정 먼저
    });
    for (const schedule of sorted) {
      const occupiedLanes = new Set<number>();
      for (const [otherId, otherLane] of assignments.entries()) {
        const other = scheduleList.find((s) => s.id === otherId);
        if (!other) continue;
        // 날짜 범위 겹침 확인
        if (schedule.startDate <= other.endDate && other.startDate <= schedule.endDate) {
          occupiedLanes.add(otherLane);
        }
      }
      let lane = 0;
      while (occupiedLanes.has(lane)) lane++;
      assignments.set(schedule.id, lane);
    }
    return assignments;
  }, [scheduleList]);

  const laneAssignmentsRef = useRef(laneAssignments);
  laneAssignmentsRef.current = laneAssignments;

  const calendarRef = useRef<any>(null);
  const toastAnim = useRef(new Animated.Value(0)).current;
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = () => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    Animated.sequence([
      Animated.timing(toastAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
      Animated.delay(1500),
      Animated.timing(toastAnim, { toValue: 0, duration: 300, useNativeDriver: true }),
    ]).start();
  };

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
    if (!rangeStart) {
      // 단일 날짜 → 상세 모달 오픈
      setDayDetailDate(dateStr);
      setDayDetailVisible(true);
    } else {
      // 두 번째 탭: 범위 확정 후 일정 추가 모달 오픈
      const [s, e] = rangeStart <= dateStr ? [rangeStart, dateStr] : [dateStr, rangeStart];
      setModalRange({ start: s, end: e });
      setModalVisible(true);
      setRangeStart(null);
    }
  };

  const handleDayLongPress = (dateStr: string) => {
    setRangeStart(dateStr);
    showToast();
  };

  const handleAddSchedule = () => {
    setDayDetailVisible(false);
    if (dayDetailDate) {
      setModalRange({ start: dayDetailDate, end: dayDetailDate });
      setModalVisible(true);
    }
  };

  const handleSave = (
    startDate: string,
    endDate: string,
    title: string,
    color: string,
    startTime?: string,
    endTime?: string,
  ) => {
    // TODO: 백엔드 연동 시 POST /api/schedules 호출 후 응답받은 id 사용
    const newEntry: ScheduleEntry = {
      id: Date.now().toString(),
      title,
      color,
      startDate,
      endDate,
      startTime,
      endTime,
    };
    setScheduleList((prev) => [...prev, newEntry]);
  };

  const handleDeleteSchedule = (id: string) => {
    // TODO: 백엔드 연동 시 DELETE /api/schedules/{id} 호출
    setScheduleList((prev) => prev.filter((s) => s.id !== id));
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
            <TouchableOpacity onPress={() => goToMonth(-1)} style={styles.arrowButton}>
              <Text style={styles.arrowText}>{"‹"}</Text>
            </TouchableOpacity>
            <Text style={styles.monthTitle}>{formatMonthYear(currentDate)}</Text>
            <TouchableOpacity onPress={() => goToMonth(1)} style={styles.arrowButton}>
              <Text style={styles.arrowText}>{"›"}</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.dayNamesRow}>
            {DAY_NAMES.map((day) => (
              <Text key={day} style={styles.dayNameText}>{day}</Text>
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
            extraData={{ schedulesMap, rangeStart }}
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
              const daySchedules = schedulesMapRef.current[date.dateString] ?? [];
              const isRangeStart = date.dateString === rangeStart;

              // lane 순서대로 정렬, 빈 lane은 null(spacer)
              const maxLane = daySchedules.reduce((max, s) => {
                return Math.max(max, laneAssignmentsRef.current.get(s.id) ?? 0);
              }, -1);
              const lanes: (ScheduleEntry | null)[] = Array.from({ length: maxLane + 1 }, (_, lane) =>
                daySchedules.find((s) => laneAssignmentsRef.current.get(s.id) === lane) ?? null
              );

              return (
                <TouchableOpacity
                  style={[
                    styles.dayCell,
                    { height: cellHeight },
                    isRangeStart && styles.dayCellRangeEdge,
                  ]}
                  onPress={() => handleDayPress(date.dateString)}
                  onLongPress={() => handleDayLongPress(date.dateString)}
                  delayLongPress={350}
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
                  {lanes.map((s, lane) => {
                    if (!s) {
                      // 빈 lane: 투명 spacer (높이 유지용)
                      return (
                        <Text
                          key={lane}
                          style={[styles.scheduleText, styles.scheduleBadgeSingle, styles.scheduleSpacer]}
                        >
                          {" "}
                        </Text>
                      );
                    }
                    const isSingle = s.startDate === s.endDate;
                    const isVisualStart = s.startDate === date.dateString || dayOfWeek === 0;
                    const isVisualEnd = s.endDate === date.dateString || dayOfWeek === 6;
                    const badgeStyle = isSingle
                      ? styles.scheduleBadgeSingle
                      : isVisualStart && isVisualEnd
                      ? styles.scheduleBadgeSingle
                      : isVisualStart
                      ? styles.scheduleBadgeStart
                      : isVisualEnd
                      ? styles.scheduleBadgeEnd
                      : styles.scheduleBadgeMiddle;
                    return (
                      <Text
                        key={lane}
                        style={[styles.scheduleText, badgeStyle, { backgroundColor: s.color }]}
                        numberOfLines={1}
                      >
                        {isVisualStart ? s.title : ""}
                      </Text>
                    );
                  })}
                </TouchableOpacity>
              );
            }}
          />
        )}
      </View>

      {/* 상단 토스트 */}
      <Animated.View
        style={[styles.toast, { opacity: toastAnim }]}
        pointerEvents="none"
      >
        <Text style={styles.toastText}>마지막 날을 선택해주세요</Text>
      </Animated.View>

      <DayDetailModal
        visible={dayDetailVisible}
        dateStr={dayDetailDate}
        schedules={dayDetailDate ? (schedulesMap[dayDetailDate] ?? []) : []}
        onClose={() => {
          setDayDetailVisible(false);
          setDayDetailDate(null);
        }}
        onAddSchedule={handleAddSchedule}
        onDelete={handleDeleteSchedule}
      />

      <ScheduleModal
        visible={modalVisible}
        startDate={modalRange?.start ?? null}
        endDate={modalRange?.end ?? null}
        onClose={() => {
          setModalVisible(false);
          setRangeStart(null);
        }}
        onSave={handleSave}
      />
    </SafeAreaView>
  );
}
