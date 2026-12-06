export type ContactChannelType = 'email' | 'linkedin' | 'github' | 'location' | 'website';

export interface ContactChannel {
  id: string;
  type: ContactChannelType;
  label: string;
  value: string;
  href?: string;
}

export interface ContactAvailability {
  available: boolean;
  message: string;
}

export interface ContactConfig {
  title: string;
  description: string;
  channels: ContactChannel[];
  availability: ContactAvailability;
}

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;
