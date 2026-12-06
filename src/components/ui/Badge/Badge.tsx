import type { PropsWithChildren } from 'react';
import { cn } from '../../../lib/utils';

interface BadgeProps extends PropsWithChildren {
  className?: string;
}

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-card-foreground transition-colors hover:border-primary',
        className,
      )}
    >
      {children}
    </span>
  );
}
