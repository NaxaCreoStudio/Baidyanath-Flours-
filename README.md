# Baidyanath Flours — Stage 2 account foundation

This stage adds Supabase-backed customer authentication, protected account pages, profile details, customer-owned enquiries, an order-history landing page, and server-verified admin authorization.

## Existing homepage
The Stage 1 homepage and its CSS remain in place. The conceptual pouch is still not an approved package design or a real 3D model. The existing `.example` contact link has been removed from launch metadata but the homepage contact link must still be replaced with a verified business contact before launch.

## Setup
1. Create a Supabase project.
2. In Supabase SQL Editor, apply `supabase/migrations/0001_accounts_and_enquiries.sql`.
3. Copy `.env.example` to `.env.local`.
4. Fill in the Supabase project URL and anon/publishable key, and set `NEXT_PUBLIC_SITE_URL` to the correct origin.
5. In Supabase Auth URL configuration, add the local and production callback URLs: `/auth/callback`.
6. Run `npm install`, `npm run typecheck`, `npm run lint`, and `npm run build`.
7. Create a test customer and verify signup email confirmation, sign-in, profile save, enquiry insert/read, sign-out, and customer-to-customer data isolation.
8. Assign an admin role manually in the SQL editor only after verifying the intended user's auth UUID.

## Security boundaries
- All protected pages call `auth.getUser()` server-side.
- Admin access is checked against `public.user_roles` on the server; user-editable metadata is not trusted.
- RLS policies scope profiles and enquiries to the authenticated user.
- Role assignment is intentionally not exposed in the website.
- Never expose a Supabase service-role key in browser code or `NEXT_PUBLIC_*` variables.

## Not yet enabled
- Checkout, payments, order creation, inventory, delivery addresses, saved payment details, and fulfilment.
- Admin user management, enquiry response tooling, audit event UI, MFA enforcement, rate-limiting infrastructure and security monitoring.
- Real packaging artwork, Blender GLB models, cinematic 3D animation, final legal copy and business contact details.

This is an implementation foundation, not a claim of production readiness or legal/security certification. Complete automated tests, manual security review, DPDP notice/consent review, operational backup and monitoring setup before public launch.
