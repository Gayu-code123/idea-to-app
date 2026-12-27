export const SKILLS = [
  { key: "python", label: "Python" },
  { key: "sql", label: "SQL" },
  { key: "django", label: "Django" },
  { key: "git", label: "Git" },
  { key: "restApi", label: "REST APIs" },
  { key: "machineLearning", label: "Machine learning" },
  { key: "projects", label: "Portfolio projects" },
  { key: "english", label: "Interview English" },
] as const;

export type SkillKey = (typeof SKILLS)[number]["key"];
export type SkillScores = Record<SkillKey, number>;

export interface CareerProfile {
  education: string;
  city: string;
  cgpa: string;
  targetRole: string;
  expectedLpa: string;
  dailyStudyHours: string;
  experience: string;
  englishLevel: string;
  skillScores: SkillScores;
  completedSteps: string[];
  isExample: boolean;
}

export const EXAMPLE_PROFILE: CareerProfile = {
  education: "MCA",
  city: "Pune",
  cgpa: "7.8",
  targetRole: "Junior AI Developer",
  expectedLpa: "6",
  dailyStudyHours: "3",
  experience: "No experience yet",
  englishLevel: "Weak",
  skillScores: {
    python: 65,
    sql: 40,
    django: 0,
    git: 45,
    restApi: 20,
    machineLearning: 28,
    projects: 22,
    english: 36,
  },
  completedSteps: ["python-basics"],
  isExample: true,
};

export function makeBlankProfile(): CareerProfile {
  return {
    education: "",
    city: "",
    cgpa: "",
    targetRole: "",
    expectedLpa: "",
    dailyStudyHours: "2",
    experience: "",
    englishLevel: "",
    skillScores: {
      python: 0,
      sql: 0,
      django: 0,
      git: 0,
      restApi: 0,
      machineLearning: 0,
      projects: 0,
      english: 0,
    },
    completedSteps: [],
    isExample: false,
  };
}

export const ROADMAP_STEPS = [
  { id: "python-basics", day: 1, skillKey: "python", skill: "Python", title: "Python foundations", detail: "Values, conditions and small functions." },
  { id: "sql-start", day: 7, skillKey: "sql", skill: "SQL", title: "Ask better questions of data", detail: "Practice SELECT, filtering and joins." },
  { id: "git-first", day: 14, skillKey: "git", skill: "Git", title: "Make your work easy to review", detail: "Save one small project in GitHub." },
  { id: "django-first", day: 30, skillKey: "django", skill: "Django", title: "Build a working Python app", detail: "Create a small Django project with a few real pages." },
  { id: "rest-api", day: 45, skillKey: "restApi", skill: "REST APIs", title: "Connect an app to useful data", detail: "Build and test a small REST endpoint." },
  { id: "ml-first", day: 60, skillKey: "machineLearning", skill: "Machine learning", title: "Train your first useful model", detail: "Try one dataset and explain what the results mean." },
  { id: "project-one", day: 75, skillKey: "projects", skill: "Portfolio projects", title: "Show the problem and your solution", detail: "Write a short README and publish a project demo." },
  { id: "interview-practice", day: 90, skillKey: "english", skill: "Interview English", title: "Tell the story of your work", detail: "Practice a two-minute explanation and one mock interview." },
] as const;

const SKILL_PATTERNS: { key: SkillKey; patterns: RegExp[] }[] = [
  { key: "python", patterns: [/\bpython\b/i] },
  { key: "sql", patterns: [/\bsql\b/i] },
  { key: "django", patterns: [/\bdjango\b/i] },
  { key: "git", patterns: [/\bgit(?:hub)?\b/i] },
  { key: "restApi", patterns: [/\brest(?:ful)?\s+api(?:s)?\b/i, /\bapis?\b/i] },
  { key: "machineLearning", patterns: [/\bmachine learning\b/i, /\bml\b/i] },
  { key: "projects", patterns: [/\bprojects?\b/i, /\bportfolio\b/i] },
  { key: "english", patterns: [/\benglish\b/i, /\bcommunication skills?\b/i] },
];

export interface JobMatch {
  title: string;
  found: { key: SkillKey; label: string; score: number }[];
  matchPercent: number;
  missing: { key: SkillKey; label: string; score: number }[];
}

export function scoreCareerReadiness(scores: SkillScores): number {
  const total = SKILLS.reduce((sum, skill) => sum + Math.min(100, Math.max(0, scores[skill.key])), 0);
  return Math.round(total / SKILLS.length);
}

export function analyzeJobDescription(description: string, scores: SkillScores): JobMatch | null {
  const lines = description.split("\n").map((line) => line.trim()).filter(Boolean);
  const found = SKILL_PATTERNS.flatMap(({ key, patterns }) => {
    if (!patterns.some((pattern) => pattern.test(description))) return [];
    const skill = SKILLS.find((candidate) => candidate.key === key);
    if (!skill) return [];
    return [{ key, label: skill.label, score: scores[key] }];
  });
  if (found.length === 0) return null;

  const matchPercent = Math.round(found.reduce((sum, skill) => sum + skill.score, 0) / found.length);
  return {
    title: lines[0] ?? "Role details",
    found,
    matchPercent,
    missing: found.filter((skill) => skill.score < 50).sort((left, right) => left.score - right.score),
  };
}

export interface CourseCheckInput {
  skillRelevance: number;
  hasRealProject: boolean;
  hasMentor: boolean;
  hasPlacementEvidence: boolean;
  hasCertificate: boolean;
  priceRupees: number;
}

export interface CourseCheckResult {
  score: number;
  verdict: "Worth considering" | "Check the evidence" | "Not worth paying for yet";
}

export function scoreCourseOrInternship(input: CourseCheckInput): CourseCheckResult {
  const relevance = Math.min(100, Math.max(0, input.skillRelevance));
  const price = Number.isFinite(input.priceRupees) ? Math.max(0, input.priceRupees) : 0;
  const affordability = price <= 999 ? 4 : price <= 4999 ? 2 : 0;
  const score = Math.min(
    100,
    Math.round(
      relevance * 0.65 +
        (input.hasRealProject ? 15 : 0) +
        (input.hasMentor ? 10 : 0) +
        (input.hasPlacementEvidence ? 8 : 0) +
        (input.hasCertificate ? 2 : 0) +
        affordability,
    ),
  );

  return {
    score,
    verdict: score >= 70 ? "Worth considering" : score >= 45 ? "Check the evidence" : "Not worth paying for yet",
  };
}