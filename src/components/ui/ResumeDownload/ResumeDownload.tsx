import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, Download } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { cn } from '@/lib/utils';
import { getResumesByLanguage } from '@/app/config/resumes';

import type { ResumeLanguage } from '@/types/resume';

import { ResumeOption } from './ResumeOption';

interface ResumeDownloadProps {
  language?: ResumeLanguage;
  className?: string;
}

export function ResumeDownload({ language = 'es', className }: ResumeDownloadProps) {
  const { t } = useTranslation('hero');

  const [isOpen, setIsOpen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const panelId = useId();

  const resumes = getResumesByLanguage(language);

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

  if (resumes.length === 0) {
    return null;
  }

  return (
    <div
      ref={containerRef}
      className={cn('relative w-full sm:w-auto', isOpen && 'z-50', className)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(false);
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((previous) => !previous)}
        className="
          inline-flex w-full items-center justify-center
          gap-2 rounded-lg border border-border
          bg-background px-6 py-3
          font-medium text-foreground
          transition-colors duration-200
          hover:border-primary/50 hover:bg-muted
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-ring
        "
      >
        <Download size={18} aria-hidden="true" />

        {t('resume.download')}

        <ChevronDown
          size={16}
          aria-hidden="true"
          className={cn('transition-transform duration-200', isOpen && 'rotate-180')}
        />
      </button>

      <div
        id={panelId}
        hidden={!isOpen}
        className="
          absolute left-1/2 top-full z-50 mt-3
          w-[min(320px,calc(100vw-2rem))]
          -translate-x-1/2
          rounded-xl border border-border
          bg-card p-2 shadow-2xl
        "
      >
        <div className="border-b border-border px-3 py-3">
          <p className="text-sm font-semibold text-foreground">{t('resume.title')}</p>

          <p className="mt-1 text-xs text-muted-foreground">{t('resume.select')}</p>
        </div>

        <div className="mt-2 space-y-1">
          {resumes.map((resume) => (
            <ResumeOption
              key={resume.id}
              resume={resume}
              onDownload={() => {
                setIsOpen(false);
                triggerRef.current?.focus();
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
