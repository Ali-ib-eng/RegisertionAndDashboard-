export type FieldType = 'text' | 'email' | 'password' | 'file';
export interface FieldConfig {
  name: string;
  type: FieldType;
  placeholder?: string;
  required?: boolean;
  minLength?: number;
  matchWith?: string;
}
export interface FieldGroup {
  label: string;
  fields: FieldConfig[];
}
export type FormValues = Record<string, string | File | null>;