import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth/session";
import { getScreeningById } from "@/lib/data/screenings";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScoreBadge } from "@/components/score-badge";
import { CopyLinkButton } from "@/components/copy-link-button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { format } from "date-fns";

export default async function ScreeningDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { user } = await requireUser();
  const screening = await getScreeningById(id, user.id);
  if (!screening) {
    notFound();
  }
  const candidateUrl = `${process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"}/c/${screening.candidateLink}`;

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <CardTitle className="text-white">{screening.taskTitle}</CardTitle>
            <CardDescription>
              {screening.role} • {screening.difficulty} • {screening.timeLimit} minutes
            </CardDescription>
          </div>
          <div className="flex gap-3">
            <CopyLinkButton link={candidateUrl} />
            <Button asChild>
              <Link href={`/api/screenings/${screening.id}/export`}>Export CSV</Link>
            </Button>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">Preview candidate view</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogTitle>Candidate experience</DialogTitle>
                <DialogDescription>
                  Share the link below—no login required. Timer + autosave are enforced automatically.
                </DialogDescription>
                <div className="rounded-2xl border border-dashed border-white/20 p-4 font-mono text-xs text-white">
                  {candidateUrl}
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-slate-200">
          <div>
            <span className="text-slate-400">Candidate link</span>
            <code className="mt-2 block rounded-2xl bg-black/40 p-3 text-xs">{candidateUrl}</code>
          </div>
          <div>
            <span className="text-slate-400">Signals</span>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {(screening.signals as string[]).map((signal) => (
                <li key={signal}>{signal}</li>
              ))}
            </ul>
          </div>
          <div>
            <span className="text-slate-400">Failure patterns</span>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {(screening.failures as string[]).map((failure) => (
                <li key={failure}>{failure}</li>
              ))}
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Candidates</CardTitle>
          <CardDescription>Ordered by SpikyScore</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {screening.candidates.length === 0 && (
            <p className="text-slate-400">No submissions yet.</p>
          )}
          {screening.candidates
            .slice()
            .sort((a: { score: number | null }, b: { score: number | null }) => (b.score ?? 0) - (a.score ?? 0))
            .map((candidate) => (
              <div
                key={candidate.id}
                className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p className="font-medium text-white">{candidate.email ?? "Anonymous"}</p>
                  <p className="text-sm text-slate-400">
                    {candidate.submittedAt ? format(candidate.submittedAt, "MMM d, HH:mm") : "In progress"}
                  </p>
                </div>
                {candidate.score ? (
                  <ScoreBadge score={candidate.score} />
                ) : (
                  <span className="text-xs uppercase tracking-widest text-slate-400">Pending</span>
                )}
                <Button asChild variant="outline">
                  <Link href={`/c/${candidate.id}/result`}>View result</Link>
                </Button>
              </div>
            ))}
        </CardContent>
      </Card>
    </div>
  );
}
