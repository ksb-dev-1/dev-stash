import { z } from "zod";

// Common validation
const baseSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .max(100, "Title must be at most 100 characters"),

  description: z
    .string()
    .trim()
    .max(500, "Description must be at most 500 characters")
    .optional(),
});

// Content validation
const contentSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, "Content is required")
    .max(5000, "Content must be at most 5000 characters"),
});

// Individual schemas
const languageSchema = z.object({
  language: z
    .string()
    .trim()
    .max(50, "Language must be at most 50 characters")
    .optional(),
});

export const snippetSchema = baseSchema.extend({
  type: z.literal("snippet"),
  ...contentSchema.shape,
  ...languageSchema.shape,
});

export const commandSchema = baseSchema.extend({
  type: z.literal("command"),
  ...contentSchema.shape,
  ...languageSchema.shape,
});

export const promptSchema = baseSchema.extend({
  type: z.literal("prompt"),
  ...contentSchema.shape,
});

export const noteSchema = baseSchema.extend({
  type: z.literal("note"),
  ...contentSchema.shape,
});

export const linkSchema = baseSchema.extend({
  type: z.literal("link"),
  url: z
    .string()
    .trim()
    .pipe(z.url({ protocol: /^https?$/, error: "Please enter a valid URL" })),
});

// Discriminated union
export const itemSchema = z.discriminatedUnion("type", [
  snippetSchema,
  commandSchema,
  promptSchema,
  noteSchema,
  linkSchema,
]);

export type ItemFormValues = z.infer<typeof itemSchema>;
