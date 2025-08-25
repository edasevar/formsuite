export type FieldType = 'text' | 'email' | 'number' | 'textarea' | 'select' | 'radio' | 'checkbox' | 'file';

export type Condition =
  | { kind: 'equals'; fieldId: string; value: string | number | boolean }
  | { kind: 'notEmpty'; fieldId: string };

export type FieldOption = { label: string; value: string };

export type Field = {
  id: string;
  type: FieldType;
  label: string;
  required?: boolean;
  placeholder?: string;
  options?: FieldOption[]; // for select/radio/checkbox
  showWhen?: Condition[];  // basic conditional show
  pattern?: string;        // regex as string
};

export type FormSchema = {
  title: string;
  description?: string;
  fields: Field[];
};
