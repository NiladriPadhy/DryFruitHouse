import { cn } from '@/lib/utils';
import { Container } from './Container';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  /** Render without the inner Container (for full-bleed sections). */
  bleed?: boolean;
  /** Background tone. */
  tone?: 'cream' | 'sand' | 'espresso';
}

const toneClasses: Record<NonNullable<SectionProps['tone']>, string> = {
  cream: 'bg-cream text-bark',
  sand: 'bg-sand text-bark',
  espresso: 'bg-espresso text-cream',
};

/** Semantic page section with consistent vertical rhythm and optional tone. */
export function Section({
  className,
  children,
  bleed = false,
  tone = 'cream',
  ...props
}: SectionProps) {
  return (
    <section className={cn('section-py', toneClasses[tone], className)} {...props}>
      {bleed ? children : <Container>{children}</Container>}
    </section>
  );
}
