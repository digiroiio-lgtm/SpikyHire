import { featureHighlights } from "@/config/site";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata = {
  title: "Features | SpikyTalent",
  description: "Explore every module powering the Candidate Screener workflow.",
};

export default function FeaturesPage() {
  return (
    <div className="container space-y-12 py-20 text-white">
      <div className="space-y-4">
        <Badge variant="secondary" className="w-fit">
          Product
        </Badge>
        <h1 className="text-4xl font-semibold">Real Work Simulation Platform</h1>
        <p className="text-lg text-slate-300">
          Every pixel is tuned for hiring teams that need signal density: AI-generated work, candidate workspace, and recruiter dashboards.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {featureHighlights.map((feature) => (
          <Card key={feature.title} className="border-white/5 bg-white/5">
            <CardHeader>
              <CardTitle className="text-white">{feature.title}</CardTitle>
              <CardDescription className="text-slate-200">
                {feature.description}
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
      <div className="rounded-3xl border border-white/5 bg-black/30 p-10">
        <h2 className="text-2xl font-semibold">Modules</h2>
        <ul className="mt-6 grid gap-6 md:grid-cols-2 text-slate-200">
          <li>
            <strong>Screening creation</strong> — AI call #1 generates the task, stores Prisma row, and produces candidate link.
          </li>
          <li>
            <strong>Candidate workspace</strong> — Timer bar, TaskEditor (TipTap), file uploads to Supabase Storage, autosave.
          </li>
          <li>
            <strong>Scoring pipeline</strong> — Server action hits OpenAI GPT-5.1 for the 8-dimension SpikyScore.
          </li>
          <li>
            <strong>Recruiter dashboard</strong> — Data tables, stats widgets, CSV export, Stripe quota enforcement.
          </li>
        </ul>
      </div>
    </div>
  );
}
