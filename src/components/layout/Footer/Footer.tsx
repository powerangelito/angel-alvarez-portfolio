import { Container } from '../../ui/Container';

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <Container>
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Angel de Jesus Alvarez Lozano
        </p>
      </Container>
    </footer>
  );
}
