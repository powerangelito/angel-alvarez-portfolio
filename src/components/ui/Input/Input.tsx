import { useId } from 'react';
import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

interface InputProps extends ComponentProps<'input'> {
  label: string;
  error?: string;
}

export function Input({ label, error, id, className, required, ...props }: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className="space-y-2">
      <label htmlFor={inputId} className="block text-sm font-medium text-foreground">
        {label}

        {required && <span className="ml-1 text-error">*</span>}
      </label>

      <input
        {...props}
        id={inputId}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : props['aria-describedby']}
        className={cn(
          'w-full rounded-lg border border-input',
          'bg-background px-4 py-3 text-sm text-foreground',
          'placeholder:text-muted-foreground',
          'outline-none transition-colors',
          'focus:border-ring focus:ring-2 focus:ring-ring/20',
          'disabled:cursor-not-allowed disabled:opacity-50',
          error && 'border-error focus:border-error focus:ring-error/20',
          className,
        )}
      />

      {error && (
        <p id={errorId} className="text-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
}
