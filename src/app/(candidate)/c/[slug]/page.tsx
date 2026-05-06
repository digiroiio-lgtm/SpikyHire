import { notFound } from "next/navigation";
import { getScreeningByCandidateSlug } from "@/lib/data/screenings";
import { CandidateWorkspace } from "@/components/candidate-workspace";

export default async function CandidatePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const screening = await getScreeningByCandidateSlug(slug);
  if (!screening) {
    notFound();
  }

  return (
    <div className="container py-12">
      <CandidateWorkspace
        screening={{
          id: screening.id,
          taskTitle: screening.taskTitle,
          taskBody: screening.taskBody,
          signals: screening.signals as string[],
          failures: screening.failures as string[],
          timeLimit: screening.timeLimit,
        }}
      />
    </div>
  );
}
