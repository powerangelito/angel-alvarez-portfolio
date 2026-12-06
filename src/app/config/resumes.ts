import type { Resume, ResumeLanguage } from '@/types/resume';
import javaResume from '@/assets/cv/cv-backend-java-es.pdf?url';
import dotnetResume from '@/assets/cv/cv-backend-dotnet-es.pdf?url';
import phpResume from '@/assets/cv/cv-backend-php-es.pdf?url';

export const resumes: Resume[] = [
  {
    id: 'backend-java-es',
    specialty: 'java',
    language: 'es',
    title: 'Backend Java',
    description: 'Desarrollo empresarial, microservicios y modernización de aplicaciones.',
    technologies: ['Java', 'Spring Boot', 'Microservicios', 'Maven'],
    fileName: javaResume.split('/').pop() || 'Angel-Alvarez-Backend-Java-ES.pdf',
    enabled: true,
  },
  {
    id: 'backend-dotnet-es',
    specialty: 'dotnet',
    language: 'es',
    title: 'Backend .NET',
    description: 'Desarrollo de APIs REST, arquitectura backend y soluciones empresariales.',
    technologies: ['C#', 'ASP.NET Core', 'Entity Framework Core', 'SQL Server'],
    fileName: dotnetResume.split('/').pop() || 'Angel-Alvarez-Backend-DotNet-ES.pdf',
    enabled: true,
  },
  {
    id: 'backend-php-es',
    specialty: 'php',
    language: 'es',
    title: 'Backend PHP',
    description: 'Desarrollo, mantenimiento y modernización de aplicaciones empresariales.',
    technologies: ['PHP', 'Laravel', 'CodeIgniter', 'SQL Server'],
    fileName: phpResume.split('/').pop() || 'Angel-Alvarez-Backend-PHP-ES.pdf',
    enabled: true,
  },
];

export function getResumesByLanguage(language: ResumeLanguage): Resume[] {
  return resumes.filter((resume) => resume.language === language);
}

export function getAvailableResumes(language: ResumeLanguage): Resume[] {
  return getResumesByLanguage(language).filter((resume) => resume.enabled && Boolean(resume.fileUrl));
}
