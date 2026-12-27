import Link from "next/link";
import { signIn } from "@/app/auth/actions";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string; notice?: string }> }) {
  const params = await searchParams;
  return <main className="auth-shell"><Link href="/" className="auth-back">← Baidyanath Flours</Link><section className="auth-card">
    <p className="auth-kicker">YOUR BAIDYANATH ACCOUNT</p><h1>Welcome<br/><em>back.</em></h1>
    {params.notice === "check-email" && <p className="form-note">Check your email to confirm your account, then sign in.</p>}
    {params.error && <p className="form-error">We couldn’t complete that request. Check your details and try again.</p>}
    <form action={signIn} className="auth-form"><label>Email address<input name="email" type="email" autoComplete="email" required/></label><label>Password<input name="password" type="password" autoComplete="current-password" required/></label><button type="submit">Sign in <span>↗</span></button></form>
    <p className="auth-switch">New here? <Link href="/signup">Create an account</Link></p>
  </section></main>;
}
