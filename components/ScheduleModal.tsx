import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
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

const formatDateTitle = (dateStr: string) => {
  const date = new Date(dateStr);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const dayName = DAY_NAMES[date.getDay()];
  return `${month}월 ${day}일 (${dayName})`;
};

interface Props {
  visible: boolean;
  dateStr: string | null;
  onClose: () => void;
  onSave: (dateStr: string, title: string, color: string) => void;
}

export default function ScheduleModal({ visible, dateStr, onClose, onSave }: Props) {
  const [title, setTitle] = useState("");
  const [selectedColor, setSelectedColor] = useState(SCHEDULE_COLORS[0]);

  const handleSave = () => {
    if (!dateStr || !title.trim()) return;
    onSave(dateStr, title.trim(), selectedColor);
    setTitle("");
    setSelectedColor(SCHEDULE_COLORS[0]);
    onClose();
  };

  const handleClose = () => {
    setTitle("");
    setSelectedColor(SCHEDULE_COLORS[0]);
    onClose();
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
            <Text style={styles.dateTitle}>
              {dateStr ? formatDateTitle(dateStr) : ""}
            </Text>
            <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
              <Text style={styles.closeText}>✕</Text>
            </TouchableOpacity>
          </View>

          {/* 일정 입력 */}
          <TextInput
            style={styles.input}
            placeholder="일정 제목을 입력하세요"
            placeholderTextColor="#aaa"
            value={title}
            onChangeText={setTitle}
            autoFocus
            returnKeyType="done"
            onSubmitEditing={handleSave}
          />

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
  input: {
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: wp(8),
    paddingHorizontal: wp(14),
    paddingVertical: hp(12),
    fontSize: fs(15),
    color: "#222",
    marginBottom: hp(16),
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
