import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text } from "react-native";
import CalendarScreen from "../screens/CalendarScreen";
import LedgerScreen from "../screens/LedgerScreen";

const Tab = createBottomTabNavigator();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#4A90E2",
        tabBarInactiveTintColor: "#bbb",
        tabBarStyle: {
          borderTopColor: "#eee",
        },
      }}
    >
      <Tab.Screen
        name="Calendar"
        component={CalendarScreen}
        options={{
          tabBarLabel: "캘린더",
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>📅</Text>,
        }}
      />
      <Tab.Screen
        name="Ledger"
        component={LedgerScreen}
        options={{
          tabBarLabel: "가계부",
          tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>📒</Text>,
        }}
      />
    </Tab.Navigator>
  );
}
