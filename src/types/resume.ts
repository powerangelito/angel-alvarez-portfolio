export type ResumeSpecialty = 'java' | 'dotnet' | 'php';

export type ResumeLanguage = 'es' | 'en';

export interface Resume {
  id: string;
  specialty: ResumeSpecialty;
  language: ResumeLanguage;
  title: string;
  description: string;
  technologies: string[];
  fileUrl?: string;
  fileName: string;
  enabled: boolean;
}
