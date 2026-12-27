# Baidyanath Flours — Stage 1 foundation

This is the first clean application scaffold for the Baidyanath Flours website.

## Included
- Next.js 15 App Router + React + TypeScript
- Responsive editorial-style landing page
- Product range sections for Atta, Besan and Maida
- Accessible semantic structure and reduced-motion handling
- ESLint and TypeScript scripts
- Environment variable template

## Important content status
The pouch artwork is a temporary CSS design concept, not approved retail packaging or a genuine 3D model. Replace it with approved brand assets and a properly modelled/animated GLB before presenting the cinematic 3D sequence as complete.

No company address, phone number, certifications, product specifications, nutritional details, manufacturing claims or legal claims have been invented. The email address and metadata domain are placeholders and must be replaced before launch.

## Run locally
1. Install Node.js 20.9 or later.
2. Run `npm install`.
3. Run `npm run dev`.
4. Open `http://localhost:3000`.
5. Before deployment, run `npm run typecheck`, `npm run lint`, and `npm run build`.

## Next stages
1. Supabase project and customer authentication.
2. Database migration, row-level security and protected admin authorization.
3. Customer account and enquiry workflows.
4. Admin interface and audit trail.
5. Real 3D asset pipeline, animation and mobile performance testing.
6. Content approval, privacy/legal review and production release checks.

Do not add real secrets to Git. Copy `.env.example` to `.env.local` only after creating and configuring the Supabase project. The service-role key must remain server-only and must never use a `NEXT_PUBLIC_` prefix.

This scaffold is not yet a production-ready commerce platform. No live accounts, orders, payments or admin features are implemented in this stage.
