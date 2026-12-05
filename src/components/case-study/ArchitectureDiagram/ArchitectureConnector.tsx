interface ArchitectureConnectorProps {
  label?: string;
}

export function ArchitectureConnector({ label }: ArchitectureConnectorProps) {
  return (
    <div aria-hidden="true" className="flex flex-col items-center py-3">
      <div className="h-8 w-px bg-border" />

      {label && (
        <span className="my-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</span>
      )}

      <div className="h-8 w-px bg-border" />

      <div className="-mt-2 h-2 w-2 rotate-45 border-b border-r border-muted-foreground" />
    </div>
  );
}
