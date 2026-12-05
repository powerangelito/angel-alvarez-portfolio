import { Fragment } from 'react';

import type { ArchitectureDiagramData } from '@/types/architecture';

import { ArchitectureConnector } from './ArchitectureConnector';
import { ArchitectureNode } from './ArchitectureNode';

interface ArchitectureDiagramProps {
  diagram: ArchitectureDiagramData;
}

export function ArchitectureDiagram({ diagram }: ArchitectureDiagramProps) {
  if (diagram.layers.length === 0) {
    return null;
  }

  return (
    <div className="mt-10 rounded-2xl border border-border bg-card/40 p-6 sm:p-8">
      <div className="mx-auto flex max-w-3xl flex-col items-center">
        {diagram.layers.map((layer, index) => (
          <Fragment key={layer.node.id}>
            <ArchitectureNode node={layer.node} />

            {index < diagram.layers.length - 1 && <ArchitectureConnector label={layer.connector} />}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
