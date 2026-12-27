import { useMemo, useState } from "react";
import { KeyboardAvoidingView, Platform, View } from "react-native";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Text } from "@/components/ui/Text";
import { AppScroll, InfoLine, ScreenTitle, SectionTitle } from "@/components/CareerUI";
import { useCareer } from "@/lib/career-store";
import { analyzeJobDescription, type SkillScores } from "@/lib/career-model";
import { useThemeColors } from "@/lib/theme";

const EXAMPLE_JOB = "Junior Python Developer\nRequired skills: Python, SQL, Django, Git, REST API";

function SkillResult({ label, score, gap }: { label: string; score: number; gap: boolean }) {
  const colors = useThemeColors();
  return (
    <View className="flex-row items-center justify-between gap-3 py-3">
      <View className="flex-1 flex-row items-center gap-3">
        <View className={`h-2.5 w-2.5 rounded-full ${gap ? "bg-muted-foreground" : "bg-primary"}`} />
        <Text className="text-[16px] text-foreground">{label}</Text>
      </View>
      <Text className="min-w-[58px] text-right text-[15px] font-medium tabular-nums text-muted-foreground" style={{ color: gap ? colors.mutedForeground : colors.primary }}>
        {score}%
      </Text>
    </View>
  );
}

export default function JobCheckScreen() {
  const { profile } = useCareer();
  const [description, setDescription] = useState(EXAMPLE_JOB);
  const result = useMemo(() => analyzeJobDescription(description, profile.skillScores), [description, profile.skillScores]);

  return (
    <KeyboardAvoidingView className="flex-1 bg-background" behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <AppScroll>
        <Text className="text-[15px] font-semibold tracking-[1.3px] text-primary">JOB CHECK</Text>
        <ScreenTitle title="Does this role fit?" subtitle="Paste a listing to see which of its named skills match your profile." />

        <Input
          accessibilityLabel="Job description"
          multiline
          maxLength={4000}
          placeholder="Paste the role and its requirements"
          textAlignVertical="top"
          value={description}
          onChangeText={setDescription}
          className="min-h-[148px] py-4 leading-[23px]"
        />
        <InfoLine className="mt-3">Edit the sample text or replace it with a real listing.</InfoLine>

        {result ? (
          <>
            <SectionTitle>{`Skill match · ${result.matchPercent}%`}</SectionTitle>
            <Text className="text-[19px] font-semibold text-foreground">{result.title}</Text>
            <InfoLine className="mt-1">Based on {result.found.length} recognised skills and your saved ratings.</InfoLine>
            <View className="mt-4 divide-y divide-border">
              {result.found.map((skill) => (
                <SkillResult key={skill.key} label={skill.label} score={skill.score} gap={skill.score < 50} />
              ))}
            </View>

            <SectionTitle>Work on next</SectionTitle>
            {result.missing.length ? (
              <View className="gap-4">
                {result.missing.slice(0, 3).map((skill, index) => (
                  <View key={skill.key} className="flex-row items-start gap-3">
                    <Text className="w-6 text-[14px] font-semibold text-primary">{index + 1}.</Text>
                    <View className="flex-1">
                      <Text className="text-[16px] font-medium text-foreground">{skill.label}</Text>
                      <InfoLine>Rated {skill.score}% in your profile</InfoLine>
                    </View>
                  </View>
                ))}
              </View>
            ) : (
              <Text className="text-[16px] leading-[23px] text-foreground">None of the listed skills is below 50%. Check the full role requirements before applying.</Text>
            )}
            <InfoLine className="mt-6">This is a keyword match from the text you pasted, not a hiring decision.</InfoLine>
          </>
        ) : (
          <View className="mt-8">
            <SectionTitle>No familiar skill names found</SectionTitle>
            <InfoLine>Try including the job’s skill requirements as written in the listing.</InfoLine>
          </View>
        )}
      </AppScroll>
    </KeyboardAvoidingView>
  );
}