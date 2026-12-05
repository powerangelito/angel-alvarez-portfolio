import { Smartphone, Monitor, Server, Database, LockKeyhole, HardDrive, Cloud, Code2, Layers3 } from 'lucide-react';

import { Badge } from '@/components/ui/Badge';

import type { ArchitectureIcon, ArchitectureNode as ArchitectureNodeData } from '@/types/architecture';

const iconMap = {
  smartphone: Smartphone,
  monitor: Monitor,
  server: Server,
  database: Database,
  auth: LockKeyhole,
  storage: HardDrive,
  cloud: Cloud,
  code: Code2,
  layers: Layers3,
} satisfies Record<ArchitectureIcon, typeof Smartphone>;

interface ArchitectureNodeProps {
  node: ArchitectureNodeData;
}

export function ArchitectureNode({ node }: ArchitectureNodeProps) {
  const Icon = iconMap[node.icon];
  const hasChildren = Boolean(node.children?.length);

  return (
    <article
      className={`
        w-full rounded-2xl border border-border
        bg-card p-6 text-center
        ${hasChildren ? 'max-w-3xl' : 'max-w-md'}
      `}
    >
      <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
        <Icon size={24} aria-hidden="true" />
      </div>

      <h3 className="mt-4 text-lg font-semibold text-foreground">{node.title}</h3>

      {node.description && <p className="mt-2 text-sm leading-6 text-muted-foreground">{node.description}</p>}

      {Boolean(node.technologies?.length) && (
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {node.technologies?.map((technology) => (
            <Badge key={technology}>{technology}</Badge>
          ))}
        </div>
      )}

      {hasChildren && (
        <div className="mt-8 grid justify-items-center gap-4 md:grid-cols-3">
          {node.children?.map((child) => (
            <ArchitectureNode key={child.id} node={child} />
          ))}
        </div>
      )}
    </article>
  );
}
