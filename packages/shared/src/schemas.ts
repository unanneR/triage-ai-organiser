import { z } from "zod";

export const ContextTag = z.enum(["work", "life", "study", "side-project"]);

export const NoteExtractionSchema = z.object({
  summary: z.string().min(1).max(600),
  contextTag: ContextTag,
  actionItems: z.array(z.object({
    title: z.string().min(1).max(160),
    owner: z.string().max(80).nullable(),
    dueIso: z.string().datetime({ offset: true }).nullable(),
    estimatedMinutes: z.number().int().min(5).max(480).nullable(),
  })).max(30),
});

export const GoalPathCandidateSchema = z.object({
  summary: z.string().min(1).max(240),
  steps: z.array(z.object({
    title: z.string().min(1).max(160),
    estimatedMinutes: z.number().int().min(15).max(480).default(60),
    horizonOffsetDays: z.number().int().min(1).max(365).nullable(),
    modeAffinity: ContextTag.default("work"),
  })).min(1).max(12),
});

export const JobExtractionSchema = z.object({
  company: z.string().min(1).max(120),
  roleTitle: z.string().min(1).max(140),
  deadlineIso: z.string().datetime({ offset: true }).nullable(),
  requirements: z.array(z.string().min(1).max(160)).max(20),
  fitNotes: z.string().max(400).nullable(),
});
