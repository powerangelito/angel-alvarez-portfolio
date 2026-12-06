import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { useLanguage } from '@/hooks/useLanguage';
import { cn } from '@/lib/utils';

import type { Language } from '@/types/language';

interface LanguageToggleProps {
  className?: string;
}

export function LanguageToggle({ className }: LanguageToggleProps) {
  const { t } = useTranslation('common');

  const { language, languages, currentLanguage, changeLanguage, isReady } = useLanguage();

  const [isOpen, setIsOpen] = useState(false);
  const [isChanging, setIsChanging] = useState(false);
  const [hasError, setHasError] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const panelId = useId();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();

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

  async function handleLanguageChange(nextLanguage: Language) {
    if (isChanging) {
      return;
    }

    setHasError(false);

    if (nextLanguage === language) {
      setIsOpen(false);

      triggerRef.current?.focus();

      return;
    }

    setIsChanging(true);

    try {
      await changeLanguage(nextLanguage);

      setIsOpen(false);

      triggerRef.current?.focus();
    } catch {
      setHasError(true);
    } finally {
      setIsChanging(false);
    }
  }

  return (
    <div
      ref={containerRef}
      className={cn('relative shrink-0', className)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsOpen(false);
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        disabled={!isReady}
        aria-label={`${t('language.change')}. ${t('language.current', {
          language: currentLanguage.nativeLabel,
        })}`}
        aria-expanded={isOpen}
        aria-controls={panelId}
        title={t('language.change')}
        className={cn(
          'inline-flex h-10 items-center justify-center gap-1.5',
          'rounded-lg border border-border bg-background px-2.5',
          'text-sm font-medium text-foreground',
          'transition-colors duration-200',
          'hover:bg-muted',
          'focus-visible:outline-2 focus-visible:outline-offset-2',
          'focus-visible:outline-ring',
          'disabled:cursor-not-allowed disabled:opacity-50',
        )}
        onClick={() => {
          setHasError(false);
          setIsOpen((previous) => !previous);
        }}
      >
        <Globe size={18} aria-hidden="true" />

        <span className="uppercase">{language}</span>

        <ChevronDown
          size={14}
          aria-hidden="true"
          className={cn(
            'hidden transition-transform duration-200 sm:block',
            'motion-reduce:transition-none',
            isOpen && 'rotate-180',
          )}
        />
      </button>

      <div
        id={panelId}
        hidden={!isOpen}
        role="group"
        aria-label={t('language.select')}
        aria-busy={isChanging}
        className={cn(
          'absolute right-0 top-full z-50 mt-3 w-52',
          'rounded-xl border border-border bg-card p-2 shadow-xl',
        )}
      >
        <div className="px-3 pb-3 pt-2">
          <p className="text-sm font-semibold text-card-foreground">{t('language.title')}</p>

          <p className="mt-1 text-xs text-muted-foreground">{t('language.select')}</p>
        </div>

        <div className="mb-2 border-t border-border" />

        <div className="space-y-1">
          {languages.map((option) => {
            const isSelected = language === option.code;

            return (
              <button
                key={option.code}
                type="button"
                aria-pressed={isSelected}
                aria-disabled={isChanging}
                onClick={() => void handleLanguageChange(option.code)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-lg px-3 py-2.5',
                  'text-left text-sm transition-colors duration-200',
                  'focus-visible:outline-2 focus-visible:outline-ring',
                  'aria-disabled:cursor-wait aria-disabled:opacity-50',
                  isSelected
                    ? 'bg-muted font-medium text-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground',
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'inline-flex h-7 w-8 shrink-0 items-center justify-center',
                    'rounded-md border border-border',
                    'text-xs font-semibold uppercase',
                  )}
                >
                  {option.code}
                </span>

                <span lang={option.code} className="flex-1">
                  {option.nativeLabel}
                </span>

                {isSelected && <Check size={16} aria-hidden="true" className="shrink-0 text-primary" />}
              </button>
            );
          })}
        </div>

        {hasError && (
          <p role="alert" className="mt-2 px-3 py-2 text-xs text-error">
            {t('language.changeError')}
          </p>
        )}
      </div>
    </div>
  );
}
