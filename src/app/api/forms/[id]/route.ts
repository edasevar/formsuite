import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(_: NextRequest, { params }: { params: { id: string } }) {
  const form = await prisma.form.findUnique({
    where: { id: params.id },
    include: { versions: { orderBy: { version: 'desc' } } },
  });
  if (!form) return new NextResponse('Not found', { status: 404 });
  return NextResponse.json(form);
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const body = await req.json();
  const { name, published } = body;
  const form = await prisma.form.update({
    where: { id: params.id },
    data: { name, published },
  });
  return NextResponse.json(form);
}
