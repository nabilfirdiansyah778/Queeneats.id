// src/components/SafeImage.jsx
import { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

export default function SafeImage({ src, alt, className = "", fallbackLabel = "Foto Segera Hadir" }) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-stone-100 via-rose-50/60 to-stone-100 text-stone-400 p-4 text-center ${className}`}>
        <div className="w-12 h-12 rounded-full bg-white/80 border border-rose-100 flex items-center justify-center mb-2 shadow-sm">
          <Sparkles size={20} className="text-rose-300" />
        </div>
        <p className="text-[11px] font-medium tracking-wider uppercase text-stone-400">{fallbackLabel}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}