import { requireAdmin } from "@/lib/auth";

export default async function AdminPage() {
  const { supabase } = await requireAdmin();
  const { data: enquiries } = await supabase.from("enquiries").select("id,subject,status,created_at").order("created_at", { ascending: false }).limit(50);
  return <main className="account-shell"><p className="auth-kicker">RESTRICTED WORKSPACE</p><h1 className="account-title">Enquiry administration.</h1><p className="account-lede">Access is granted only to users with an admin role recorded in the protected database.</p><ul className="record-list">{(enquiries ?? []).map(item=><li key={item.id}><strong>{item.subject}</strong><span>{item.status} · {new Date(item.created_at).toLocaleString("en-IN")}</span></li>)}</ul></main>;
}
