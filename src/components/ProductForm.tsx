import { useState } from 'react';
import type { FormEvent } from 'react';
import { Alert, Button, Form, Spinner } from 'react-bootstrap';
import ImageUpload from './ImageUpload';
import type { ProductFormValues } from '../mytypes/product';


interface ProductFormProps {
  onSubmit: (values: ProductFormValues) => Promise<void> | void;
  loading?: boolean;
  error?: string;
  initialValues?: { name: string; price: string; image?: string }; 
  requireImage?: boolean;
}

export default function ProductForm({
  onSubmit,
  loading = false,
  error,
  initialValues,
  requireImage = true,
}: ProductFormProps) {
  const [name, setName] = useState(initialValues?.name ?? '');
  const [price, setPrice] = useState(initialValues?.price ?? '');
  const [image, setImage] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const result: Record<string, string> = {};
    if (!name.trim()) result.name = 'Product name is required';
    if (!price.trim()) result.price = 'Product price is required';
    else if (Number.isNaN(Number(price)) || Number(price) <= 0) result.price = 'Enter a valid price';
    if (requireImage && !image) result.image = 'Please choose an image';
    return result;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    await onSubmit({ name: name.trim(), price: price.trim(), image });
  };

  const clearError = (field: string) => setErrors((prev) => ({ ...prev, [field]: '' }));

  return (
    <Form noValidate onSubmit={handleSubmit} className="product-form">
      <div className="product-form__fields">
        <div>
          <Form.Group className="product-form__group">
            <Form.Label>Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter the product name"
              value={name}
              isInvalid={!!errors.name}
              onChange={(e) => {
                setName(e.target.value);
                clearError('name');
              }}
            />
            <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="product-form__group">
            <Form.Label>Price</Form.Label>
            <Form.Control
              type="number"
              min="0"
              step="any"
              placeholder="Enter the product price"
              value={price}
              isInvalid={!!errors.price}
              onChange={(e) => {
                setPrice(e.target.value);
                clearError('price');
              }}
            />
            <Form.Control.Feedback type="invalid">{errors.price}</Form.Control.Feedback>
          </Form.Group>
        </div>

        <div>
          <Form.Label className="form-label">Image</Form.Label>
          <ImageUpload
            className="image-upload--large"
            iconSize={120}
            initialPreview={initialValues?.image}
            error={errors.image}
            onChange={(file) => {
              setImage(file);
              clearError('image');
            }}
          />
        </div>
      </div>

      {error && (
        <Alert variant="danger" className="py-2 mt-4 mb-0">
          {error}
        </Alert>
      )}

      <div className="product-form__actions">
        <Button type="submit" className="product-form__submit" disabled={loading}>
          {loading ? <Spinner animation="border" /> : 'Save'}
        </Button>
      </div>
    </Form>
  );
}