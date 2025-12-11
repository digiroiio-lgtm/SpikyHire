import Link from "next/link";
import { requireUser } from "@/lib/auth/session";
import { getDashboardSummary } from "@/lib/data/screenings";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function ScreeningsPage() {
  const { user } = await requireUser();
  const dashboard = await getDashboardSummary(user.id);
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

  return (
    <Card>
      <CardHeader className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <CardTitle className="text-white">Screenings</CardTitle>
          <p className="text-sm text-slate-300">Manage all generated simulations.</p>
        </div>
        <Button asChild>
          <Link href="/screenings/new">New screening</Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {dashboard.screenings.length === 0 && (
          <div className="rounded-2xl border border-dashed border-white/20 p-10 text-center text-slate-300">
            No screenings yet.
          </div>
        )}
        {dashboard.screenings.map((screening) => (
          <div
            key={screening.id}
            className="rounded-3xl border border-white/10 bg-white/5 p-5 text-white"
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm text-slate-400">
                  {screening.role} • {screening.difficulty} • {screening.timeLimit} min
                </p>
                <p className="text-xl font-semibold">{screening.taskTitle}</p>
              </div>
              <div className="flex flex-col gap-2 text-sm">
                <span className="text-slate-400">Candidate link</span>
                <code className="rounded-full bg-black/40 px-3 py-1 text-xs">
                  {baseUrl}/c/{screening.candidateLink}
                </code>
              </div>
              <Button asChild variant="outline">
                <Link href={`/screenings/${screening.id}`}>Open</Link>
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
