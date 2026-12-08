import { useState } from 'react';
import defaultImage from '../assets/myphone.png';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
}

export default function SafeImage({ src, alt, className }: SafeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const finalSrc = src && src !== failedSrc ? src : defaultImage;
  //console.log(defaultImage);
  return (
    <img
      src={finalSrc}
      alt={alt}
      className={className}
      onError={() => src && setFailedSrc(src)}
    />
  );
}