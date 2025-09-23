import { useState } from 'react';

interface CopyableCodeProps {
  value?: string | number | null;
  label?: string;
  className?: string;
  compact?: boolean;
}

export function CopyableCode({ value, label = 'Código', className = '', compact = false }: CopyableCodeProps) {
  const [copied, setCopied] = useState(false);
  const code = value ? String(value) : '...';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (e) {
      console.error('No se pudo copiar', e);
    }
  };

  return (
    <div className={`group relative inline-flex items-stretch overflow-hidden rounded-xl font-mono ${compact ? 'text-xs' : 'text-sm'} ${className}`}>
      <div className="flex items-center gap-2 px-4 py-2 bg-gray-900/70 backdrop-blur border border-white/10 tracking-widest select-all text-emerald-300">
        {label && <span className="text-[10px] font-bold uppercase text-gray-400 tracking-wider">{label}</span>}
        <span>{code}</span>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className="px-3 bg-emerald-600/80 hover:bg-emerald-500 text-white text-xs font-semibold tracking-wide transition flex items-center gap-1 border border-emerald-400/30"
        title="Copiar código"
      >
        {copied ? '✓ Copiado' : 'Copiar'}
      </button>
    </div>
  );
}

export default CopyableCode;
