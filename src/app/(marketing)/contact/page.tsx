import { revalidatePath } from "next/cache";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { wait } from "@/lib/utils";

async function submitContact(formData: FormData) {
  "use server";
  const payload = {
    name: formData.get("name")?.toString() ?? "",
    email: formData.get("email")?.toString() ?? "",
    message: formData.get("message")?.toString() ?? "",
  };
  await wait(400);
  console.info("contact_message", payload);
  revalidatePath("/contact");
  return { success: true };
}

export default function ContactPage() {
  return (
    <div className="container grid gap-10 py-20 text-white lg:grid-cols-2">
      <div className="space-y-6">
        <p className="text-sm uppercase tracking-[0.4em] text-slate-400">Contact</p>
        <h1 className="text-4xl font-semibold">Talk with a SpikyTalent strategist</h1>
        <p className="text-lg text-slate-300">
          Need a custom role simulation or volume hiring support? Send a note—team replies within one business day.
        </p>
        <Card className="border-white/5 bg-white/5">
          <CardHeader>
            <CardTitle className="text-white">HQ</CardTitle>
            <CardDescription className="text-slate-200">
              Remote-first across New York, Istanbul, and London.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-slate-200">
            <p>team@spikytalent.com</p>
            <p className="text-sm text-slate-400">+1 (415) 555-0110</p>
          </CardContent>
        </Card>
      </div>
      <form action={submitContact} className="rounded-3xl border border-white/10 bg-white/5 p-8 text-white">
        <CardTitle className="text-2xl">Send a note</CardTitle>
        <CardDescription className="mt-2 text-slate-200">
          Share context on the roles you hire for, and we will spin up task templates.
        </CardDescription>
        <div className="mt-8 space-y-6">
          <div>
            <label className="text-sm text-slate-300">Full name</label>
            <input
              className="mt-2 w-full rounded-2xl border border-white/10 bg-black/40 p-3 text-white"
              name="name"
              required
              placeholder="Jane Recruiter"
            />
          </div>
          <div>
            <label className="text-sm text-slate-300">Work email</label>
            <input
              className="mt-2 w-full rounded-2xl border border-white/10 bg-black/40 p-3 text-white"
              name="email"
              required
              placeholder="jane@studio.com"
              type="email"
            />
          </div>
          <div>
            <label className="text-sm text-slate-300">Message</label>
            <textarea
              className="mt-2 min-h-[140px] w-full rounded-2xl border border-white/10 bg-black/40 p-3 text-white"
              name="message"
              required
              placeholder="We want to run PM + Growth screenings next quarter..."
            />
          </div>
          <Button type="submit" glow className="w-full">
            Share context
          </Button>
        </div>
      </form>
    </div>
  );
}
