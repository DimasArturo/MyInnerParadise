import { LucideIcon } from 'lucide-react';

interface IconProps {
    iconNode?: LucideIcon | null;
    className?: string;
}

export function Icon({ iconNode: IconComponent, className }: IconProps) {
    if (!IconComponent) {
        return null;
    }

    return <IconComponent className={className} />;
}

/* ---------- Componentes UI pequeños ---------- */
export function Stars({ value }: { value: number }) {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  const items = Array.from({ length: 5 }, (_, i) => {
    if (i < full) return 'full';
    if (i === full && half) return 'half';
    return 'empty';
  });
  return (
    <div className="flex items-center">
      {items.map((t, i) => (
        <span key={i} className="mr-0.5">
          {t === 'full' ? <StarFull /> : t === 'half' ? <StarHalf /> : <StarEmpty />}
        </span>
      ))}
    </div>
  );
}

export function StarFull() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-yellow-500/90">
      <path d="M12 .587l3.668 7.568L24 9.748l-6 5.85 1.417 8.26L12 19.771l-7.417 4.087L6 15.598 0 9.748l8.332-1.593z" />
    </svg>
  );
}
export function StarHalf() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" className="text-yellow-500/90">
      <defs>
        <linearGradient id="half">
          <stop offset="50%" stopColor="currentColor" />
          <stop offset="50%" stopColor="transparent" />
        </linearGradient>
      </defs>
      <path d="M12 .587l3.668 7.568L24 9.748l-6 5.85 1.417 8.26L12 19.771l-7.417 4.087L6 15.598 0 9.748l8.332-1.593z" fill="url(#half)" stroke="currentColor" />
    </svg>
  );
}
export function StarEmpty() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" className="text-yellow-500/60">
      <path d="M12 .587l3.668 7.568L24 9.748l-6 5.85 1.417 8.26L12 19.771l-7.417 4.087L6 15.598 0 9.748l8.332-1.593z" fill="none" stroke="currentColor" />
    </svg>
  );
}

export function ShieldIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" className="text-[#ffffff] dark:text-[#EDEDEC]">
      <path fill="currentColor" d="M12 2l7 3v6c0 5-3.5 9.74-7 11-3.5-1.26-7-6-7-11V5l7-3z" />
    </svg>
  );
}
export function TicketIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" className="text-[#ffffff] dark:text-[#EDEDEC]">
      <path fill="currentColor" d="M3 7h18v4a2 2 0 1 0 0 2v4H3v-4a2 2 0 1 0 0-2V7zm5 2v6h2V9H8zm6 0v6h2V9h-2z" />
    </svg>
  );
}
export function SupportIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" className="text-[#ffffff] dark:text-[#EDEDEC]">
      <path fill="currentColor" d="M12 2a8 8 0 0 0-8 8v3a3 3 0 0 0 3 3h1v-6H5a7 7 0 0 1 14 0h-3v6h1a3 3 0 0 0 3-3v-3a8 8 0 0 0-8-8zM8 20h8v2H8z" />
    </svg>
  );
}
