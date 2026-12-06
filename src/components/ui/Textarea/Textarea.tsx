import { useId } from 'react';
import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

interface TextareaProps extends ComponentProps<'textarea'> {
  label: string;
  error?: string;
  showCounter?: boolean;
}

export function Textarea({
  label,
  error,
  id,
  className,
  required,
  showCounter = false,
  value,
  maxLength,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const errorId = `${textareaId}-error`;
  const counterId = `${textareaId}-counter`;

  const characterCount = typeof value === 'string' ? value.length : 0;

  const describedBy = [
    props['aria-describedby'],
    error ? errorId : undefined,
    showCounter && maxLength !== undefined ? counterId : undefined,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="space-y-2">
      <label htmlFor={textareaId} className="block text-sm font-medium text-foreground">
        {label}

        {required && <span className="ml-1 text-red-500">*</span>}
      </label>

      <textarea
        {...props}
        id={textareaId}
        value={value}
        maxLength={maxLength}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy || undefined}
        className={cn(
          'min-h-36 w-full resize-y rounded-lg',
          'border border-border bg-background',
          'px-4 py-3 text-sm leading-6 text-foreground',
          'placeholder:text-muted-foreground',
          'outline-none transition-colors',
          'focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20',
          'disabled:cursor-not-allowed disabled:opacity-50',
          error && 'border-red-500 focus:border-red-500 focus:ring-red-500/20',
          className,
        )}
      />

      <div className="flex items-start justify-between gap-4">
        {error && (
          <p id={errorId} className="text-sm text-red-500">
            {error}
          </p>
        )}

        {showCounter && maxLength !== undefined && (
          <span id={counterId} className="ml-auto shrink-0 text-xs text-muted-foreground">
            {characterCount} / {maxLength}
          </span>
        )}
      </div>
    </div>
  );
}
