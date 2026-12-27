import { requireUser } from "@/lib/auth";
import { createEnquiry } from "@/app/auth/actions";

export default async function EnquiriesPage({ searchParams }: { searchParams: Promise<{ notice?: string; error?: string }> }) {
  const params = await searchParams;
  const { user, supabase } = await requireUser();
  const { data } = await supabase.from("enquiries").select("id,subject,message,status,created_at").eq("user_id", user.id).order("created_at", { ascending: false });
  return <><p className="auth-kicker">LET’S TALK</p><h1 className="account-title">Your enquiries.</h1><form action={createEnquiry} className="auth-form profile-form"><label>Subject<input name="subject" required maxLength={120}/></label><label>Message<textarea name="message" required minLength={10} maxLength={5000} rows={5}/></label><button type="submit">Send enquiry <span>↗</span></button></form>{params.notice && <p className="form-note">Your enquiry has been submitted.</p>}{params.error && <p className="form-error">We couldn’t save that enquiry. Please try again.</p>}<h2 className="account-subtitle">Conversation history</h2>{data?.length ? <ul className="record-list">{data.map(item=><li key={item.id}><strong>{item.subject}</strong><span>{item.status} · {new Date(item.created_at).toLocaleDateString("en-IN")}</span><p>{item.message}</p></li>)}</ul> : <p className="empty-state">Your submitted enquiries will appear here.</p>}</>;
}
