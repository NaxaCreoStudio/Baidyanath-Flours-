import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { signOut } from "@/app/auth/actions";

export default async function AccountLayout({ children }: { children: React.ReactNode }) {
  const { user } = await requireUser();
  return <main className="account-shell"><header className="account-header"><Link href="/" className="account-brand">BAIDYANATH <span>✳</span> FLOURS</Link><form action={signOut}><button className="signout-button">Sign out ↗</button></form></header>
    <div className="account-layout"><aside className="account-nav"><p>YOUR ACCOUNT</p><Link href="/account">Overview</Link><Link href="/account/profile">Profile & saved details</Link><Link href="/account/enquiries">Enquiries</Link><Link href="/account/orders">Order history</Link><small>{user.email}</small></aside><section className="account-content">{children}</section></div>
  </main>;
}
