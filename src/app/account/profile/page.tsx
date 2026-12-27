import { requireUser } from "@/lib/auth";
import { saveProfile } from "@/app/account/profile/actions";

export default async function ProfilePage() {
  const { user, supabase } = await requireUser();
  const { data } = await supabase.from("profiles").select("full_name,phone").eq("id", user.id).maybeSingle();
  return <><p className="auth-kicker">PERSONAL DETAILS</p><h1 className="account-title">Your profile.</h1><form action={saveProfile} className="auth-form profile-form"><label>Full name<input name="full_name" defaultValue={data?.full_name ?? ""} required maxLength={100}/></label><label>Phone number<input name="phone" type="tel" defaultValue={data?.phone ?? ""} maxLength={20}/></label><label>Email address<input value={user.email ?? ""} readOnly/></label><button type="submit">Save details <span>↗</span></button></form><p className="account-lede">Saved addresses will be added after delivery regions and fulfilment rules are confirmed.</p></>;
}
