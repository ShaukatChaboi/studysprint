import { describe, expect, it } from "vitest";
import { validateDeckName } from "./validation";

describe("validateDeckName", () => {
  it("rejects an empty name", () => {
    expect(validateDeckName("   ")).toEqual({
      ok: false,
      error: "Name is required",
    });
  });

  it("accepts a normal name", () => {
    expect(validateDeckName("Spanish verbs")).toEqual({ ok: true });
  });
});
