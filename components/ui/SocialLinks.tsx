import { site } from '@/content/site';
import { cn } from '@/lib/utils';

/** Minimal inline brand glyphs (lucide removed brand icons in 1.x). */
const glyphs: Record<string, React.ReactNode> = {
  instagram: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  facebook: (
    <path d="M15 8.5h-2a1 1 0 0 0-1 1V12h3l-.5 3H12v7H9v-7H7v-3h2V9a4 4 0 0 1 4-4h2z" />
  ),
  whatsapp: (
    <path d="M20 11.5a8 8 0 0 1-11.9 7L4 20l1.6-4A8 8 0 1 1 20 11.5zM9 8.4c-.2 0-.5.1-.7.4-.3.3-.9.9-.9 2.1s.9 2.4 1 2.6c.1.2 1.7 2.8 4.3 3.7 2.1.8 2.6.6 3 .6.5-.1 1.4-.6 1.6-1.2.2-.6.2-1 .1-1.2 0-.1-.2-.2-.5-.3l-1.6-.8c-.2-.1-.4-.1-.6.1l-.6.8c-.1.2-.3.2-.5.1-.7-.3-1.4-.6-2.3-1.6-.3-.4-.1-.6 0-.8l.4-.5c.1-.2.1-.3 0-.5l-.7-1.7c-.2-.4-.4-.4-.6-.4z" />
  ),
};

interface SocialLinksProps {
  className?: string;
}

/** Renders the brand's social links with accessible labels. */
export function SocialLinks({ className }: SocialLinksProps) {
  return (
    <ul className={cn('flex items-center gap-3', className)}>
      {site.social.map((link) => (
        <li key={link.platform}>
          <a
            href={link.href}
            aria-label={link.label}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-current/20 transition-colors hover:bg-gold/15 hover:text-amber"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              {glyphs[link.platform] ?? glyphs.instagram}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
