import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Switch,
  Platform,
  StyleSheet,
} from "react-native";
import { fs, wp, hp } from "../utils/responsive";

const DAY_NAMES = ["일", "월", "화", "수", "목", "금", "토"];

export const SCHEDULE_COLORS = [
  "#7BB8F5", // 파스텔 블루
  "#F4A7B9", // 파스텔 핑크
  "#7ECFB3", // 파스텔 민트
  "#B39DDB", // 파스텔 라벤더
  "#FFAB91", // 파스텔 피치
  "#FFD580", // 파스텔 옐로우
  "#A5D6A7", // 파스텔 그린
  "#EF9A9A", // 파스텔 코랄
];

const formatSingleDate = (dateStr: string) => {
  const date = new Date(dateStr);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const dayName = DAY_NAMES[date.getDay()];
  return `${month}월 ${day}일 (${dayName})`;
};

const formatDateRangeTitle = (startStr: string, endStr: string) => {
  if (startStr === endStr) return formatSingleDate(startStr);
  const s = new Date(startStr);
  const e = new Date(endStr);
  return `${s.getMonth() + 1}월 ${s.getDate()}일 (${DAY_NAMES[s.getDay()]}) ~ ${e.getMonth() + 1}월 ${e.getDate()}일 (${DAY_NAMES[e.getDay()]})`;
};

// 숫자만 남기고 HH:MM 형식으로 자동 포맷
const formatTimeInput = (text: string): string => {
  const digits = text.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}:${digits.slice(2)}`;
};

interface Props {
  visible: boolean;
  startDate: string | null;
  endDate: string | null;
  onClose: () => void;
  onSave: (
    startDate: string,
    endDate: string,
    title: string,
    color: string,
    startTime?: string,
    endTime?: string,
  ) => void;
}

export default function ScheduleModal({ visible, startDate, endDate, onClose, onSave }: Props) {
  const [title, setTitle] = useState("");
  const [selectedColor, setSelectedColor] = useState(SCHEDULE_COLORS[0]);
  const [showTime, setShowTime] = useState(false);
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");

  const handleSave = () => {
    if (!startDate || !endDate || !title.trim()) return;
    onSave(
      startDate,
      endDate,
      title.trim(),
      selectedColor,
      startTime.length === 5 ? startTime : undefined,
      endTime.length === 5 ? endTime : undefined,
    );
    resetFields();
    onClose();
  };

  const handleClose = () => {
    resetFields();
    onClose();
  };

  const handleToggleTime = (value: boolean) => {
    setShowTime(value);
    if (!value) {
      setStartTime("");
      setEndTime("");
    }
  };

  const resetFields = () => {
    setTitle("");
    setSelectedColor(SCHEDULE_COLORS[0]);
    setShowTime(false);
    setStartTime("");
    setEndTime("");
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={handleClose}
    >
      <TouchableWithoutFeedback onPress={handleClose}>
        <View style={styles.backdrop} />
      </TouchableWithoutFeedback>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardView}
      >
        <View style={styles.sheet}>
          {/* 헤더 */}
          <View style={styles.header}>
            <Text style={styles.dateTitle} numberOfLines={1} adjustsFontSizeToFit>
              {startDate && endDate ? formatDateRangeTitle(startDate, endDate) : ""}
            </Text>
            <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* 일정 제목 입력 */}
          <TextInput
            style={styles.input}
            placeholder="일정 제목을 입력하세요"
            placeholderTextColor="#aaa"
            value={title}
            onChangeText={setTitle}
            autoFocus
            returnKeyType="next"
          />

          {/* 시간 설정 토글 */}
          <View style={styles.toggleRow}>
            <Text style={styles.toggleLabel}>시간 설정</Text>
            <Switch
              value={showTime}
              onValueChange={handleToggleTime}
              trackColor={{ false: "#e0e0e0", true: "#a8c8f0" }}
              thumbColor={showTime ? "#4A90E2" : "#fff"}
            />
          </View>

          {/* 시간 입력 (토글 on 시에만 표시) */}
          {showTime && (
            <View style={styles.timeRow}>
              <TextInput
                style={styles.timeInput}
                placeholder="00:00"
                placeholderTextColor="#ccc"
                value={startTime}
                onChangeText={(t) => setStartTime(formatTimeInput(t))}
                keyboardType="numeric"
                maxLength={5}
                returnKeyType="next"
              />
              <Text style={styles.timeSeparator}>~</Text>
              <TextInput
                style={styles.timeInput}
                placeholder="00:00"
                placeholderTextColor="#ccc"
                value={endTime}
                onChangeText={(t) => setEndTime(formatTimeInput(t))}
                keyboardType="numeric"
                maxLength={5}
                returnKeyType="done"
                onSubmitEditing={handleSave}
              />
            </View>
          )}

          {/* 색상 선택 */}
          <View style={styles.colorRow}>
            {SCHEDULE_COLORS.map((color) => (
              <TouchableOpacity
                key={color}
                style={[
                  styles.colorCircle,
                  { backgroundColor: color },
                  selectedColor === color && styles.colorCircleSelected,
                ]}
                onPress={() => setSelectedColor(color)}
              />
            ))}
          </View>

          {/* 저장 버튼 */}
          <TouchableOpacity
            style={[
              styles.saveButton,
              { backgroundColor: selectedColor },
              !title.trim() && styles.saveButtonDisabled,
            ]}
            onPress={handleSave}
            disabled={!title.trim()}
          >
            <Text style={styles.saveText}>저장</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  keyboardView: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  sheet: {
    backgroundColor: "#fff",
    borderTopLeftRadius: wp(16),
    borderTopRightRadius: wp(16),
    paddingHorizontal: wp(20),
    paddingTop: hp(20),
    paddingBottom: hp(40),
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: hp(16),
  },
  dateTitle: {
    flex: 1,
    fontSize: fs(16),
    fontWeight: "bold",
    color: "#222",
    marginRight: wp(8),
  },
  closeButton: {
    padding: wp(4),
  },
  closeText: {
    fontSize: fs(16),
    color: "#888",
  },
  input: {
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: wp(8),
    paddingHorizontal: wp(14),
    paddingVertical: hp(12),
    fontSize: fs(15),
    color: "#222",
    marginBottom: hp(12),
  },
  toggleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: hp(12),
  },
  toggleLabel: {
    fontSize: fs(15),
    color: "#444",
  },
  timeRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: hp(16),
    gap: wp(8),
  },
  timeInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: wp(8),
    paddingHorizontal: wp(14),
    paddingVertical: hp(12),
    fontSize: fs(15),
    color: "#222",
    textAlign: "center",
  },
  timeSeparator: {
    fontSize: fs(16),
    color: "#aaa",
  },
  colorRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: hp(20),
  },
  colorCircle: {
    width: wp(30),
    height: wp(30),
    borderRadius: wp(15),
  },
  colorCircleSelected: {
    borderWidth: 3,
    borderColor: "#333",
  },
  saveButton: {
    borderRadius: wp(8),
    paddingVertical: hp(14),
    alignItems: "center",
  },
  saveButtonDisabled: {
    opacity: 0.4,
  },
  saveText: {
    color: "#fff",
    fontSize: fs(16),
    fontWeight: "bold",
  },
});
