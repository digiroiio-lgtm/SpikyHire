import OpenAI from "openai";

export const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function generateTaskPrompt({
  role,
  difficulty,
  timeLimit,
}: {
  role: string;
  difficulty: string;
  timeLimit: number;
}) {
  const systemPrompt = `You are SpikyTalent, an assistant that produces real-world work simulations for hiring. Return JSON with title, description, acceptance_signals, failure_patterns.`;
  const { choices } = await openai.responses.create({
    model: "gpt-5.1-mini",
    input: [
      {
        role: "system",
        content: [{ type: "text", text: systemPrompt }],
      },
      {
        role: "user",
        content: [
          {
            type: "text",
            text: `Role: ${role}\nDifficulty: ${difficulty}\nTime limit: ${timeLimit} minutes`,
          },
        ],
      },
    ],
    temperature: 0.7,
    max_output_tokens: 800,
  });
  const output = choices[0]?.output?.[0]?.content?.[0];
  if (!output || output.type !== "text") {
    throw new Error("Unable to parse task");
  }
  return JSON.parse(output.text);
}

export async function scoreCandidateResponse({
  task,
  submission,
  timeTaken,
}: {
  task: {
    title: string;
    signals: unknown;
    failures: unknown;
  };
  submission: string;
  timeTaken: number;
}) {
  const systemPrompt = `You are SpikyTalent. Score the candidate from 0-100 overall and across 8 dimensions: Clarity, Prioritization, First Principles, Reasoning Chain, Creativity, Technical Accuracy, Speed vs Quality, Risk Awareness. Return JSON with spiky_score, metrics (array of {metric, value}), strengths (array of strings), weaknesses, recommendation {Yes|Maybe|No}, summary.`;
  const { choices } = await openai.responses.create({
    model: "gpt-5.1-mini",
    input: [
      {
        role: "system",
        content: [{ type: "text", text: systemPrompt }],
      },
      {
        role: "user",
        content: [
          {
            type: "text",
            text: `Task title: ${task.title}\nSignals: ${JSON.stringify(task.signals)}\nFailure patterns: ${JSON.stringify(task.failures)}\nSubmission: ${submission}\nTime taken: ${timeTaken} minutes`,
          },
        ],
      },
    ],
    temperature: 0.4,
    max_output_tokens: 1200,
  });
  const output = choices[0]?.output?.[0]?.content?.[0];
  if (!output || output.type !== "text") {
    throw new Error("Unable to score candidate");
  }
  return JSON.parse(output.text);
}
