import Link from "next/link";
import type { ColumnDef } from "@tanstack/react-table";
import { requireUser } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";

export default async function CandidatesPage() {
  const { user } = await requireUser();
  const candidates = await prisma.candidate.findMany({
    where: { userId: user.id },
    include: { screening: true },
    orderBy: { submittedAt: "desc" },
  });

  const columns: ColumnDef<(typeof candidates)[number]>[] = [
    {
      accessorKey: "email",
      header: "Candidate",
      cell: ({ row }) => row.original.email ?? "Anonymous",
    },
    {
      accessorKey: "screening",
      header: "Screening",
      cell: ({ row }) => row.original.screening?.role ?? "—",
    },
    {
      accessorKey: "score",
      header: "SpikyScore",
      cell: ({ row }) => row.original.score ?? "Pending",
    },
    {
      accessorKey: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <Button asChild variant="outline" size="sm">
          <Link href={`/c/${row.original.id}/result`}>View</Link>
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold text-white">Candidates</h1>
      <DataTable columns={columns} data={candidates} pageSize={8} />
    </div>
  );
}
