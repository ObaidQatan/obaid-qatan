export const PINNED_PROJECT_IDS: string[] = [
  "meja-os",
  "propterra",
  "propterra-booking",
  "propterra-mobile",
  "civil-lab",
  "kodeksia",
  "liquid-glass-library",
  "verde-cafe",
  "abdan",
  "abdan-lab-system",
  "abdan-mediator",
  "moshaar",
  "moshaar-app",
  "glarewave",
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
