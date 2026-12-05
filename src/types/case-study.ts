import type { ArchitectureDiagramData } from '@/types/architecture';

export interface CaseStudySection {
  title: string;
  content: string[];
}

export interface CaseStudyFeature {
  title: string;
  description: string;
}

export interface CaseStudyArchitectureItem {
  title: string;
  description: string;
  technologies: string[];
}

export interface CaseStudyScreenshot {
  src: string;
  alt: string;
  title: string;
  description?: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  status: string;
  technologies: string[];
  problems: string[];
  features: CaseStudyFeature[];
  responsibilities: string[];
  architecture: CaseStudyArchitectureItem[];
  architectureDiagram?: ArchitectureDiagramData;
  deployment: string[];
  result: string[];
  screenshots?: CaseStudyScreenshot[];
}
