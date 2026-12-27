export const APP_TABS = [
  { name: "index", title: "Route", sf: "map" as const, selectedSf: "map.fill" as const, md: "map" as const },
  { name: "job-check", title: "Job check", sf: "doc.text" as const, selectedSf: "doc.text" as const, md: "description" as const },
  { name: "worth-it", title: "Worth it", sf: "checklist" as const, selectedSf: "checklist" as const, md: "checklist" as const },
  { name: "profile", title: "Profile", sf: "person.crop.circle" as const, selectedSf: "person.crop.circle.fill" as const, md: "person" as const },
] as const;