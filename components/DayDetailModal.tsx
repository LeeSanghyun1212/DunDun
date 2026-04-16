import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  ScrollView,
  StyleSheet,
} from "react-native";
import { fs, wp, hp } from "../utils/responsive";

const DAY_NAMES = ["일", "월", "화", "수", "목", "금", "토"];

const formatDateTitle = (dateStr: string) => {
  const date = new Date(dateStr);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const dayName = DAY_NAMES[date.getDay()];
  return `${month}월 ${day}일 (${dayName})`;
};

interface Schedule {
  id: string;
  title: string;
  color: string;
  startDate: string;
  endDate: string;
  startTime?: string;
  endTime?: string;
}

interface Props {
  visible: boolean;
  dateStr: string | null;
  schedules: Schedule[];
  onClose: () => void;
  onAddSchedule: () => void;
  onDelete: (id: string) => void;
}

export default function DayDetailModal({
  visible,
  dateStr,
  schedules,
  onClose,
  onAddSchedule,
  onDelete,
}: Props) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.backdrop} />
      </TouchableWithoutFeedback>

      <View style={styles.sheet}>
        {/* 헤더 */}
        <View style={styles.header}>
          <Text style={styles.dateTitle}>
            {dateStr ? formatDateTitle(dateStr) : ""}
          </Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Text style={styles.closeText}>✕</Text>
          </TouchableOpacity>
        </View>

        {/* 일정 목록 */}
        <ScrollView
          style={styles.scheduleList}
          contentContainerStyle={styles.scheduleListContent}
          showsVerticalScrollIndicator={false}
        >
          {schedules.length === 0 ? (
            <Text style={styles.emptyText}>등록된 일정이 없습니다</Text>
          ) : (
            schedules.map((s) => {
              const timeLabel =
                s.startTime && s.endTime
                  ? `${s.startTime} ~ ${s.endTime}`
                  : s.startTime
                  ? s.startTime
                  : null;
              return (
                <View key={s.id} style={styles.scheduleItem}>
                  <View style={[styles.colorDot, { backgroundColor: s.color }]} />
                  <View style={styles.scheduleInfo}>
                    <Text style={styles.scheduleTitle} numberOfLines={1}>
                      {s.title}
                    </Text>
                    {timeLabel && (
                      <Text style={styles.scheduleTime}>{timeLabel}</Text>
                    )}
                  </View>
                  <TouchableOpacity
                    onPress={() => onDelete(s.id)}
                    style={styles.deleteButton}
                    hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                  >
                    <Text style={styles.deleteText}>✕</Text>
                  </TouchableOpacity>
                </View>
              );
            })
          )}
        </ScrollView>

        {/* 일정 추가 버튼 */}
        <TouchableOpacity style={styles.addButton} onPress={onAddSchedule}>
          <Text style={styles.addButtonText}>+ 일정 추가</Text>
        </TouchableOpacity>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  sheet: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    borderTopLeftRadius: wp(16),
    borderTopRightRadius: wp(16),
    paddingHorizontal: wp(20),
    paddingTop: hp(20),
    paddingBottom: hp(40),
    maxHeight: "60%",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: hp(16),
  },
  dateTitle: {
    fontSize: fs(18),
    fontWeight: "bold",
    color: "#222",
  },
  closeButton: {
    padding: wp(4),
  },
  closeText: {
    fontSize: fs(16),
    color: "#888",
  },
  scheduleList: {
    flexGrow: 0,
  },
  scheduleListContent: {
    paddingBottom: hp(8),
  },
  emptyText: {
    fontSize: fs(14),
    color: "#aaa",
    textAlign: "center",
    paddingVertical: hp(20),
  },
  scheduleItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: hp(10),
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  colorDot: {
    width: wp(10),
    height: wp(10),
    borderRadius: wp(5),
    marginRight: wp(12),
  },
  scheduleInfo: {
    flex: 1,
  },
  scheduleTitle: {
    fontSize: fs(15),
    color: "#222",
  },
  scheduleTime: {
    fontSize: fs(12),
    color: "#888",
    marginTop: hp(2),
  },
  deleteButton: {
    paddingLeft: wp(12),
  },
  deleteText: {
    fontSize: fs(14),
    color: "#bbb",
  },
  addButton: {
    marginTop: hp(16),
    backgroundColor: "#4A90E2",
    borderRadius: wp(8),
    paddingVertical: hp(14),
    alignItems: "center",
  },
  addButtonText: {
    color: "#fff",
    fontSize: fs(16),
    fontWeight: "bold",
  },
});
