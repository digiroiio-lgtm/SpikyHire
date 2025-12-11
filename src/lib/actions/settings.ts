import { revalidatePath } from "next/cache";
import { requireUser } from "@/lib/auth/session";
import { prisma } from "@/lib/prisma";

export async function updateWorkspaceSettingsAction(formData: FormData) {
  "use server";
  const plan = formData.get("plan")?.toString() ?? "starter";
  const credits = Number(formData.get("credits")) || 5;
  const { user } = await requireUser();

  await prisma.user.update({
    where: { id: user.id },
    data: { plan, credits },
  });

  revalidatePath("/dashboard/settings");
}
