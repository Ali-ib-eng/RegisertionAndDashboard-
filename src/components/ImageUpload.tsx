import { useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { CloudArrowUp } from 'react-bootstrap-icons';
import SafeImage from './SafeImage';

interface ImageUploadProps {
  onChange: (file: File | null) => void;
  initialPreview?: string;
  error?: string;
  className?: string;
  iconSize?: number;
}

export default function ImageUpload({
  onChange,
  initialPreview,
  error,
  className = '',
  iconSize = 40,
}: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(initialPreview ?? null);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (!file) return;

    onChange(file);
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  return (
    <>
      <button
        type="button"
        className={`image-upload ${className} ${error ? 'is-invalid' : ''}`}
        onClick={() => inputRef.current?.click()}
        aria-label="Upload image"
      >
        {preview ? (
          <SafeImage src={preview} alt="Preview" className="image-upload__preview" />
        ) : (
          <CloudArrowUp size={iconSize} className="image-upload__icon" />
        )}
      </button>

      <input ref={inputRef} type="file" accept="image/*" hidden onChange={handleChange} />
      {error && <div className="invalid-feedback d-block">{error}</div>}
    </>
  );
}