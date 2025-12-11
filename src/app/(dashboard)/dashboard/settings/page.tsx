import { requireUser } from "@/lib/auth/session";
import { updateWorkspaceSettingsAction } from "@/lib/actions/settings";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function SettingsPage() {
  const { user } = await requireUser();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-white">Workspace settings</CardTitle>
        <CardDescription>Update plan metadata synced with Stripe webhooks.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={updateWorkspaceSettingsAction} className="space-y-4 text-white">
          <label className="block">
            <span className="text-sm text-slate-300">Plan</span>
            <select
              name="plan"
              defaultValue={user.plan}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 p-3"
            >
              <option value="starter">Starter</option>
              <option value="growth">Growth</option>
              <option value="scale">Scale</option>
            </select>
          </label>
          <label className="block">
            <span className="text-sm text-slate-300">Credits</span>
            <input
              name="credits"
              type="number"
              defaultValue={user.credits}
              className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 p-3"
            />
          </label>
          <Button type="submit">Save changes</Button>
        </form>
      </CardContent>
    </Card>
  );
}
