import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// Purpose: Save/update the latest draft schema for a form.
export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const { schema } = await req.json();

  const form = await prisma.form.findUnique({
    where: { id: params.id },
    include: {
      versions: { where: { isDraft: true }, orderBy: { version: 'desc' }, take: 1 },
    },
  });
  if (!form) return new NextResponse('Form not found', { status: 404 });

  const draft = form.versions[0];
  if (!draft) {
    // If no draft exists, create a new draft version as version 1
    const created = await prisma.formVersion.create({
      data: { formId: form.id, version: 1, schema, isDraft: true },
    });
    return NextResponse.json(created);
  }

  const updated = await prisma.formVersion.update({
    where: { id: draft.id },
    data: { schema },
  });
  return NextResponse.json(updated);
}
