This is a [Next.js](https://nextjs.org) full‑stack form platform MVP.

## Version

- Current: 1.3.0
- See `CHANGELOG.md` for details

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

Key pages:

- Home: `/` — forms dashboard with create form flow
- Builder: `/builder/[id]` — drag-and-drop builder and JSON editor, Save and Publish
- Public form: `/f/[slug]` — renders the latest published version

API endpoints:

- `POST /api/forms` — create a form (ownerId, name, slug, schema)
- `GET /api/forms` — list forms
- `GET /api/forms/[id]` — get form with versions
- `PUT /api/forms/[id]` — update form metadata (name, published)
- `PUT /api/forms/[id]/schema` — save latest draft schema
- `POST /api/forms/[id]/publish` — publish the latest draft as a new version
- `POST /api/forms/[id]/submit` — create a submission (answers)

Validation:

- Client: required, email, number, regex pattern (in renderer)
- Server: mirrors validation on submit endpoint with conditional visibility support

Environment:

- `.env` → `DATABASE_URL="postgresql://postgres:pass@localhost:5432/formsuite?schema=public"`
  - Start local Postgres via Docker:
    - `docker run --name formsuite-pg -e POSTGRES_PASSWORD=pass -e POSTGRES_DB=formsuite -p 5432:5432 -d postgres:16`
  - If port 5432 is used, change host port (e.g., `-p 5433:5432`) and update `DATABASE_URL`.

Prisma:

- `npx prisma validate`
- `npx prisma migrate dev -n init`
- `npx prisma generate`

Form rendering: see `src/components/FormRenderer.tsx`.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
