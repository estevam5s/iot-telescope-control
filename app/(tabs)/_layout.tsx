import { Tabs } from "expo-router";
import { Home, Gamepad2, Telescope, Settings } from "lucide-react-native";
import React from "react";
import Colors from "@/constants/colors";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.cyberpunk.neonCyan,
        tabBarInactiveTintColor: Colors.cyberpunk.textMuted,
        tabBarStyle: {
          backgroundColor: Colors.cyberpunk.darkBg2,
          borderTopColor: Colors.cyberpunk.glassBorder,
          borderTopWidth: 1,
        },
        headerShown: true,
        headerStyle: {
          backgroundColor: Colors.cyberpunk.darkBg2,
        },
        headerTintColor: Colors.cyberpunk.text,
        headerShadowVisible: false,
      }}
    >
      <Tabs.Screen
        name="dashboard"
        options={{
          title: "Dashboard",
          tabBarIcon: ({ color }) => <Home size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="control"
        options={{
          title: "Controle",
          tabBarIcon: ({ color }) => <Gamepad2 size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: "Explorar",
          tabBarIcon: ({ color }) => <Telescope size={24} color={color} />,
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: "Configurações",
          tabBarIcon: ({ color }) => <Settings size={24} color={color} />,
        }}
      />
    </Tabs>
  );
}
