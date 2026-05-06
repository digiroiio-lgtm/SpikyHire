import { createSupabaseServerClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/prisma";

export async function requireUser() {
  const supabase = await createSupabaseServerClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session?.user?.email) {
    throw new Error("Unauthorized");
  }

  const user = await prisma.user.upsert({
    where: { id: session.user.id },
    update: { email: session.user.email },
    create: { id: session.user.id, email: session.user.email },
  });

  return { supabase, session, user };
}
