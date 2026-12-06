import { contact } from '@/app/config/contact';

import { Container } from '@/components/ui/Container';
import { SectionTitle } from '@/components/ui/SectionTitle';

import { ContactInfo } from './ContactInfo';
import { ContactForm } from './ContactForm';

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 border-t border-border py-24">
      <Container>
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-blue-500">Contacto</p>

          <SectionTitle className="mb-6">{contact.title}</SectionTitle>

          <p className="leading-7 text-muted-foreground">{contact.description}</p>
        </div>

        <div className="mx-auto grid max-w-6xl items-start gap-12 lg:grid-cols-2">
          <ContactInfo channels={contact.channels} availability={contact.availability} />

          <ContactForm />
        </div>
      </Container>
    </section>
  );
}
