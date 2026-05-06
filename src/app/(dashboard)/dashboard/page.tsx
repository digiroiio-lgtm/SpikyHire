import Link from "next/link";
import { requireUser } from "@/lib/auth/session";
import { getDashboardSummary } from "@/lib/data/screenings";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScoreBadge } from "@/components/score-badge";
import { DataTable } from "@/components/ui/data-table";
import type { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";

export default async function DashboardPage() {
  const { user } = await requireUser();
  const dashboard = await getDashboardSummary(user.id);

  const columns: ColumnDef<(typeof dashboard.recentCandidates)[number]>[] = [
    {
      accessorKey: "email",
      header: "Candidate",
      cell: ({ row }) => row.original.email ?? "Anonymous",
    },
    {
      accessorKey: "score",
      header: "Score",
      cell: ({ row }) =>
        row.original.score ? <ScoreBadge score={row.original.score} /> : "Pending",
    },
    {
      accessorKey: "submittedAt",
      header: "Submitted",
      cell: ({ row }) =>
        row.original.submittedAt ? (
          <span>{format(row.original.submittedAt, "MMM d, HH:mm")}</span>
        ) : (
          "—"
        ),
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-slate-400">Dashboard</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Screenings overview</h1>
          <p className="text-slate-300">{dashboard.stats.totalScreenings} simulations live</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button asChild glow>
            <Link href="/screenings/new">Create screening</Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/dashboard/billing">Manage billing</Link>
          </Button>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardDescription>Total screenings</CardDescription>
            <CardTitle className="text-3xl">{dashboard.stats.totalScreenings}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Total candidates</CardDescription>
            <CardTitle className="text-3xl">{dashboard.stats.totalCandidates}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Avg SpikyScore</CardDescription>
            <CardTitle className="text-3xl">{dashboard.stats.avgScore}</CardTitle>
          </CardHeader>
        </Card>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Screenings</CardTitle>
          <CardDescription>Active simulations and candidate links</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {dashboard.screenings.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-white/15 p-10 text-center text-slate-300">
              No screenings yet. Generate your first simulation.
            </div>
          ) : (
            <div className="space-y-3">
              {dashboard.screenings.map((screening: (typeof dashboard.screenings)[number]) => (
                <Link
                  key={screening.id}
                  href={`/screenings/${screening.id}`}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <div>
                    <p className="text-sm uppercase tracking-wide text-slate-400">
                      {screening.role} • {screening.difficulty}
                    </p>
                    <p className="text-lg font-semibold text-white">{screening.taskTitle}</p>
                  </div>
                  <div className="text-right text-sm text-slate-400">
                    {screening.candidates.length} candidates
                  </div>
                </Link>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Recent candidates</CardTitle>
          <CardDescription>Sorted by submission time</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable columns={columns} data={dashboard.recentCandidates} pageSize={5} />
        </CardContent>
      </Card>
    </div>
  );
}
