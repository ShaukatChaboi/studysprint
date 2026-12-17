import type { ValidationResult } from "./types";

export function validateDeckName(name: string): ValidationResult {
  const trimmed = name.trim();
  if (!trimmed) {
    return { ok: false, error: "Name is required" };
  }
  if (trimmed.length > 80) {
    return { ok: false, error: "Name must be 80 characters or fewer" };
  }
  return { ok: true };
}

export function validateCard(front: string, back: string): ValidationResult {
  const trimmedFront = front.trim();
  const trimmedBack = back.trim();

  if (!trimmedFront) {
    return { ok: false, error: "Front is required" };
  }
  if (trimmedFront.length > 200) {
    return { ok: false, error: "Front must be 200 characters or fewer" };
  }
  if (!trimmedBack) {
    return { ok: false, error: "Back is required" };
  }
  if (trimmedBack.length > 200) {
    return { ok: false, error: "Back must be 200 characters or fewer" };
  }

  return { ok: true };
}
