import type { ReactNode } from "react";
import { Platform, ScrollView, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Text } from "@/components/ui/Text";
import { useTabBarClearance } from "@/components/floating-tab-bar";

export function AppScroll({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets();
  const tabBarClearance = useTabBarClearance();
  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerStyle={{
        alignItems: "center",
        paddingHorizontal: 20,
        paddingTop: Platform.OS === "ios" ? 12 : insets.top + 12,
        paddingBottom: Platform.OS === "web" ? tabBarClearance + 24 : insets.bottom + 32,
      }}
      keyboardShouldPersistTaps="handled"
    >
      <View className="w-full max-w-[640px]">{children}</View>
    </ScrollView>
  );
}

export function CareerWordmark() {
  return <Text className="text-[15px] font-bold tracking-[1.4px] text-primary">CAREER GPS INDIA</Text>;
}

export function ScreenTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <View className="mb-6 mt-4 gap-2">
      <Text accessibilityRole="header" className="text-[30px] font-semibold leading-[38px] tracking-[-0.5px] text-foreground">
        {title}
      </Text>
      {subtitle ? <Text className="text-[16px] leading-[23px] text-muted-foreground">{subtitle}</Text> : null}
    </View>
  );
}

export function SectionTitle({ children }: { children: string }) {
  return (
    <Text accessibilityRole="header" className="mb-3 mt-8 text-[21px] font-semibold leading-[28px] text-foreground">
      {children}
    </Text>
  );
}

export function InfoLine({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <Text className={`text-[15px] leading-[22px] text-muted-foreground ${className}`}>{children}</Text>;
}

export function QuietSurface({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <View className={`rounded-card bg-card p-4 ${className}`}>{children}</View>;
}

export function RouteMarker({ label, current = false }: { label: string; current?: boolean }) {
  return (
    <View className="w-[84px] items-center gap-2">
      <View className={`h-5 w-5 rounded-full border-[5px] ${current ? "border-primary bg-background" : "border-muted bg-background"}`} />
      <Text className={`text-center text-[13px] leading-[17px] ${current ? "font-semibold text-foreground" : "text-muted-foreground"}`}>
        {label}
      </Text>
    </View>
  );
}