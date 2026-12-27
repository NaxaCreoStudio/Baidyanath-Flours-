"use server";

import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";

export async function saveProfile(formData: FormData) {
  const { user, supabase } = await requireUser();
  const full_name = String(formData.get("full_name") ?? "").trim().slice(0, 100);
  const phone = String(formData.get("phone") ?? "").trim().slice(0, 20);
  if (!full_name) redirect("/account/profile?error=missing-name");
  const { error } = await supabase.from("profiles").upsert({ id: user.id, full_name, phone, updated_at: new Date().toISOString() });
  if (error) redirect("/account/profile?error=save-failed");
  redirect("/account/profile?notice=saved");
}
