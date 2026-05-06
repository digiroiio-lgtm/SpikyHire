import { prisma } from "@/lib/prisma";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createSupabaseServerClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session?.user) {
    return new Response("Unauthorized", { status: 401 });
  }

  const screening = await prisma.screening.findFirst({
    where: { id, userId: session.user.id },
    include: { candidates: true },
  });

  if (!screening) {
    return new Response("Not found", { status: 404 });
  }

  const header = "email,score,recommendation,submittedAt\n";
  const rows = screening.candidates
    .map((candidate) =>
      [
        candidate.email ?? "",
        candidate.score ?? "",
        candidate.recommendation ?? "",
        candidate.submittedAt?.toISOString() ?? "",
      ]
        .map((value) => `"${String(value).replace(/"/g, '""')}"`)
        .join(","),
    )
    .join("\n");

  const csv = header + rows;

  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": `attachment; filename=screening-${screening.id}.csv`,
    },
  });
}
