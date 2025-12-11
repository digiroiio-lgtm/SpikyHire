import { z } from "zod";

export const screeningSchema = z.object({
  role: z.string().min(2),
  difficulty: z.enum(["Easy", "Standard", "Hard"]),
  timeLimit: z.number().int().min(20).max(90),
});

export const candidateSubmissionSchema = z.object({
  candidateId: z.string(),
  submission: z.string().min(10),
  timeTaken: z.number().int().min(1),
  files: z.array(
    z.object({
      name: z.string(),
      url: z.string().url(),
    }),
  ).optional(),
});
