import { describe, expect, test } from "bun:test";
import { canChangeSessionBackground, isSessionBackground } from "./session-backgrounds";

describe("session backgrounds", () => {
  test("allows changing backgrounds at 25 minutes and longer", () => {
    expect(canChangeSessionBackground(25)).toBe(true);
    expect(canChangeSessionBackground(45)).toBe(true);
    expect(canChangeSessionBackground(1440)).toBe(true);
    expect(canChangeSessionBackground(24)).toBe(false);
    expect(canChangeSessionBackground(5)).toBe(false);
  });
  test("rejects invalid saved selections", () => {
    expect(isSessionBackground("forest")).toBe(true);
    expect(isSessionBackground("unknown")).toBe(false);
  });
});