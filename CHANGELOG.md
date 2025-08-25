# Changelog

## 1.3.0
- Add forms dashboard at home page with create form flow
- Add server-side conditional visibility evaluation in submit endpoint
- Auto-create dev user for local development convenience

## 1.2.0
- Add drag-and-drop form builder UI alongside JSON editor
- Add client-side validation in renderer (required, email, number, pattern)
- Add minimal server-side validation in submission endpoint

## 1.1.0
- Add draft schema save endpoint: `PUT /api/forms/[id]/schema`
- Add publish endpoint: `POST /api/forms/[id]/publish`
- Add client builder editor and wire server page

## 1.0.0
- Initial MVP scaffolding
- Prisma models for User, Form, FormVersion, Submission, Webhook
- Public renderer and basic API routes
