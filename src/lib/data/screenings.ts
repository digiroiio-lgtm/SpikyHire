import { prisma } from "@/lib/prisma";

export async function getDashboardSummary(userId: string) {
  const [screenings, candidates] = await Promise.all([
    prisma.screening.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      include: {
        candidates: { select: { id: true, score: true, submittedAt: true } },
      },
    }),
    prisma.candidate.findMany({ where: { userId }, orderBy: { submittedAt: "desc" } }),
  ]);

  const scored = candidates.filter((c) => typeof c.score === "number");
  const avgScore = scored.length
    ? Math.round(scored.reduce((acc, c) => acc + (c.score ?? 0), 0) / scored.length)
    : 0;

  return {
    screenings,
    recentCandidates: candidates.slice(0, 5),
    stats: {
      totalScreenings: screenings.length,
      totalCandidates: candidates.length,
      avgScore,
    },
  };
}

export async function getScreeningById(id: string, userId: string) {
  return prisma.screening.findFirst({
    where: { id, userId },
    include: {
      candidates: {
        orderBy: { submittedAt: "desc" },
      },
    },
  });
}

export async function getScreeningByCandidateSlug(slug: string) {
  return prisma.screening.findFirst({ where: { candidateLink: slug } });
}

export async function getCandidateById(id: string) {
  return prisma.candidate.findUnique({ where: { id }, include: { screening: true } });
}
