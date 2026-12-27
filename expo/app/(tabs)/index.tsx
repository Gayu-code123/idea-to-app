import { useMemo } from "react";
import { router } from "expo-router";
import { Path, Svg } from "react-native-svg";
import { StyleSheet, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Meter } from "@/components/native/Meter";
import { Text } from "@/components/ui/Text";
import { AppScroll, CareerWordmark, InfoLine, RouteMarker, ScreenTitle, SectionTitle, QuietSurface } from "@/components/CareerUI";
import { useCareer } from "@/lib/career-store";
import { ROADMAP_STEPS, scoreCareerReadiness } from "@/lib/career-model";
import { useThemeColors } from "@/lib/theme";

export default function CareerRouteScreen() {
  const { profile, toggleStep } = useCareer();
  const colors = useThemeColors();
  const readiness = scoreCareerReadiness(profile.skillScores);
  const nextStep = useMemo(() => ROADMAP_STEPS.find((step) => !profile.completedSteps.includes(step.id)), [profile.completedSteps]);
  const role = profile.targetRole.trim() || "Your target role";
  const city = profile.city.trim();
  const salary = Number(profile.expectedLpa);
  const salaryRange = Number.isFinite(salary) && salary > 0 ? `₹${Math.max(1, salary - 1)}–${salary + 1} LPA` : "Salary goal not set";

  return (
    <AppScroll>
      <CareerWordmark />
      <ScreenTitle title="Your route" subtitle="One practical step at a time, from today’s skills to the role you want." />

      <QuietSurface className="rounded-hero p-5">
        <View className="flex-row items-center justify-between gap-3">
          <Text className="flex-1 text-[13px] font-medium text-muted-foreground">
            {profile.isExample ? "Example plan" : "Your career plan"}
            {city ? ` · ${city}` : ""}
          </Text>
          <Text className="text-[13px] font-semibold text-primary">{profile.education || "Add your degree"}</Text>
        </View>
        <Text className="mt-3 text-[24px] font-semibold leading-[31px] text-foreground">{role}</Text>
        <InfoLine className="mt-1">{salaryRange} · {profile.dailyStudyHours || "2"} hours a day</InfoLine>

        <View className="mt-6 flex-row items-end justify-between gap-3">
          <Text className="text-[17px] font-semibold text-foreground">Career readiness</Text>
          <Text className="text-[15px] font-medium tabular-nums text-muted-foreground">{readiness} / 100</Text>
        </View>
        <Meter value={readiness} max={100} label="Career readiness" valueText={`${readiness} out of 100`} bare kind="capacity" />

        <View className="relative mt-7 flex-row justify-between">
          <Svg
            width="100%"
            height={28}
            viewBox="0 0 300 28"
            preserveAspectRatio="none"
            style={[StyleSheet.absoluteFill, { height: 28, top: 0 }]}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          >
            <Path d="M 18 14 C 72 14, 88 14, 150 14 S 225 14, 282 14" stroke={colors.border} strokeWidth={3} fill="none" />
            <Path d="M 18 14 C 48 14, 67 14, 92 14" stroke={colors.primary} strokeWidth={3} fill="none" />
          </Svg>
          <RouteMarker label="Today" current />
          <RouteMarker label="30 days" />
          <RouteMarker label="90 days" />
        </View>
      </QuietSurface>

      <SectionTitle>Start here</SectionTitle>
      {nextStep ? (
        <View>
          <Text className="text-[19px] font-semibold leading-[26px] text-foreground">{nextStep.title}</Text>
          <InfoLine className="mt-1">{nextStep.detail}</InfoLine>
          <View className="mt-4 flex-row items-center justify-between gap-3">
            <Text className="text-[13px] font-medium text-muted-foreground">{nextStep.skill} · Day {nextStep.day}</Text>
            <Button className="min-w-[136px]" onPress={() => toggleStep(nextStep.id)}>
              Mark done
            </Button>
          </View>
        </View>
      ) : (
        <Text className="text-[17px] leading-[24px] text-foreground">Every planned step is complete. Open your profile to choose what comes next.</Text>
      )}

      <SectionTitle>Your next 30 / 60 / 90 days</SectionTitle>
      <View className="gap-4">
        {[
          { title: "First 30 days", range: "Foundations", marker: "30" },
          { title: "By day 60", range: "Build and connect", marker: "60" },
          { title: "By day 90", range: "Show your work", marker: "90" },
        ].map((phase) => {
          const steps = ROADMAP_STEPS.filter((step) => step.day <= Number(phase.marker) && step.day > Number(phase.marker) - 30);
          return (
            <View key={phase.marker} className="flex-row items-start gap-4">
              <View className="mt-1 h-10 w-10 items-center justify-center rounded-full bg-primary/12">
                <Text className="text-[13px] font-semibold tabular-nums text-primary">{phase.marker}</Text>
              </View>
              <View className="flex-1 border-b border-border pb-4">
                <Text className="text-[17px] font-semibold text-foreground">{phase.title}</Text>
                <InfoLine>{phase.range}{steps[0] ? ` · ${steps[0].skill}` : ""}</InfoLine>
              </View>
            </View>
          );
        })}
      </View>

      <SectionTitle>Skills to strengthen</SectionTitle>
      <InfoLine>Focus on the gaps that show up most often for your target role.</InfoLine>
      <View className="mt-4 gap-4">
        {ROADMAP_STEPS.filter((step) => profile.skillScores[step.skillKey] < 50)
          .slice(0, 4)
          .map((step) => (
            <View key={step.id} className="flex-row items-center justify-between gap-3">
              <View className="flex-1">
                <Text className="text-[16px] font-medium text-foreground">{step.skill}</Text>
                <InfoLine>Next: {step.title}</InfoLine>
              </View>
              <Text className="text-[14px] tabular-nums text-muted-foreground">{profile.skillScores[step.skillKey]}%</Text>
            </View>
          ))}
      </View>

      <Button variant="tinted" className="mt-8" onPress={() => router.navigate("/(tabs)/profile")}>
        Adjust my career goal
      </Button>
      {profile.isExample ? <InfoLine className="mt-3 text-center">Sample student details · change them in Profile</InfoLine> : null}
    </AppScroll>
  );
}