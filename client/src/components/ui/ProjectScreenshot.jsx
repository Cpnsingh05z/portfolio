import { useState } from 'react';
import { ImageOff } from 'lucide-react';

/**
 * Renders an actual project screenshot when available, falling back cleanly
 * to a branded dark placeholder without substituting fake or stock images.
 */
export default function ProjectScreenshot({
  src,
  alt,
  projectNumber,
  placeholderHint,
  className = '',
  imgClassName = '',
}) {
  const [failedSrc, setFailedSrc] = useState(null);
  const hasError = !src || failedSrc === src;

  if (hasError) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center gap-2.5 px-4 text-center bg-gradient-to-br from-[#07132b] via-[#0a0f1e] to-[#130d2c] ${className}`}
      >
        <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400/80">
          <ImageOff size={20} />
        </div>
        <div className="space-y-1">
          <p className="text-slate-300 text-xs font-semibold tracking-wide">
            {projectNumber ? `Project ${projectNumber} Screenshot` : 'Screenshot Placeholder'}
          </p>
          <p className="text-slate-500 text-[11px] max-w-[230px] leading-relaxed">
            {placeholderHint || 'Awaiting uploaded project screenshot'}
          </p>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailedSrc(src)}
      className={`w-full h-full object-cover object-top ${imgClassName}`}
    />
  );
}
