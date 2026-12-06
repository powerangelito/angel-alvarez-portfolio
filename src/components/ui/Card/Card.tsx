import type { PropsWithChildren } from 'react';
import { cn } from '../../../lib/utils';

interface CardProps extends PropsWithChildren {
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-lg transition-all duration-300 hover:border-primary',
        className,
      )}
    >
      {children}
    </div>
  );
}
