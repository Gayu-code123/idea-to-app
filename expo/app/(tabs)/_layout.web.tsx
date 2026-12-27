import { Tabs } from "expo-router/js-tabs";
import { SymbolView } from "expo-symbols";

import { FloatingTabBar } from "@/components/floating-tab-bar";
import { symbolProps } from "@/lib/symbols";
import { useThemeColors } from "@/lib/theme";
import { APP_TABS } from "@/lib/tabs";

export default function CareerTabsWebLayout() {
  const colors = useThemeColors();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.mutedForeground,
      }}
      tabBar={(props) => <FloatingTabBar {...props} />}
    >
      {APP_TABS.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ focused, color, size }) => (
              <SymbolView {...symbolProps(focused ? tab.selectedSf : tab.sf)} tintColor={color} size={size} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}