
import { ArrowUpRight, Globe, Mail, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

import type {
  ContactChannel as ContactChannelData,
  ContactChannelType,
} from '@/types/contact';

const iconMap = {
  email: Mail,
  linkedin: FaLinkedin,
  github: FaGithub,
  location: MapPin,
  website: Globe,
} satisfies Record<ContactChannelType, React.ElementType>;

interface ContactChannelProps {
  channel: ContactChannelData;
}

export function ContactChannel({ channel }: ContactChannelProps) {
  const Icon = iconMap[channel.type];

  const content = (
    <>
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon size={22} aria-hidden="true" />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="font-medium text-foreground">{channel.label}</h3>

        <p className="mt-1 break-words text-sm text-muted-foreground">{channel.value}</p>
      </div>

      {channel.href && (
        <ArrowUpRight
          size={18}
          aria-hidden="true"
          className="shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
        />
      )}
    </>
  );

  const className = `
    group flex items-center gap-4 rounded-xl
    border border-border bg-card p-4
    transition-all duration-300
  `;

  if (!channel.href) {
    return (
      <div className={className}>
        {content}
      </div>
    );
  }

  const isExternal = /^https?:\/\//i.test(channel.href);

  return (
    <a
      href={channel.href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className={`${className} hover:-translate-y-0.5 hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-ring`}
    >
      {content}
    </a>
  );
}
