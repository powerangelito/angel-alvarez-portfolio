import { cn } from '@/lib/utils';

import type { ContactConfig } from '@/types/contact';

import { ContactChannel } from './ContactChannel';

interface ContactInfoProps {
  channels: ContactConfig['channels'];
  availability: ContactConfig['availability'];
}

export function ContactInfo({ channels, availability }: ContactInfoProps) {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-2xl font-semibold text-foreground">Hablemos</h3>

        <p className="mt-3 leading-7 text-muted-foreground">Puedes contactarme a través de los siguientes medios.</p>
      </div>

      <div className="space-y-4">
        {channels.map((channel) => (
          <ContactChannel key={channel.id} channel={channel} />
        ))}
      </div>

      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className={cn(
              'h-2.5 w-2.5 shrink-0 rounded-full',
              availability.available ? 'bg-success' : 'bg-muted-foreground',
            )}
          />

          <h3 className="font-medium text-foreground">Disponibilidad profesional</h3>
        </div>

        <p className="mt-3 text-sm leading-6 text-muted-foreground">{availability.message}</p>
      </div>
    </div>
  );
}
