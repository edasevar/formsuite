import { prisma } from '@/lib/prisma';
import { Editor } from './Editor';
import { DnDBuilder } from './DnDBuilder';

export default async function Builder({ params }: { params: { id: string } }) {
  const form = await prisma.form.findUnique({
    where: { id: params.id },
    include: { versions: { where: { isDraft: true }, orderBy: { version: 'desc' }, take: 1 } },
  });
  if (!form) return <div>Not found</div>;
  const schema = (form.versions[0]?.schema ?? { title: form.name, fields: [] }) as any;

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-semibold">Builder: {form.name}</h1>
      <p className="text-gray-600 mb-4">Drag fields from the palette, edit labels, or edit JSON directly. Publish when ready.</p>
      <div className="grid gap-8">
        <section>
          <h2 className="text-lg font-medium mb-2">Drag & Drop Builder</h2>
          <DnDBuilder formId={form.id} initialSchema={schema} />
        </section>
        <section>
          <h2 className="text-lg font-medium mb-2">Advanced JSON Editor</h2>
          <Editor formId={form.id} initialSchema={schema} />
        </section>
      </div>
    </div>
  );
}
