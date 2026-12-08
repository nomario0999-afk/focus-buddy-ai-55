import { describe, expect, test } from "bun:test";
import { complimentaryCreditBalance, hasComplimentaryStudy } from "./complimentary-study.ts";

describe("Yusuf's complimentary study benefits", () => {
  test("grants exactly 999999 credits once to the existing Yusuf profile", () => {
    expect(complimentaryCreditBalance("u_1793471312485_dlv4c", 219, false)).toBe(999999);
    expect(complimentaryCreditBalance("u_1793471312485_dlv4c", 1000069, true)).toBe(1000069);
  });
  test("grants free study access only to the specified profile, not matching display names", () => {
    expect(hasComplimentaryStudy("u_1793471312485_dlv4c")).toBe(true);
    expect(hasComplimentaryStudy("yusuf")).toBe(false);
    expect(hasComplimentaryStudy("different-profile")).toBe(false);
    expect(complimentaryCreditBalance("different-profile", 100, false)).toBe(100);
  });
});