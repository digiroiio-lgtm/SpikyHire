import Link from "next/link";
import { ArrowRight, Sparkles, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { pricingPlans, featureHighlights } from "@/config/site";

const steps = [
  {
    title: "Generate a real work sim",
    description: "Pick a role, difficulty, and time limit. GPT-5.1 returns a contextual task in seconds.",
  },
  {
    title: "Share the candidate link",
    description: "Magic link + autosave workspace, complete with timer, editor, and attachment uploads.",
  },
  {
    title: "Score with SpikyScore™",
    description: "AI scoring across clarity, prioritization, reasoning, and more — exported anywhere.",
  },
];

const stats = [
  { value: "48%", label: "faster hiring loops" },
  { value: "8", label: "operator signals scored" },
  { value: "50+", label: "roles templated" },
];

export default function HomePage() {
  return (
    <div className="space-y-32 pb-20">
      <section className="container grid gap-12 py-24 lg:grid-cols-2 lg:items-center">
        <div className="space-y-8">
          <Badge variant="secondary" className="w-fit bg-white/10 text-white">
            <Sparkles className="mr-2 h-3.5 w-3.5" /> Hire Spiky Talent with Real Work Simulation
          </Badge>
          <div className="space-y-6">
            <h1 className="text-4xl font-semibold leading-tight text-white sm:text-5xl">
              SpikyTalent Candidate Screener™
            </h1>
            <p className="text-lg text-slate-200">
              Real work simulations + SpikyScore™ radar so you can see how people think before you bring them onsite.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button asChild glow size="lg">
              <Link href="/screenings/new" className="flex items-center gap-2">
                Generate your first task
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/pricing">See pricing</Link>
            </Button>
          </div>
          <div className="flex flex-wrap gap-8 text-white/70">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-semibold text-white">{stat.value}</p>
                <p className="text-sm uppercase tracking-wide">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative rounded-[2.5rem] border border-white/10 bg-slate-900/60 p-8 shadow-soft">
          <div className="absolute -right-10 top-6 hidden h-32 w-32 rounded-full bg-brand blur-3xl lg:block" />
          <div className="space-y-6">
            <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/40 p-4">
              <div>
                <p className="text-sm text-slate-300">Active screening</p>
                <p className="text-2xl font-semibold text-white">AI Product Manager</p>
              </div>
              <Badge variant="success">SpikyScore 92</Badge>
            </div>
            <div className="rounded-2xl border border-white/5 bg-gradient-to-br from-white/5 to-white/0 p-6">
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Signals</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {featureHighlights.slice(0, 2).map((feature) => (
                  <div key={feature.title}>
                    <p className="text-sm text-slate-400">{feature.title}</p>
                    <p className="text-lg font-medium text-white">{feature.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/30 p-6">
              <p className="text-sm text-slate-400">Candidate view</p>
              <div className="mt-4 space-y-3 text-sm text-white/80">
                <p>• Timer + autosave every 5 seconds</p>
                <p>• Code + rich text editor</p>
                <p>• File upload and AI scoring pipeline</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container space-y-10">
        <div className="space-y-4 text-center">
          <Badge variant="secondary" className="mx-auto w-fit">
            Designed for hiring pods
          </Badge>
          <h2 className="text-3xl font-semibold text-white">How it works</h2>
          <p className="text-slate-300">Three steps to ship a real work simulation and measure what matters.</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {steps.map((step, index) => (
            <Card key={step.title} className="bg-gradient-to-b from-white/10 to-white/0 text-white">
              <CardHeader>
                <Badge variant="secondary" className="w-fit">
                  Step {index + 1}
                </Badge>
                <CardTitle className="text-white">{step.title}</CardTitle>
                <CardDescription className="text-slate-200">
                  {step.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="container space-y-12">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-3xl font-semibold text-white">Pricing that scales with your pipeline</h2>
            <p className="text-slate-300">Stripe subscriptions + webhook enforced candidate credits.</p>
          </div>
          <Button asChild glow>
            <Link href="/pricing">Compare plans</Link>
          </Button>
        </div>
        <Tabs defaultValue="screenings" className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white">
          <TabsList className="bg-white/10">
            <TabsTrigger value="screenings">Screenings</TabsTrigger>
            <TabsTrigger value="workspace">Candidate Workspace</TabsTrigger>
            <TabsTrigger value="scoring">AI Scoring</TabsTrigger>
          </TabsList>
          <TabsContent value="screenings" className="space-y-3 text-slate-200">
            <h3 className="text-2xl font-semibold">Role-based task generation</h3>
            <p>GPT-5.1 writes realistic, signal-dense simulations that update your Prisma database instantly.</p>
          </TabsContent>
          <TabsContent value="workspace" className="space-y-3 text-slate-200">
            <h3 className="text-2xl font-semibold">Focused candidate view</h3>
            <p>Timer bar, TipTap editor, autosave, and Supabase Storage uploads—safe by design.</p>
          </TabsContent>
          <TabsContent value="scoring" className="space-y-3 text-slate-200">
            <h3 className="text-2xl font-semibold">SpikyScore™ radar</h3>
            <p>Server action hits /api/score, rate limited and persisted with Prisma for recruiter review.</p>
          </TabsContent>
        </Tabs>
        <div className="grid gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <Card
              key={plan.name}
              className={`border ${plan.highlight ? "border-brand bg-brand/10" : "border-white/10"}`}
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-white">{plan.name}</CardTitle>
                  {plan.highlight && (
                    <Badge variant="success" className="uppercase tracking-wide">
                      Most popular
                    </Badge>
                  )}
                </div>
                <p className="text-3xl font-semibold text-white">
                  ${plan.price}
                  <span className="text-base font-normal text-slate-400">/mo</span>
                </p>
                <CardDescription className="text-slate-200">
                  {plan.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-slate-200">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-2">
                    <ShieldCheck className="mt-0.5 h-4 w-4 text-brand" />
                    <span>{feature}</span>
                  </div>
                ))}
                <Button className="w-full" variant={plan.highlight ? "default" : "outline"} asChild>
                  <Link href="/auth/sign-in">Start free</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="container rounded-3xl border border-white/10 bg-gradient-to-r from-brand/20 to-indigo-900/40 p-12 text-white">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-4">
            <h3 className="text-3xl font-semibold">Generate your first screening task free</h3>
            <p className="text-slate-200">No credit card. Ship a simulation and share a candidate link in under 90 seconds.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button asChild variant="outline">
              <Link href="/auth/sign-in">Sign in</Link>
            </Button>
            <Button asChild glow>
              <Link href="/screenings/new" className="flex items-center gap-2">
                Create screening
                <Zap className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
