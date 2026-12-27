import { NativeTabs } from "expo-router/native-tabs";

import { usePlatformTabsOptions } from "@/components/native";
import { useThemeColors } from "@/lib/theme";
import { APP_TABS } from "@/lib/tabs";

export default function CareerTabsLayout() {
  const options = usePlatformTabsOptions();
  const colors = useThemeColors();
  const indicatorColor = colors.background === "#0b141d" ? "#173a38" : "#d6efeb";

  return (
    <NativeTabs
      {...options}
      tintColor={colors.primary}
      indicatorColor={indicatorColor}
      labelVisibilityMode="labeled"
    >
      {APP_TABS.map((tab) => (
        <NativeTabs.Trigger key={tab.name} name={tab.name}>
          <NativeTabs.Trigger.Icon sf={{ default: tab.sf, selected: tab.selectedSf }} md={tab.md} />
          <NativeTabs.Trigger.Label>{tab.title}</NativeTabs.Trigger.Label>
        </NativeTabs.Trigger>
      ))}
    </NativeTabs>
  );
}