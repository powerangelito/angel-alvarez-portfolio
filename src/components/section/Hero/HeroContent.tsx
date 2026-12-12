interface HeroContentProps {
  greeting: string;
  name: string;
  title: string;
  description: string;
}

export function HeroContent({ greeting, name, title, description }: HeroContentProps) {
  return (
    <>
      <p className="text-primary mb-4 text-lg">{greeting}</p>

      <h1 className="text-5xl font-black leading-tight lg:text-7xl">{name}</h1>

      <h2 className="mt-6 text-2xl text-muted-foreground">{title}</h2>

      <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-muted-foreground">{description}</p>
    </>
  );
}
