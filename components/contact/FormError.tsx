import { CircleAlert } from 'lucide-react';
import { site } from '@/content/site';

/** Inline error banner shown when submission fails (data is preserved). */
export function FormError({ message }: { message?: string }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-2xl border border-red-300 bg-red-50 p-4 text-sm text-red-800"
    >
      <CircleAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      <div>
        <p className="font-medium">
          {message ?? 'Something went wrong while sending your enquiry.'}
        </p>
        <p className="mt-1 text-red-700">
          Please try again, or contact us directly at{' '}
          <a href={`tel:${site.contactPhone.replace(/\s/g, '')}`} className="underline">
            {site.contactPhone}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
