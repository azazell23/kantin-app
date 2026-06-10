import Navbar from "@/components/organisms/Navbar";
import { colors } from "@/components/theme";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function TabLayout() {
  return (
    <>
      <StatusBar backgroundColor={"white"} barStyle={"dark-content"} />

      <Tabs
        screenOptions={{
          tabBarActiveTintColor: colors.primary,
          header: () => (
            <SafeAreaView edges={["top"]} style={{ backgroundColor: "white" }}>
              <Navbar />
            </SafeAreaView>
          ),
        }}
      >
        <Tabs.Screen
          name="home"
          options={{
            title: "Home",
            tabBarIcon: ({ color }) => (
              <Ionicons name="home-outline" color={color} size={24} />
            ),
          }}
        />
        <Tabs.Screen
          name="history"
          options={{
            title: "History",
            tabBarIcon: ({ color }) => (
              <Ionicons name="time-outline" color={color} size={24} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            tabBarIcon: ({ color }) => (
              <Ionicons name="person-outline" color={color} size={24} />
            ),
          }}
        />
      </Tabs>
    </>
  );
}
