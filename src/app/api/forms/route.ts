import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { ownerId, name, slug, schema } = body;

  const form = await prisma.form.create({
    data: {
      ownerId,
      name,
      slug,
      versions: {
        create: { version: 1, schema, isDraft: true },
      },
    },
    include: { versions: true },
  });

  return NextResponse.json(form);
}

export async function GET() {
  const forms = await prisma.form.findMany({ orderBy: { createdAt: 'desc' } });
  return NextResponse.json(forms);
}
