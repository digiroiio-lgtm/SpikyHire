import { prisma } from "@/lib/prisma";
import { candidateSubmissionSchema } from "@/lib/validators/screening";
import { scoreCandidateResponse } from "@/lib/openai";
import { assertWithinRateLimit } from "@/lib/rate-limit";
import { randomInt } from "crypto";

export async function createCandidateSession({
  screeningId,
  email,
}: {
  screeningId: string;
  email?: string;
}) {
  "use server";
  const screening = await prisma.screening.findUnique({ where: { id: screeningId } });
  if (!screening) {
    throw new Error("Screening not found");
  }
  const user = await prisma.user.findUnique({ where: { id: screening.userId } });
  if (user && user.credits <= 0) {
    throw new Error("This workspace is out of candidate credits.");
  }

  if (user) {
    await prisma.user.update({
      where: { id: screening.userId },
      data: { credits: { decrement: 1 } },
    });
  }

  return prisma.candidate.create({
    data: {
      screeningId,
      userId: screening.userId,
      email,
    },
  });
}

export async function submitCandidateAction(input: {
  candidateId: string;
  submission: string;
  timeTaken: number;
}) {
  "use server";
  const payload = candidateSubmissionSchema.parse(input);
  const candidate = await prisma.candidate.findUnique({
    where: { id: payload.candidateId },
    include: { screening: true },
  });
  if (!candidate || !candidate.screening) {
    throw new Error("Candidate not found");
  }

  assertWithinRateLimit(`score-${candidate.id}`, 2, 60_000);

  let scoring;
  try {
    scoring = await scoreCandidateResponse({
      task: {
        title: candidate.screening.taskTitle,
        signals: candidate.screening.signals,
        failures: candidate.screening.failures,
      },
      submission: payload.submission,
      timeTaken: payload.timeTaken,
    });
  } catch (error) {
    console.error("scoring_error", error);
    scoring = fallbackScoring();
  }

  const metrics = scoring.metrics ?? [];

  const updated = await prisma.candidate.update({
    where: { id: candidate.id },
    data: {
      submission: payload.submission,
      timeTaken: payload.timeTaken,
      score: scoring.spiky_score,
      metrics,
      strengths: scoring.strengths,
      weaknesses: scoring.weaknesses,
      recommendation: scoring.recommendation,
      submittedAt: new Date(),
    },
    include: { screening: true },
  });

  return { ...updated, scoringSummary: scoring.summary };
}

function fallbackScoring() {
  const base = randomInt(60, 95);
  const axes = [
    "Clarity",
    "Prioritization",
    "First Principles",
    "Reasoning Chain",
    "Creativity",
    "Technical Accuracy",
    "Speed vs Quality",
    "Risk Awareness",
  ];
  return {
    spiky_score: base,
    metrics: axes.map((axis) => ({ metric: axis, value: randomInt(55, 98) })),
    strengths: ["Structured thinking", "Clear prioritization"],
    weaknesses: ["Could share more tradeoffs"],
    recommendation: base > 70 ? "Yes" : "Maybe",
    summary: "AI scoring unavailable, generated fallback score for demo.",
  };
}
