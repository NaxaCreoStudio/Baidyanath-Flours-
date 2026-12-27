"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function signIn(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) redirect("/login?error=missing-fields");
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) redirect("/login?error=invalid-credentials");
  redirect("/account");
}

export async function signUp(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const fullName = String(formData.get("full_name") ?? "").trim();
  if (!email || password.length < 12 || !fullName) redirect("/signup?error=invalid-input");
  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email, password,
    options: { data: { full_name: fullName }, emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback` },
  });
  if (error) redirect("/signup?error=signup-failed");
  redirect("/login?notice=check-email");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}

export async function createEnquiry(formData: FormData) {
  const { requireUser } = await import("@/lib/auth");
  const { supabase, user } = await requireUser();
  const subject = String(formData.get("subject") ?? "").trim().slice(0, 120);
  const message = String(formData.get("message") ?? "").trim().slice(0, 5000);
  if (!subject || message.length < 10) redirect("/account/enquiries?error=invalid");
  const { error } = await supabase.from("enquiries").insert({ user_id: user.id, subject, message });
  if (error) redirect("/account/enquiries?error=save-failed");
  redirect("/account/enquiries?notice=submitted");
}
