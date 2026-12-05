export type ArchitectureIcon =
  'smartphone' | 'monitor' | 'server' | 'database' | 'auth' | 'storage' | 'cloud' | 'code' | 'layers';

export interface ArchitectureNode {
  id: string;
  title: string;
  description?: string;
  icon: ArchitectureIcon;
  technologies?: string[];
  children?: ArchitectureNode[];
}

export interface ArchitectureLayer {
  node: ArchitectureNode;
  connector?: string;
}

export interface ArchitectureDiagramData {
  layers: ArchitectureLayer[];
}
