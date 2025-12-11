"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { TaskEditor } from "@/components/task-editor";
import { TimerBar } from "@/components/timer-bar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { createCandidateSession, submitCandidateAction } from "@/lib/actions/candidates";

interface CandidateWorkspaceProps {
  screening: {
    id: string;
    taskTitle: string;
    taskBody: string;
    signals: string[];
    failures: string[];
    timeLimit: number;
  };
}

export function CandidateWorkspace({ screening }: CandidateWorkspaceProps) {
  const router = useRouter();
  const [email, setEmail] = React.useState("");
  const [candidateId, setCandidateId] = React.useState<string | null>(null);
  const [startedAt, setStartedAt] = React.useState<number | null>(null);
  const [content, setContent] = React.useState("");
  const [autosaveLabel, setAutosaveLabel] = React.useState("Idle");
  const [files, setFiles] = React.useState<{ name: string; url: string }[]>([]);
  const [error, setError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  React.useEffect(() => {
    const saved = localStorage.getItem(`screening-${screening.id}`);
    if (saved) {
      setContent(saved);
    }
  }, [screening.id]);

  React.useEffect(() => {
    const interval = setInterval(() => {
      if (!candidateId) return;
      localStorage.setItem(`screening-${screening.id}`, content);
      setAutosaveLabel(`Saved ${new Date().toLocaleTimeString()}`);
    }, 5000);
    return () => clearInterval(interval);
  }, [candidateId, content, screening.id]);

  const handleStart = async () => {
    setError(null);
    try {
      const candidate = await createCandidateSession({ screeningId: screening.id, email });
      setCandidateId(candidate.id);
      setStartedAt(Date.now());
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const handleUpload = async (fileList: FileList | null) => {
    if (!candidateId || !fileList?.length) return;
    try {
      const uploads = Array.from(fileList).map(async (file) => {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("candidateId", candidateId);
        const res = await fetch("/api/uploads", { method: "POST", body: formData });
        if (!res.ok) throw new Error("Upload failed");
        return res.json() as Promise<{ name: string; url: string }>;
      });
      const results = await Promise.all(uploads);
      setFiles((prev) => [...prev, ...results]);
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const handleSubmit = async () => {
    if (!candidateId) return;
    setSubmitting(true);
    try {
      const timeTaken = startedAt ? Math.ceil((Date.now() - startedAt) / 60_000) : screening.timeLimit;
      const result = await submitCandidateAction({
        candidateId,
        submission: content,
        timeTaken,
      });
      router.push(`/c/${candidateId}/result`);
      return result;
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-slate-300">Simulation</p>
            <h1 className="text-3xl font-semibold text-white">{screening.taskTitle}</h1>
          </div>
          <Badge variant="secondary">{screening.timeLimit} min</Badge>
        </div>
        <p className="mt-4 text-slate-200">{screening.taskBody}</p>
      </div>
      {!candidateId ? (
        <div className="rounded-3xl border border-dashed border-white/20 p-8 text-center text-slate-300">
          <p className="text-lg">Drop your email to start. Timer begins once you click start.</p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <input
              type="email"
              placeholder="you@example.com"
              className="rounded-full border border-white/10 bg-black/30 px-4 py-3 text-center text-white"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
            <Button onClick={handleStart} disabled={!email} glow>
              Start simulation
            </Button>
          </div>
          {error && <p className="mt-4 text-sm text-danger">{error}</p>}
        </div>
      ) : (
        <div className="space-y-4">
          {startedAt && (
            <TimerBar
              durationMinutes={screening.timeLimit}
              startedAt={startedAt}
              onExpire={() => setError("Time limit reached. Submit to lock your work.")}
            />
          )}
          <TaskEditor value={content} onChange={setContent} />
          <div className="flex flex-wrap items-center justify-between text-xs text-slate-400">
            <span>Autosave: {autosaveLabel}</span>
            <span>{files.length} attachments</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <input
              type="file"
              multiple
              className="rounded-full border border-dashed border-white/20 px-4 py-2"
              onChange={(event) => handleUpload(event.target.files)}
            />
            {files.map((file) => (
              <a key={file.url} href={file.url} target="_blank" rel="noreferrer" className="text-sm text-brand underline">
                {file.name}
              </a>
            ))}
          </div>
          <Button
            onClick={handleSubmit}
            disabled={submitting || !content}
            className="w-full"
            glow
          >
            {submitting ? "Scoring…" : "Submit for scoring"}
          </Button>
          {error && <p className="text-sm text-danger">{error}</p>}
        </div>
      )}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-lg font-semibold text-white">Acceptance signals</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-200">
            {screening.signals.map((signal) => (
              <li key={signal}>{signal}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h2 className="text-lg font-semibold text-white">Failure patterns</h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-200">
            {screening.failures.map((failure) => (
              <li key={failure}>{failure}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
