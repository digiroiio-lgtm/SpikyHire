import PDFDocument from "pdfkit";
import { prisma } from "@/lib/prisma";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const candidate = await prisma.candidate.findUnique({
    where: { id },
    include: { screening: true },
  });

  if (!candidate) {
    return new Response("Not found", { status: 404 });
  }

  const doc = new PDFDocument({ margin: 50 });
  const chunks: Buffer[] = [];
  doc.on("data", (chunk) => chunks.push(chunk as Buffer));

  const summary = candidate.submission ?? "Submission pending";
  const metrics = (candidate.metrics as { metric: string; value: number }[]) ?? [];
  const strengths = (candidate.strengths as string[]) ?? [];
  const weaknesses = (candidate.weaknesses as string[]) ?? [];

  doc.fontSize(20).text("SpikyTalent Candidate Report", { align: "center" });
  doc.moveDown();
  doc.fontSize(14).text(`Candidate: ${candidate.email ?? "Anonymous"}`);
  doc.text(`Role: ${candidate.screening?.role}`);
  doc.text(`Score: ${candidate.score ?? "Pending"}`);
  doc.text(`Recommendation: ${candidate.recommendation ?? "Pending"}`);
  doc.moveDown();
  doc.fontSize(12).text("Summary", { underline: true });
  doc.fontSize(11).text(summary);
  doc.moveDown();
  doc.fontSize(12).text("Metrics", { underline: true });
  metrics.forEach((metric) => {
    doc.text(`${metric.metric}: ${metric.value}`);
  });
  doc.moveDown();
  doc.fontSize(12).text("Strengths", { underline: true });
  strengths.forEach((item) => doc.text(`• ${item}`));
  doc.moveDown();
  doc.fontSize(12).text("Weaknesses", { underline: true });
  weaknesses.forEach((item) => doc.text(`• ${item}`));
  const pdfBuffer: Buffer = await new Promise((resolve, reject) => {
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);
    doc.end();
  });

  return new Response(pdfBuffer as unknown as BodyInit, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename=candidate-${candidate.id}.pdf`,
    },
  });
}
