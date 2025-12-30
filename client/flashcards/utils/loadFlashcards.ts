import rawSchema from "@/client/flashcards/questions.json";
import type {
  Flashcard,
  FlashcardsSchema,
} from "@/client/flashcards/types/types";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isString(value: unknown): value is string {
  return typeof value === "string";
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(isString);
}

function isFlashcard(value: unknown): value is Flashcard {
  if (!isRecord(value)) return false;

  if (!isString(value.id)) return false;
  if (!isString(value.question)) return false;
  if (!isString(value.answer)) return false;
  if (!isString(value.category)) return false;

  if (value.aria !== undefined) {
    if (!isRecord(value.aria)) return false;
    if (value.aria.label !== undefined && !isString(value.aria.label))
      return false;
    if (
      value.aria.description !== undefined &&
      !isString(value.aria.description)
    )
      return false;
  }

  if (value.seo !== undefined) {
    if (!isRecord(value.seo)) return false;
    if (value.seo.keywords !== undefined && !isStringArray(value.seo.keywords))
      return false;
  }

  if (value.sources !== undefined && !isStringArray(value.sources))
    return false;

  return true;
}

function isSchema(value: unknown): value is FlashcardsSchema {
  if (!isRecord(value)) return false;

  if (!isString(value.schemaVersion)) return false;
  if (!isStringArray(value.categoryEnum)) return false;
  if (!Array.isArray(value.items)) return false;

  return true;
}

export function loadFlashcardsSchema(): FlashcardsSchema {
  if (!isSchema(rawSchema)) {
    return { schemaVersion: "invalid", categoryEnum: [], items: [] };
  }

  const safeItems = rawSchema.items.filter(isFlashcard);

  return {
    schemaVersion: rawSchema.schemaVersion,
    categoryEnum: rawSchema.categoryEnum,
    items: safeItems,
  };
}
