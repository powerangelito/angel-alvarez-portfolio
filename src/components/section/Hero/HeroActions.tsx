import { Button } from '../../ui/Button';
import { ResumeDownload } from '@/components/ui/ResumeDownload';

export function HeroActions() {
  return (
    <div className="mt-12 flex flex-wrap justify-center gap-4">
      <ResumeDownload language="es" />

      <Button variant="secondary">GitHub</Button>
    </div>
  );
}
