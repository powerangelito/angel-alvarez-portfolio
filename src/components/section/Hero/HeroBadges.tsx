import { Badge } from '../../ui/Badge';

interface HeroBadgesProps {
  technologies: readonly string[];
}

export function HeroBadges({ technologies }: HeroBadgesProps) {
  return (
    <div className="mt-10 flex flex-wrap justify-center gap-3">
      {technologies.map((tech) => (
        <Badge key={tech}>{tech}</Badge>
      ))}
    </div>
  );
}
