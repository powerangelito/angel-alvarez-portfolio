import { Download } from 'lucide-react';
import { FaJava, FaPhp } from 'react-icons/fa';
import { SiDotnet } from 'react-icons/si';

import { cn } from '@/lib/utils';

import type { Resume, ResumeSpecialty } from '@/types/resume';

const iconMap = {
  java: FaJava,
  dotnet: SiDotnet,
  php: FaPhp,
} satisfies Record<ResumeSpecialty, React.ElementType>;

const colorMap: Record<ResumeSpecialty, string> = {
  java: 'bg-orange-500/10 text-orange-700 dark:text-orange-500',
  dotnet: 'bg-purple-500/10 text-purple-700 dark:text-purple-500',
  php: 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-400',
};

interface ResumeOptionProps {
  resume: Resume;
  onDownload?: () => void;
}

export function ResumeOption({ resume, onDownload }: ResumeOptionProps) {
  const Icon = iconMap[resume.specialty];

  const isAvailable = resume.enabled && Boolean(resume.fileUrl);

  const className = cn(
    'group flex w-full items-center gap-3 rounded-xl p-3',
    'text-left transition-colors duration-200',
    isAvailable
      ? 'cursor-pointer hover:bg-muted focus-visible:outline-2 focus-visible:outline-ring'
      : 'cursor-default',
  );

  const content = (
    <>
      <div className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-lg', colorMap[resume.specialty])}>
        <Icon size={26} aria-hidden="true" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-foreground">{resume.title}</p>

        <p className="mt-1 text-xs leading-5 text-muted-foreground">{resume.technologies.slice(0, 3).join(' · ')}</p>

        <p className={cn('mt-1 text-xs', isAvailable ? 'text-muted-foreground' : 'text-warning')}>
          {isAvailable ? `PDF · ${resume.language === 'es' ? 'Español' : 'English'}` : 'Próximamente'}
        </p>
      </div>

      {isAvailable && (
        <Download
          size={18}
          aria-hidden="true"
          className="shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
        />
      )}
    </>
  );

  if (!isAvailable) {
    return <div className={className}>{content}</div>;
  }

  return (
    <a
      href={resume.fileUrl}
      download={resume.fileName}
      onClick={onDownload}
      aria-label={`Descargar CV ${resume.title}`}
      className={className}
    >
      {content}
    </a>
  );
}
