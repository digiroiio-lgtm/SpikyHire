import { roles, difficulties, timeLimits } from "@/config/site";
import { createScreeningAction } from "@/lib/actions/screenings";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Create Screening | SpikyTalent",
};

export default function NewScreeningPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-white">Create new screening</CardTitle>
        <CardDescription>
          Choose a role, difficulty, and time limit. AI generates the entire task definition.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={createScreeningAction} className="grid gap-6 md:grid-cols-2">
          <div>
            <label className="text-sm text-slate-300">Job role</label>
            <select
              name="role"
              required
              className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 p-3 text-white"
            >
              {roles.map((role) => (
                <option key={role} value={role} className="text-black">
                  {role}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm text-slate-300">Difficulty</label>
            <select
              name="difficulty"
              required
              className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 p-3 text-white"
            >
              {difficulties.map((difficulty) => (
                <option key={difficulty} value={difficulty} className="text-black">
                  {difficulty}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-sm text-slate-300">Time limit</label>
            <select
              name="timeLimit"
              required
              className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 p-3 text-white"
            >
              {timeLimits.map((limit) => (
                <option key={limit} value={limit} className="text-black">
                  {limit} minutes
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col justify-end">
            <Button type="submit" glow className="w-full">
              Generate task
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
