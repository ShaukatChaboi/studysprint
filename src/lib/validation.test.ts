import { describe, expect, it } from "vitest";
import { validateCard, validateDeckName } from "./validation";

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

describe("validateCard", () => {
  it("rejects an empty front with Front is required", () => {
    expect(validateCard("", "answer")).toEqual({
      ok: false,
      error: "Front is required",
    });
  });

  it("rejects an empty back with Back is required", () => {
    expect(validateCard("question", "  ")).toEqual({
      ok: false,
      error: "Back is required",
    });
  });

  it("rejects a 201-character back", () => {
    expect(validateCard("Q", "x".repeat(201))).toEqual({
      ok: false,
      error: "Back must be 200 characters or fewer",
    });
  });

  it("rejects a 201-character front", () => {
    expect(validateCard("x".repeat(201), "A")).toEqual({
      ok: false,
      error: "Front must be 200 characters or fewer",
    });
  });

  it("accepts a valid card", () => {
    expect(validateCard("Capital of France?", "Paris")).toEqual({ ok: true });
  });
});
