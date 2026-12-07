import { Tabs, VectorIcon } from "expo-router";
import { SymbolView } from "expo-symbols";
import { House, User } from "lucide-react-native";

export default function TabsLayout() {
  return (
    <Tabs>
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <House size={size} strokeWidth={1} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <User size={size} strokeWidth={1} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
