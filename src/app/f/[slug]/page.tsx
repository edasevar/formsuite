import { prisma } from '@/lib/prisma';
import { FormRenderer } from '@/components/FormRenderer';

export default async function FormPage({ params }: { params: { slug: string } }) {
  const form = await prisma.form.findUnique({ where: { slug: params.slug }, include: { versions: { where: { isDraft: false }, orderBy: { version: 'desc' }, take: 1 } } });
  if (!form) return <div>Form not found</div>;
  const schema = (form.versions[0]?.schema ?? { title: form.name, fields: [] }) as any;

  async function submit(formData: Record<string, any>) {
    'use server';
    if (!form) {
      throw new Error('Form not found');
    }
    await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/forms/${form.id}/submit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ answers: formData }),
    });
  }

  return <div className="max-w-2xl mx-auto p-6"><FormRenderer schema={schema} onSubmit={submit} /></div>;
}
