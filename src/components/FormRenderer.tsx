'use client';
import { FormSchema, Field } from '@/lib/formTypes';
import { useState } from 'react';

export function FormRenderer({ schema, onSubmit }: { schema: FormSchema; onSubmit: (answers: Record<string, any>) => void }) {
  const [ values, setValues ] = useState<Record<string, any>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  const shouldShow = (field: Field) =>
    !field.showWhen || field.showWhen.every(cond => {
      const v = values[cond.fieldId];
      if (cond.kind === 'equals') return v === cond.value;
      if (cond.kind === 'notEmpty') return v != null && String(v).trim() !== '';
      return true;
    });

  const set = (id: string, v: any) => setValues(prev => ({ ...prev, [id]: v }));

  const validate = () => {
    const errs: Record<string, string> = {};
    for (const f of schema.fields) {
      if (!shouldShow(f)) continue;
      const v = values[ f.id ];
      if (f.required) {
        const isEmpty = v == null || (Array.isArray(v) ? v.length === 0 : String(v).trim() === '');
        if (isEmpty) {
          errs[ f.id ] = 'Required';
          continue;
        }
      }
      if (v != null && String(v) !== '') {
        if (f.type === 'email') {
        const ok = /.+@.+\\..+/.test(String(v));
        if (!ok) errs[ f.id ] = 'Invalid email';
      }
      if (f.type === 'number') {
        if (isNaN(Number(v))) errs[ f.id ] = 'Must be a number';
      }
      if (f.pattern) {
        try { const re = new RegExp(f.pattern); if (!re.test(String(v))) errs[ f.id ] = 'Invalid format'; } catch { }
      }
    }
  }
  setErrors(errs);
  return Object.keys(errs).length === 0;
};

return (
  <form onSubmit={e => { e.preventDefault(); if (validate()) onSubmit(values); }} className="space-y-4">    
  <h1 className="text-2xl font-semibold">{schema.title}</h1>
      {schema.description && <p className="text-gray-600">{schema.description}</p>}
      {schema.fields.map(f => shouldShow(f) && (
        <div key={f.id} className="space-y-1">
          <label className="block font-medium">{f.label}{f.required && ' *'}</label>
          {f.type === 'text' || f.type === 'email' || f.type === 'number' ? (
            <input
              type={f.type === 'number' ? 'number' : f.type}
              placeholder={f.placeholder}
              className="border rounded px-3 py-2 w-full"
              onChange={e => set(f.id, e.currentTarget.value)}
            />
          ) : f.type === 'textarea' ? (
            <textarea
              className="border rounded px-3 py-2 w-full"
              onChange={e => set(f.id, e.currentTarget.value)}
              placeholder={f.placeholder}
              aria-label={f.label}
              title={f.label}
            />
          ) : f.type === 'select' ? (
            <select
              className="border rounded px-3 py-2 w-full"
              onChange={e => set(f.id, e.currentTarget.value)}
              aria-label={f.label}
              title={f.label}
            >
              <option value="">Select...</option>
              {f.options?.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          ) : f.type === 'radio' ? (
            <div className="flex flex-col gap-1">
              {f.options?.map(o => (
                <label key={o.value} className="inline-flex items-center gap-2">
                  <input type="radio" name={f.id} value={o.value} onChange={e => set(f.id, e.currentTarget.value)} />
                  {o.label}
                </label>
              ))}
            </div>
          ) : f.type === 'checkbox' ? (
            <div className="flex flex-col gap-1">
              {f.options?.map(o => (
                <label key={o.value} className="inline-flex items-center gap-2">
                  <input type="checkbox" onChange={e => {
                    const prev: string[] = values[f.id] || [];
                    set(f.id, e.currentTarget.checked ? [...prev, o.value] : prev.filter(v => v !== o.value));
                  }} />
                  {o.label}
                </label>
              ))}
            </div>
          ) : null}
          {errors[f.id] && <p className="text-sm text-red-600">{errors[f.id]}</p>}
        </div>
      ))}
      <button type="submit" className="bg-black text-white px-4 py-2 rounded">Submit</button>
    </form>
  );
}
