import { useState } from 'react';
import type { FormEvent } from 'react';

import { Info, Send } from 'lucide-react';

import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';

import type { ContactFormData, ContactFormErrors } from '@/types/contact';

import { CONTACT_FORM_LIMITS, validateContactForm } from '@/utils/validators/contactValidator';

const INITIAL_FORM_DATA: ContactFormData = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM_DATA);

  const [errors, setErrors] = useState<ContactFormErrors>({});

  const [feedback, setFeedback] = useState<string | null>(null);

  function handleChange(field: keyof ContactFormData, value: string) {
    const nextData = {
      ...formData,
      [field]: value,
    };

    setFormData(nextData);
    setFeedback(null);

    if (errors[field]) {
      const nextErrors = validateContactForm(nextData);

      setErrors((previous) => ({
        ...previous,
        [field]: nextErrors[field],
      }));
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateContactForm(formData);

    setErrors(validationErrors);
    setFeedback(null);

    if (Object.keys(validationErrors).length > 0) {
      const firstInvalidField = Object.keys(validationErrors)[0];

      const invalidInput = event.currentTarget.elements.namedItem(firstInvalidField);

      if (invalidInput instanceof HTMLElement) {
        invalidInput.focus();
      }

      return;
    }

    setFeedback(
      'Los datos son válidos. El servicio de envío todavía no está disponible y tu mensaje no ha sido enviado.',
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
      <div className="mb-8">
        <h3 className="text-2xl font-semibold text-foreground">Envíame un mensaje</h3>

        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          Completa los siguientes campos para iniciar una conversación.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <Input
          name="name"
          label="Nombre completo"
          placeholder="Tu nombre"
          autoComplete="name"
          value={formData.name}
          error={errors.name}
          maxLength={CONTACT_FORM_LIMITS.name.max}
          onChange={(event) => handleChange('name', event.target.value)}
          required
        />

        <Input
          name="email"
          type="email"
          label="Correo electrónico"
          placeholder="correo@ejemplo.com"
          autoComplete="email"
          value={formData.email}
          error={errors.email}
          maxLength={CONTACT_FORM_LIMITS.email.max}
          onChange={(event) => handleChange('email', event.target.value)}
          required
        />

        <Input
          name="subject"
          label="Asunto"
          placeholder="Motivo del contacto"
          value={formData.subject}
          error={errors.subject}
          maxLength={CONTACT_FORM_LIMITS.subject.max}
          onChange={(event) => handleChange('subject', event.target.value)}
          required
        />

        <Textarea
          name="message"
          label="Mensaje"
          placeholder="Cuéntame sobre tu proyecto..."
          rows={5}
          value={formData.message}
          error={errors.message}
          maxLength={CONTACT_FORM_LIMITS.message.max}
          onChange={(event) => handleChange('message', event.target.value)}
          showCounter
          required
        />

        <button
          type="submit"
          className="
            inline-flex w-full items-center justify-center
            gap-2 rounded-lg bg-blue-600 px-6 py-3
            font-medium text-white transition-colors
            hover:bg-blue-500
            focus-visible:outline-2
            focus-visible:outline-offset-4
            focus-visible:outline-blue-500
          "
        >
          <Send size={18} aria-hidden="true" />
          Validar mensaje
        </button>

        {feedback && (
          <div
            role="status"
            className="
              flex items-start gap-3 rounded-lg
              border border-blue-500/20 bg-blue-500/10
              p-4 text-sm leading-6 text-blue-600 dark:text-blue-300
            "
          >
            <Info size={20} aria-hidden="true" className="mt-0.5 shrink-0" />

            <p>{feedback}</p>
          </div>
        )}

        <p className="text-center text-xs leading-5 text-muted-foreground">
          El servicio de envío de mensajes estará disponible próximamente.
        </p>
      </form>
    </div>
  );
}
