import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { randomUUID } from "crypto";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth/session";
import { screeningSchema } from "@/lib/validators/screening";
import { generateTaskPrompt } from "@/lib/openai";
import { assertWithinRateLimit } from "@/lib/rate-limit";

function fallbackTask(role: string, difficulty: string, timeLimit: number) {
  return {
    title: `${role} simulation (${difficulty})`,
    description: `You are the ${role} embedding into a high-growth startup. Deliver a plan for the next ${timeLimit} minutes of work focusing on clarity and prioritization.`,
    acceptance_signals: [
      "Reasoning that maps to business impact",
      "Clear prioritization framework",
      "Risk awareness and next steps",
    ],
    failure_patterns: [
      "Feature dumping without tradeoffs",
      "Ignoring ambiguous inputs",
      "Lack of measurable outcomes",
    ],
  };
}

export async function createScreeningAction(formData: FormData) {
  "use server";
  const { user } = await requireUser();
  if (user.credits <= 0) {
    throw new Error("You are out of credits. Upgrade your plan to create more screenings.");
  }

  const input = screeningSchema.parse({
    role: formData.get("role"),
    difficulty: formData.get("difficulty"),
    timeLimit: Number(formData.get("timeLimit")),
  });

  assertWithinRateLimit(user.id, 5, 60_000);

  let task;
  try {
    task = await generateTaskPrompt({
      role: input.role,
      difficulty: input.difficulty,
      timeLimit: input.timeLimit,
    });
  } catch (error) {
    console.error("task_generation_error", error);
    task = fallbackTask(input.role, input.difficulty, input.timeLimit);
  }

  const slug = randomUUID();

  const screening = await prisma.screening.create({
    data: {
      userId: user.id,
      role: input.role,
      difficulty: input.difficulty,
      timeLimit: input.timeLimit,
      taskTitle: task.title,
      taskBody: task.description,
      signals: task.acceptance_signals,
      failures: task.failure_patterns,
      candidateLink: slug,
    },
  });

  revalidatePath("/dashboard");
  redirect(`/screenings/${screening.id}`);
}
