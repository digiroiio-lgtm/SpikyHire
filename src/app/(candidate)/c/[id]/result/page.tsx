import Link from "next/link";
import { notFound } from "next/navigation";
import { getCandidateById } from "@/lib/data/screenings";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScoreBadge } from "@/components/score-badge";
import { RadarChart } from "@/components/radar-chart";
import { Button } from "@/components/ui/button";

export default async function CandidateResultPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const candidate = await getCandidateById(id);
  if (!candidate) {
    notFound();
  }

  const metrics = (candidate.metrics as { metric: string; value: number }[]) ?? [];
  const strengths = (candidate.strengths as string[]) ?? [];
  const weaknesses = (candidate.weaknesses as string[]) ?? [];

  return (
    <div className="container space-y-8 py-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-slate-400">SpikyScore™ summary</p>
          <h1 className="text-3xl font-semibold text-white">{candidate.email ?? "Anonymous"}</h1>
        </div>
        {candidate.score && <ScoreBadge score={candidate.score} />}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Radar</CardTitle>
            <CardDescription>8 operator signals</CardDescription>
          </CardHeader>
          <CardContent>
            <RadarChart data={metrics} />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Summary</CardTitle>
            <CardDescription>{candidate.recommendation ?? "Pending"}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-slate-200">
            <p>{candidate.submission?.slice(0, 400) ?? "Submission pending."}</p>
            <div>
              <h3 className="text-sm uppercase tracking-[0.3em] text-slate-400">Strengths</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {strengths.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-[0.3em] text-slate-400">Weaknesses</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5">
                {weaknesses.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
      <div className="flex flex-wrap gap-4">
        <Button asChild>
          <Link href={`/api/candidates/${candidate.id}/pdf`}>Download PDF</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href={`/screenings/${candidate.screeningId}`}>Back to screening</Link>
        </Button>
      </div>
    </div>
  );
}
