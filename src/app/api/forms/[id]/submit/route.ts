import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  const { answers } = await req.json();

  const form = await prisma.form.findUnique({
    where: { id: params.id },
    include: { versions: { where: { isDraft: false }, orderBy: { version: 'desc' }, take: 1 } },
  });
  if (!form) return new NextResponse('Form not found', { status: 404 });

  const version = form.versions[ 0 ]?.version ?? 1;
  const schema: any = form.versions[ 0 ]?.schema ?? { fields: [] };

  const shouldShow = (field: any) => {
    if (!field?.showWhen || !Array.isArray(field.showWhen) || field.showWhen.length === 0) return true;
    return field.showWhen.every((cond: any) => {
      const v = answers?.[ cond.fieldId ];
      if (cond.kind === 'equals') return v === cond.value;
      if (cond.kind === 'notEmpty') return v != null && String(v).trim() !== '';
      return true;
    });
  };

  // Minimal server-side validation to complement client validation
  const errors: Record<string, string> = {};
  for (const f of (schema.fields ?? [])) {
    if (!shouldShow(f)) continue; // hidden fields are not validated
    const v = answers?.[ f.id ];
    if (f.required) {
      const empty = v == null || (Array.isArray(v) ? v.length === 0 : String(v).trim() === '');
      if (empty) { errors[ f.id ] = 'Required'; continue; }
    }
    if (v != null && String(v) !== '') {
      if (f.type === 'email' && !/.+@.+\\..+/.test(String(v))) errors[ f.id ] = 'Invalid email';
      if (f.type === 'number' && isNaN(Number(v))) errors[ f.id ] = 'Must be a number';
      if (f.pattern) { try { const re = new RegExp(f.pattern); if (!re.test(String(v))) errors[ f.id ] = 'Invalid format'; } catch { } }
    }
  }
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const sub = await prisma.submission.create({
    data: { formId: form.id, version, answers },
  });

  const hook = await prisma.webhook.findFirst({ where: { formId: form.id, active: true } });
  if (hook) {
    fetch(hook.url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Form-Id': form.id },
      body: JSON.stringify({ submissionId: sub.id, formId: form.id, version, answers }),
    }).catch(() => { });
  }

  return NextResponse.json({ ok: true, submissionId: sub.id });
}
