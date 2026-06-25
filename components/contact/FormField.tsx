import { forwardRef } from 'react';
import { cn } from '@/lib/utils';

interface BaseProps {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
}

const fieldClasses = (hasError: boolean) =>
  cn(
    'w-full rounded-2xl border bg-cream px-4 py-3 text-sm text-espresso placeholder:text-walnut/60 transition-colors focus:outline-none',
    hasError
      ? 'border-red-500/70 focus:border-red-500'
      : 'border-clay focus:border-gold',
  );

type InputProps = BaseProps &
  React.InputHTMLAttributes<HTMLInputElement> & { as?: 'input' };
type TextareaProps = BaseProps &
  React.TextareaHTMLAttributes<HTMLTextAreaElement> & { as: 'textarea' };

/** Accessible labelled input/textarea with inline error messaging. */
export const FormField = forwardRef<
  HTMLInputElement | HTMLTextAreaElement,
  InputProps | TextareaProps
>(function FormField({ label, name, error, required, as = 'input', className, ...props }, ref) {
  const describedBy = error ? `${name}-error` : undefined;

  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-espresso">
        {label}
        {required && (
          <span className="text-red-600" aria-hidden="true">
            {' '}
            *
          </span>
        )}
      </label>

      {as === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          ref={ref as React.Ref<HTMLTextAreaElement>}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          rows={5}
          className={fieldClasses(!!error)}
          {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={name}
          name={name}
          ref={ref as React.Ref<HTMLInputElement>}
          aria-invalid={!!error}
          aria-describedby={describedBy}
          className={fieldClasses(!!error)}
          {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
        />
      )}

      {error && (
        <p id={`${name}-error`} role="alert" className="mt-1.5 text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
});
