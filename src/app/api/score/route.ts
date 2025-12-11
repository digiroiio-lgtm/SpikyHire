import { NextResponse } from "next/server";
import { submitCandidateAction } from "@/lib/actions/candidates";

export async function POST(request: Request) {
  const payload = await request.json();
  try {
    const result = await submitCandidateAction(payload);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ error: (error as Error).message }, { status: 400 });
  }
}
