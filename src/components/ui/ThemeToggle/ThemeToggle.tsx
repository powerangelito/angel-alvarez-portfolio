import { useEffect, useId, useRef, useState } from 'react';
import { Check, Monitor, Moon, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { useTheme } from '@/hooks/useTheme';
import { cn } from '@/lib/utils';

import type { Theme } from '@/types/theme';

const themeOptions = [
  {
    value: 'light',
    labelKey: 'theme.light',
    icon: Sun,
  },
  {
    value: 'dark',
    labelKey: 'theme.dark',
    icon: Moon,
  },
  {
    value: 'system',
    labelKey: 'theme.system',
    icon: Monitor,
  },
] as const;

const themeIcons = {
  light: Sun,
  dark: Moon,
  system: Monitor,
};

export function ThemeToggle() {
  const { t } = useTranslation('common');
  const { theme, setTheme } = useTheme();

  const [isOpen, setIsOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const panelId = useId();

  const ThemeIcon = themeIcons[theme];

  const selectedThemeLabel = t(`theme.${theme}`);

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  function handleThemeChange(nextTheme: Theme) {
    setTheme(nextTheme);
    setIsOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <div
      ref={containerRef}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(false);
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-label={`${t('theme.change')}. ${t('theme.current', {
          theme: selectedThemeLabel,
        })}`}
        aria-expanded={isOpen}
        aria-controls={panelId}
        title={t('theme.change')}
        onClick={() => setIsOpen((current) => !current)}
        className="
          inline-flex
          h-10
          w-10
          items-center
          justify-center
          rounded-lg
          border
          border-border
          bg-background
          text-foreground
          transition-colors
          hover:bg-muted
          focus-visible:outline-2
          focus-visible:outline-offset-2
          focus-visible:outline-ring
        "
      >
        <ThemeIcon size={20} aria-hidden="true" />
      </button>

      <div
        id={panelId}
        hidden={!isOpen}
        role="group"
        aria-label={t('theme.select')}
        className="
          absolute
          right-0
          top-full
          z-50
          mt-3
          w-48
          rounded-xl
          border
          border-border
          bg-card
          p-2
          shadow-xl
        "
      >
        <div className="mb-2 border-b border-border px-3 py-2">
          <p className="text-sm font-semibold text-card-foreground">
            {t('theme.title')}
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            {t('theme.select')}
          </p>
        </div>

        {themeOptions.map((option) => {
          const Icon = option.icon;
          const isSelected = theme === option.value;

          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleThemeChange(option.value)}
              className={cn(
                'flex w-full items-center gap-3 rounded-lg px-3 py-2.5',
                'text-left text-sm transition-colors',
                'focus-visible:outline-2 focus-visible:outline-ring',
                isSelected
                  ? 'bg-muted font-medium text-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              <Icon size={18} aria-hidden="true" />

              <span className="flex-1">
                {t(option.labelKey)}
              </span>

              {isSelected && <Check size={16} className="text-primary" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
