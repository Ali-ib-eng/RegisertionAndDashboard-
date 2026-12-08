import { useCallback, useState } from 'react';
import type { FormEvent } from 'react';
import { Alert, Button, Col, Form, Row, Spinner } from 'react-bootstrap';
import ImageUpload from './ImageUpload';
import type { FieldConfig, FieldGroup, FormValues } from '../mytypes/form';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const buildInitialValues = (groups: FieldGroup[]): FormValues => {
  const values: FormValues = {};
  groups.forEach((group) =>
    group.fields.forEach((field) => {
      values[field.name] = field.type === 'file' ? null : '';
    }),
  );
  return values;
};

const validateField = (field: FieldConfig, values: FormValues): string => {
  const value = values[field.name];

  if (field.type === 'file') {
    return field.required && !value ? 'Please choose an image' : '';
  }

  const text = typeof value === 'string' ? value : '';
  if (field.required && !text.trim()) return 'This field is required';
  if (!text) return '';
  if (field.type === 'email' && !EMAIL_REGEX.test(text)) return 'Enter a valid email';
  if (field.minLength && text.length < field.minLength) {
    return `Must be at least ${field.minLength} characters`;
  }
  if (field.matchWith && text !== values[field.matchWith]) return 'Values do not match';
  return '';
};

interface DynamicFormProps {
  groups: FieldGroup[];
  submitText: string;
  onSubmit: (values: FormValues) => Promise<void> | void;
  loading?: boolean;
  error?: string;
  className?: string;
}

export default function DynamicForm({
  groups,
  submitText,
  onSubmit,
  loading = false,
  error,
  className = '',
}: DynamicFormProps) {
  const [values, setValues] = useState<FormValues>(() => buildInitialValues(groups));
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = useCallback((name: string, value: string | File | null) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors: Record<string, string> = {};
    groups.forEach((group) =>
      group.fields.forEach((field) => {
        const message = validateField(field, values);
        if (message) newErrors[field.name] = message;
      }),
    );

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    await onSubmit(values);
  };

  return (
    <Form noValidate onSubmit={handleSubmit} className={`dynamic-form ${className}`}>
      {groups.map((group) => (
        <Form.Group key={group.label} className="dynamic-form__group">
          <Form.Label>{group.label}</Form.Label>

          <Row className="gx-4">
            {group.fields.map((field) => (
              <Col key={field.name}>
                {field.type === 'file' ? (
                  <ImageUpload
                    onChange={(file) => handleChange(field.name, file)}
                    error={errors[field.name]}
                  />
                ) : (
                  <>
                    <Form.Control
                      type={field.type}
                      name={field.name}
                      placeholder={field.placeholder}
                      value={values[field.name] as string}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                      isInvalid={!!errors[field.name]}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors[field.name]}
                    </Form.Control.Feedback>
                  </>
                )}
              </Col>
            ))}
          </Row>
        </Form.Group>
      ))}

      {error && (
        <Alert variant="danger" className="py-2 mb-0 mt-3">
          {error}
        </Alert>
      )}

      <Button type="submit" className="dynamic-form__submit" disabled={loading}>
        {loading ? <Spinner animation="border" size="sm" /> : submitText}
      </Button>
    </Form>
  );
}