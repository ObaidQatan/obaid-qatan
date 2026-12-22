export const PINNED_PROJECT_IDS: string[] = [
  "civil-lab",
  "propterra",
  "glarewave",
  "moshaar",
  "abdan-lab-system",
  "propterra-mobile",
  "moshaar-app",
  "meja-os",
  "kodeksia",
  "abdan",
  "propterra-booking",
  "abdan-mediator",
  "liquid-glass-library",
  "verde-cafe",
  "1",
];

export type ProjectCategory = "mobile" | "dashboard" | "ai" | "desktop";

export const PROJECT_CATEGORIES: Record<string, ProjectCategory[]> = {
  "propterra-mobile": ["mobile"],
  "moshaar-app": ["mobile", "ai"],
  "abdan-mediator": ["desktop"],
  moshaar: ["desktop", "ai"],
  propterra: ["dashboard", "ai"],
  "propterra-booking": ["dashboard"],
  "meja-os": ["dashboard"],
  "abdan-lab-system": ["dashboard"],
  kodeksia: ["dashboard"],
  glarewave: ["dashboard"],
  indhaj: ["dashboard"],
};
