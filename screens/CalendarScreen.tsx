import React from "react";
import { View } from "react-native";
import { Calendar } from "react-native-calendars";
import { styles } from "../styles/CalendarScreenStyle";

export default function CalendarScreen() {
  return (
    <View style={styles.container}>
      <Calendar
        style={styles.calendar}
        theme={{
          todayTextColor: "#4A90E2",
          selectedDayBackgroundColor: "#4A90E2",
          arrowColor: "#4A90E2",
        }}
      />
    </View>
  );
}
