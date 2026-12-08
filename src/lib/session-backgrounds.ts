export const SESSION_BACKGROUNDS = [
  { id: "night", label: "Night" },
  { id: "ocean", label: "Ocean" },
  { id: "forest", label: "Forest" },
  { id: "grid", label: "Grid" },
] as const;

export type SessionBackground = (typeof SESSION_BACKGROUNDS)[number]["id"];

export function isSessionBackground(value: unknown): value is SessionBackground {
  return SESSION_BACKGROUNDS.some((background) => background.id === value);
}

export function canChangeSessionBackground(minutes: number): boolean {
  return Number.isFinite(minutes) && minutes >= 25;
}