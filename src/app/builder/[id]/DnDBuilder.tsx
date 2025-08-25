'use client';
import { useMemo, useState } from 'react';
import { DndContext, closestCenter } from '@dnd-kit/core';
import { SortableContext, verticalListSortingStrategy, arrayMove, useSortable } from '@dnd-kit/sortable';
import { useSensor, useSensors, PointerSensor } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';

type FieldType = 'text' | 'email' | 'number' | 'textarea' | 'select' | 'radio' | 'checkbox';

type Field = {
	id: string;
	type: FieldType;
	label: string;
	required?: boolean;
	options?: { label: string; value: string }[];
};

function SortableItem({ field, onChange, onDelete }: { field: Field; onChange: (f: Field) => void; onDelete: () => void }) {
	const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: field.id });
	const style = {
		transform: CSS.Transform.toString(transform),
		transition,
	};

	return (
		<div ref={setNodeRef} style={style} className="border rounded p-3 grid gap-2">
			<div className="flex items-center gap-2">
				<span className="cursor-move select-none" {...attributes} {...listeners}>↕</span>
				<input
					className="border px-2 py-1 rounded w-full"
					value={field.label}
					aria-label="Field label"
					title="Field label"
					onChange={e => onChange({ ...field, label: e.currentTarget.value })}
				/>
				<select
					className="border px-2 py-1 rounded"
					value={field.type}
					aria-label="Field type"
					title="Field type"
					onChange={e => onChange({ ...field, type: e.currentTarget.value as FieldType })}
				>
					{([ 'text', 'email', 'number', 'textarea', 'select', 'radio', 'checkbox' ] as FieldType[]).map(t => <option key={t} value={t}>{t}</option>)}
				</select>
				<label className="inline-flex items-center gap-1 text-sm">
					<input type="checkbox" checked={!!field.required} onChange={e => onChange({ ...field, required: e.currentTarget.checked })} />
					required
				</label>
				<button className="text-red-600 text-sm" onClick={onDelete}>Delete</button>
			</div>
		</div>
	);
}

export function DnDBuilder({ formId, initialSchema }: { formId: string; initialSchema: any }) {
	const sensors = useSensors(useSensor(PointerSensor));
	const initialFields: Field[] = useMemo(() => {
		const raw: any = initialSchema ?? { fields: [] };
		return Array.isArray(raw.fields) ? raw.fields : [];
	}, [ initialSchema ]);
	const [ fields, setFields ] = useState<Field[]>(initialFields);
	const [ status, setStatus ] = useState<string>('');

	const addField = (type: FieldType) => {
		const id = `fld_${ Date.now() }_${ Math.random().toString(36).substring(2, 6) }`;
		const label = type.charAt(0).toUpperCase() + type.slice(1);
		setFields(prev => [ ...prev, { id, type, label } ]);
	};

	async function save() {
		setStatus('Saving...');
		const schema = { title: initialSchema?.title ?? 'Untitled form', fields };
		const res = await fetch(`/api/forms/${ formId }/schema`, {
			method: 'PUT',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ schema }),
		});
		setStatus(res.ok ? 'Saved' : 'Save failed');
	}

	async function publish() {
		setStatus('Publishing...');
		const res = await fetch(`/api/forms/${ formId }/publish`, { method: 'POST' });
		setStatus(res.ok ? 'Published' : 'Publish failed');
	}

	return (
		<div className="grid gap-3">
			<div className="flex items-center gap-2">
				<button onClick={save} className="bg-black text-white px-3 py-1 rounded">Save</button>
				<button onClick={publish} className="bg-blue-600 text-white px-3 py-1 rounded">Publish</button>
				<span className="text-sm text-gray-600">{status}</span>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-4 gap-4">
				<div className="md:col-span-1 border rounded p-3">
					<h3 className="font-medium mb-2">Palette</h3>
					<div className="grid gap-2">
						{([ 'text', 'email', 'number', 'textarea', 'select', 'radio', 'checkbox' ] as FieldType[]).map(t => (
							<button key={t} onClick={() => addField(t)} className="border px-2 py-1 rounded hover:bg-gray-50 text-left">
								+ {t}
							</button>
						))}
					</div>
				</div>

				<div className="md:col-span-3 border rounded p-3">
					<h3 className="font-medium mb-2">Canvas</h3>
					<DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={({ active, over }) => {
						if (!over || active.id === over.id) return;
						const oldIndex = fields.findIndex(f => f.id === String(active.id));
						const newIndex = fields.findIndex(f => f.id === String(over.id));
						if (oldIndex >= 0 && newIndex >= 0) setFields(arrayMove(fields, oldIndex, newIndex));
					}}>
						<SortableContext items={fields.map(f => f.id)} strategy={verticalListSortingStrategy}>
							<div className="grid gap-3">
								{fields.map(f => (
									<SortableItem
										key={f.id}
										field={f}
										onChange={(nf) => setFields(prev => prev.map(x => x.id === nf.id ? nf : x))}
										onDelete={() => setFields(prev => prev.filter(x => x.id !== f.id))}
									/>
								))}
								{fields.length === 0 && <div className="text-gray-500 text-sm">Add fields from the palette.</div>}
							</div>
						</SortableContext>
					</DndContext>
				</div>
			</div>
		</div>
	);
}
