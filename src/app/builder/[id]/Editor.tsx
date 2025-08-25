'use client';
import { useState } from 'react';

// Purpose: Minimal client editor to edit schema JSON and Save/Publish via API.
export function Editor({ formId, initialSchema }: { formId: string; initialSchema: any }) {
  const [text, setText] = useState<string>(JSON.stringify(initialSchema, null, 2));
  const [status, setStatus] = useState<string>('');

  const parseSchema = () => {
    try {
      return JSON.parse(text);
    } catch {
      return null;
    }
  };

  async function save() {
    const schema = parseSchema();
    if (!schema) {
      setStatus('Invalid JSON');
      return;
    }
    setStatus('Saving...');
    const res = await fetch(`/api/forms/${formId}/schema`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ schema }),
    });
    setStatus(res.ok ? 'Saved' : 'Save failed');
  }

  async function publish() {
    setStatus('Publishing...');
    const res = await fetch(`/api/forms/${formId}/publish`, { method: 'POST' });
    setStatus(res.ok ? 'Published' : 'Publish failed');
  }

  return (
    <div className="grid gap-3">
      <div className="flex items-center gap-2">
        <button onClick={save} className="bg-black text-white px-3 py-1 rounded">Save</button>
        <button onClick={publish} className="bg-blue-600 text-white px-3 py-1 rounded">Publish</button>
        <span className="text-sm text-gray-600">{status}</span>
      </div>
      <label htmlFor="schema-editor" className="text-sm font-medium">Schema JSON</label>
      <textarea
        id="schema-editor"
        className="border rounded p-3 font-mono text-sm min-h-[320px]"
        value={text}
        onChange={(e) => setText(e.currentTarget.value)}
      />
    </div>
  );
}
