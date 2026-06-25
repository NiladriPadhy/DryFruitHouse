import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  tone?: 'gold' | 'olive' | 'cream';
}

const tones = {
  gold: 'bg-gold/15 text-amber border-gold/30',
  olive: 'bg-olive/12 text-olive border-olive/25',
  cream: 'bg-cream/80 text-walnut border-clay',
};

/** Small uppercase eyebrow / label pill. */
export function Badge({ children, className, tone = 'gold' }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
