import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { Prisma } from '@prisma/client';

// Purpose: Publish the latest draft schema by creating a non-draft version and marking the form as published.
export async function POST(_: NextRequest, { params }: { params: { id: string } }) {
  const form = await prisma.form.findUnique({
    where: { id: params.id },
    include: {
      versions: {
        where: { isDraft: true },
        orderBy: { version: 'desc' },
        take: 1,
      },
    },
  });

  if (!form) return new NextResponse('Form not found', { status: 404 });

  const draft = form.versions[0];
  if (!draft) return new NextResponse('No draft to publish', { status: 400 });

  const maxVersion = await prisma.formVersion.aggregate({
    where: { formId: form.id },
    _max: { version: true },
  });

  const nextVersion = (maxVersion._max.version ?? 0) + 1;

  const publishedVersion = await prisma.formVersion.create({
    data: {
      formId: form.id,
      version: nextVersion,
      schema: draft.schema as unknown as Prisma.InputJsonValue,
      isDraft: false,
    },
  });

  await prisma.form.update({
    where: { id: form.id },
    data: { published: true },
  });

  return NextResponse.json({ ok: true, version: publishedVersion.version, id: publishedVersion.id });
}
