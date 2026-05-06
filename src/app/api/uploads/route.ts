import { getSupabaseAdmin } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  const formData = await request.formData();
  const file = formData.get("file");
  const candidateId = formData.get("candidateId")?.toString();

  if (!(file instanceof File) || !candidateId) {
    return new Response("Invalid upload", { status: 400 });
  }

  const supabaseAdmin = getSupabaseAdmin();
  const bytes = Buffer.from(await file.arrayBuffer());
  const path = `${candidateId}/${Date.now()}-${file.name}`;
  const { data, error } = await supabaseAdmin.storage
    .from("attachments")
    .upload(path, bytes, {
      contentType: file.type,
      cacheControl: "3600",
      upsert: true,
    });

  if (error) {
    console.error("upload_error", error);
    return new Response("Upload failed", { status: 500 });
  }

  const { data: publicUrl } = supabaseAdmin.storage
    .from("attachments")
    .getPublicUrl(data?.path ?? path);

  return Response.json({ url: publicUrl.publicUrl, name: file.name, size: file.size });
}
