import { requireUser } from "@/lib/auth";
export default async function AccountHome() {
  const { user, supabase } = await requireUser();
  const [{ data: enquiries }, { data: profile }] = await Promise.all([
    supabase.from("enquiries").select("id,status,subject,created_at").eq("user_id", user.id).order("created_at", { ascending: false }).limit(5),
    supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle(),
  ]);
  return <><p className="auth-kicker">ACCOUNT OVERVIEW</p><h1 className="account-title">Good to see you{profile?.full_name ? `, ${profile.full_name.split(" ")[0]}` : ""}.</h1><p className="account-lede">Your details, conversations and order records in one place.</p><div className="account-stats"><article><span>ENQUIRIES</span><strong>{enquiries?.length ?? 0}</strong></article><article><span>ORDERS</span><strong>—</strong><small>Order history becomes available when ordering is launched.</small></article></div><h2 className="account-subtitle">Recent enquiries</h2>{enquiries?.length ? <ul className="record-list">{enquiries.map(item => <li key={item.id}><strong>{item.subject}</strong><span>{item.status} · {new Date(item.created_at).toLocaleDateString("en-IN")}</span></li>)}</ul> : <p className="empty-state">No enquiries yet. When you contact the team while signed in, your conversation will appear here.</p>}</>;
}
