import Link from "next/link";
import { signUp } from "@/app/auth/actions";

export default async function SignupPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const params = await searchParams;
  return <main className="auth-shell"><Link href="/" className="auth-back">← Baidyanath Flours</Link><section className="auth-card">
    <p className="auth-kicker">A PLACE FOR YOUR EVERYDAY</p><h1>Create your<br/><em>account.</em></h1>
    {params.error && <p className="form-error">Please enter your name, a valid email and a password of at least 12 characters.</p>}
    <form action={signUp} className="auth-form"><label>Full name<input name="full_name" autoComplete="name" required maxLength={100}/></label><label>Email address<input name="email" type="email" autoComplete="email" required/></label><label>Password<input name="password" type="password" autoComplete="new-password" minLength={12} required/><small>Use at least 12 characters.</small></label><button type="submit">Create account <span>↗</span></button></form>
    <p className="auth-switch">Already registered? <Link href="/login">Sign in</Link></p>
  </section></main>;
}
