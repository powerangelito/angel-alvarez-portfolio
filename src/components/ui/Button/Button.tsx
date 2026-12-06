import type { ButtonHTMLAttributes } from 'react';
import { cn } from '../../../lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
}

export function Button({ variant = 'primary', className, children, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'rounded-xl px-6 py-3 font-medium transition-all duration-300',

        variant === 'primary' && 'bg-primary text-primary-foreground hover:bg-primary-hover',

        variant === 'secondary' &&
          'border border-border bg-transparent text-foreground hover:border-primary hover:bg-muted',

        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
