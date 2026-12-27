import { useMemo, useState } from "react";
import { KeyboardAvoidingView, Platform, Pressable, View } from "react-native";

import { Input } from "@/components/ui/Input";
import { Text } from "@/components/ui/Text";
import { AppScroll, InfoLine, ScreenTitle, SectionTitle } from "@/components/CareerUI";
import { scoreCourseOrInternship } from "@/lib/career-model";
import { useThemeColors } from "@/lib/theme";

function EvidenceChoice({ label, value, onPress }: { label: string; value: boolean; onPress: () => void }) {
  const colors = useThemeColors();
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: value }}
      className="min-h-[48px] flex-row items-center justify-between gap-3 active:opacity-80"
      onPress={onPress}
    >
      <Text className="flex-1 text-[16px] text-foreground">{label}</Text>
      <View className={`h-5 w-5 items-center justify-center rounded-control border ${value ? "border-primary bg-primary" : "border-border bg-background"}`}>
        {value ? <View className="h-2 w-2 rounded-full bg-primary-foreground" style={{ backgroundColor: colors.primaryForeground }} /> : null}
      </View>
    </Pressable>
  );
}

export default function WorthItScreen() {
  const [name, setName] = useState("AI internship — 6 weeks");
  const [price, setPrice] = useState("999");
  const [skillRelevance, setSkillRelevance] = useState("55");
  const [hasProject, setHasProject] = useState(false);
  const [hasMentor, setHasMentor] = useState(false);
  const [hasPlacementEvidence, setHasPlacementEvidence] = useState(false);
  const [hasCertificate, setHasCertificate] = useState(true);
  const result = useMemo(
    () => scoreCourseOrInternship({
      skillRelevance: Number(skillRelevance) || 0,
      hasRealProject: hasProject,
      hasMentor,
      hasPlacementEvidence,
      hasCertificate,
      priceRupees: Number(price.replaceAll(",", "")) || 0,
    }),
    [skillRelevance, hasProject, hasMentor, hasPlacementEvidence, hasCertificate, price],
  );

  return (
    <KeyboardAvoidingView className="flex-1 bg-background" behavior={Platform.OS === "ios" ? "padding" : "height"}>
      <AppScroll>
        <Text className="text-[15px] font-semibold tracking-[1.3px] text-primary">COURSE & INTERNSHIP CHECK</Text>
        <ScreenTitle title="Is it worth your time?" subtitle="Weigh practical value against your career goal before paying." />

        <Input accessibilityLabel="Course or internship name" value={name} onChangeText={setName} placeholder="Name of the course or internship" />
        <View className="mt-4 flex-row gap-3">
          <View className="flex-1">
            <Text className="mb-2 text-[15px] font-medium text-foreground">Price in rupees</Text>
            <Input accessibilityLabel="Price in rupees" value={price} onChangeText={setPrice} keyboardType="number-pad" placeholder="0" />
          </View>
          <View className="flex-1">
            <Text className="mb-2 text-[15px] font-medium text-foreground">Skill relevance %</Text>
            <Input accessibilityLabel="Skill relevance percentage" value={skillRelevance} onChangeText={setSkillRelevance} keyboardType="number-pad" placeholder="50" />
          </View>
        </View>

        <SectionTitle>What does it actually offer?</SectionTitle>
        <InfoLine className="mb-2">Count evidence you can point to, not promises.</InfoLine>
        <EvidenceChoice label="A real project to show employers" value={hasProject} onPress={() => setHasProject((value) => !value)} />
        <EvidenceChoice label="An industry mentor who reviews work" value={hasMentor} onPress={() => setHasMentor((value) => !value)} />
        <EvidenceChoice label="Verifiable placement results" value={hasPlacementEvidence} onPress={() => setHasPlacementEvidence((value) => !value)} />
        <EvidenceChoice label="A certificate" value={hasCertificate} onPress={() => setHasCertificate((value) => !value)} />

        <View className="mt-8 rounded-hero bg-card p-5">
          <Text className="text-[15px] text-muted-foreground">{name.trim() || "This offer"}</Text>
          <View className="mt-2 flex-row items-baseline gap-2">
            <Text className="text-[36px] font-semibold leading-[44px] tabular-nums text-foreground">{result.score}</Text>
            <Text className="text-[15px] text-muted-foreground">/ 100</Text>
          </View>
          <Text className="mt-2 text-[19px] font-semibold leading-[26px] text-primary">{result.verdict}</Text>
        </View>

        <SectionTitle>Why this score?</SectionTitle>
        <View className="gap-3">
          {!hasProject ? <InfoLine>No practical project was mentioned.</InfoLine> : null}
          {!hasMentor ? <InfoLine>No industry mentor was mentioned.</InfoLine> : null}
          {!hasPlacementEvidence ? <InfoLine>Placement results need evidence.</InfoLine> : null}
          {hasCertificate ? <InfoLine>A certificate is a small extra, not proof of job readiness.</InfoLine> : null}
          {hasProject && hasMentor && hasPlacementEvidence ? <InfoLine>Projects, mentoring and placement evidence strengthen the case.</InfoLine> : null}
        </View>
        <InfoLine className="mt-6">An estimate from the details you entered; it does not independently verify the provider.</InfoLine>
      </AppScroll>
    </KeyboardAvoidingView>
  );
}