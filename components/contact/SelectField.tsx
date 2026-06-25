import { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Option {
  value: string;
  label: string;
}

interface SelectFieldProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  name: string;
  options: Option[];
  error?: string;
  required?: boolean;
  placeholder?: string;
}

/**
 * Accessible labelled native select with inline error messaging. Used for the
 * subject and preferred-branch fields on the contact form.
 */
export const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(
  function SelectField(
    { label, name, options, error, required, placeholder, className, ...props },
    ref,
  ) {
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

        <div className="relative">
          <select
            id={name}
            name={name}
            ref={ref}
            aria-invalid={!!error}
            aria-describedby={describedBy}
            defaultValue=""
            className={cn(
              'w-full appearance-none rounded-2xl border bg-cream px-4 py-3 pr-10 text-sm text-espresso transition-colors focus:outline-none',
              error ? 'border-red-500/70 focus:border-red-500' : 'border-clay focus:border-gold',
            )}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-walnut"
            aria-hidden="true"
          />
        </div>

        {error && (
          <p id={`${name}-error`} role="alert" className="mt-1.5 text-sm text-red-600">
            {error}
          </p>
        )}
      </div>
    );
  },
);
