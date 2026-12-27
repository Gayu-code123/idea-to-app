import { useEffect, useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, View } from "react-native";
import { SymbolView } from "expo-symbols";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Text } from "@/components/ui/Text";
import { AppScroll, InfoLine, ScreenTitle, SectionTitle } from "@/components/CareerUI";
import { useCareer } from "@/lib/career-store";
import { scoreCareerReadiness, SKILLS, type CareerProfile, type SkillKey } from "@/lib/career-model";
import { useToast } from "@/components/ui/Toast";
import { symbolProps } from "@/lib/symbols";
import { useThemeColors } from "@/lib/theme";

function Field({ label, value, onChangeText, keyboardType = "default" }: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  keyboardType?: "default" | "numeric" | "number-pad";
}) {
  return (
    <View className="gap-2">
      <Text className="text-[15px] font-medium text-foreground">{label}</Text>
      <Input value={value} onChangeText={onChangeText} keyboardType={keyboardType} placeholder={label} accessibilityLabel={label} />
    </View>
  );
}

function SkillAdjuster({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  const colors = useThemeColors();
  return (
    <View className="min-h-[56px] flex-row items-center justify-between gap-3">
      <Text className="flex-1 text-[15px] text-foreground">{label}</Text>
      <View className="flex-row items-center gap-1">
        <Pressable accessibilityRole="button" accessibilityLabel={`Lower ${label}`} className="min-h-[44px] min-w-[44px] items-center justify-center rounded-control active:bg-secondary" onPress={() => onChange(Math.max(0, value - 10))}>
          <SymbolView {...symbolProps("minus")} size={20} tintColor={colors.foreground} />
        </Pressable>
        <Text className="w-12 text-center text-[14px] font-medium tabular-nums text-foreground">{value}%</Text>
        <Pressable accessibilityRole="button" accessibilityLabel={`Raise ${label}`} className="min-h-[44px] min-w-[44px] items-center justify-center rounded-control active:bg-secondary" onPress={() => onChange(Math.min(100, value + 10))}>
          <SymbolView {...symbolProps("plus")} size={20} tintColor={colors.foreground} />
        </Pressable>
      </View>
    </View>
  );
}

export default function ProfileScreen() {
  const { profile, saveProfile, clearExample, restoreExample } = useCareer();
  const [draft, setDraft] = useState<CareerProfile>(profile);
  const toast = useToast();

  useEffect(() => {
    setDraft(profile);
  }, [profile]);

  const update = (key: "education" | "city" | "cgpa" | "targetRole" | "expectedLpa" | "dailyStudyHours" | "experience" | "englishLevel", value: string) => {
    setDraft((current) => ({ ...current, [key]: value }));
  };

  const updateSkill = (key: SkillKey, score: number) => {
    setDraft((current) => ({ ...current, skillScores: { ...current.skillScores, [key]: score } }));
  };

  const handleSave = () => {
    saveProfile({ ...draft, isExample: false });
    toast.show({ message: "Career profile saved on this phone" });
  };

  const handleClear = () => {
    clearExample();
    toast.show({ message: "Example details cleared", action: { label: "Undo", onPress: restoreExample } });
  };

  const readiness = scoreCareerReadiness(draft.skillScores);

  return (
    <KeyboardAvoidingView className="flex-1 bg-background" behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <AppScroll>
        <Text className="text-[15px] font-semibold tracking-[1.3px] text-primary">YOUR STARTING POINT</Text>
        <ScreenTitle title="Set your career goal" subtitle="Your profile and progress stay on this phone." />

        <View className="flex-row items-center justify-between rounded-card bg-card p-4">
          <View className="flex-1 pr-3">
            <Text className="text-[17px] font-semibold text-foreground">Current readiness</Text>
            <InfoLine>Calculated from your skill ratings</InfoLine>
          </View>
          <Text className="text-[22px] font-semibold tabular-nums text-primary">{readiness}/100</Text>
        </View>

        <SectionTitle>About you</SectionTitle>
        <View className="gap-4">
          <Field label="Degree or course" value={draft.education} onChangeText={(value) => update("education", value)} />
          <Field label="City" value={draft.city} onChangeText={(value) => update("city", value)} />
          <View className="flex-row gap-3">
            <View className="flex-1">
              <Field label="CGPA or marks" value={draft.cgpa} onChangeText={(value) => update("cgpa", value)} keyboardType="numeric" />
            </View>
            <View className="flex-1">
              <Field label="Study hours a day" value={draft.dailyStudyHours} onChangeText={(value) => update("dailyStudyHours", value)} keyboardType="numeric" />
            </View>
          </View>
          <Field label="Job you want" value={draft.targetRole} onChangeText={(value) => update("targetRole", value)} />
          <Field label="Target salary in LPA" value={draft.expectedLpa} onChangeText={(value) => update("expectedLpa", value)} keyboardType="numeric" />
          <Field label="Experience" value={draft.experience} onChangeText={(value) => update("experience", value)} />
          <Field label="Interview English" value={draft.englishLevel} onChangeText={(value) => update("englishLevel", value)} />
        </View>

        <SectionTitle>How confident do you feel?</SectionTitle>
        <InfoLine>Adjust each rating to reflect what you can do today.</InfoLine>
        <View className="mt-3">
          {SKILLS.map((skill) => (
            <SkillAdjuster key={skill.key} label={skill.label} value={draft.skillScores[skill.key]} onChange={(value) => updateSkill(skill.key, value)} />
          ))}
        </View>

        <Button className="mt-6 min-h-[52px]" onPress={handleSave}>Save my career profile</Button>
        {profile.isExample ? (
          <Button className="mt-3" variant="ghost" onPress={handleClear}>Clear example details</Button>
        ) : null}
        <InfoLine className="mt-4 text-center">Nothing is sent to a service in these on-phone checks.</InfoLine>
      </AppScroll>
    </KeyboardAvoidingView>
  );
}