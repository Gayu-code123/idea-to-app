import { describe, expect, it } from "bun:test";

import { analyzeJobDescription, EXAMPLE_PROFILE, scoreCareerReadiness, scoreCourseOrInternship } from "./career-model";

describe("career assessments", () => {
  it("calculates readiness from the student's saved skill levels", () => {
    expect(scoreCareerReadiness(EXAMPLE_PROFILE.skillScores)).toBe(32);
  });

  it("matches known job requirements and keeps the weakest ones visible", () => {
    const result = analyzeJobDescription(
      "Junior Python Developer\nRequired: Python, SQL, Django, Git, REST API",
      EXAMPLE_PROFILE.skillScores,
    );

    expect(result?.found.map((skill) => skill.label)).toEqual(["Python", "SQL", "Django", "Git", "REST APIs"]);
    expect(result?.missing.map((skill) => skill.label)).toContain("Django");
    expect(result?.matchPercent).toBe(34);
  });

  it("makes the sample ₹999 internship score 42 without giving its certificate much weight", () => {
    const result = scoreCourseOrInternship({
      skillRelevance: 55,
      hasRealProject: false,
      hasMentor: false,
      hasPlacementEvidence: false,
      hasCertificate: true,
      priceRupees: 999,
    });

    expect(result).toEqual({ score: 42, verdict: "Not worth paying for yet" });
  });

  it("never allows ratings or prices to make the value score exceed 100", () => {
    const result = scoreCourseOrInternship({
      skillRelevance: 150,
      hasRealProject: true,
      hasMentor: true,
      hasPlacementEvidence: true,
      hasCertificate: true,
      priceRupees: -50,
    });

    expect(result.score).toBe(100);
  });
});