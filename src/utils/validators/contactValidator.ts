import type { ContactFormData, ContactFormErrors } from '@/types/contact';

export const CONTACT_FORM_LIMITS = {
  name: {
    min: 3,
    max: 100,
  },
  email: {
    max: 254,
  },
  subject: {
    min: 5,
    max: 150,
  },
  message: {
    min: 20,
    max: 2000,
  },
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(data: ContactFormData): ContactFormErrors {
  const errors: ContactFormErrors = {};

  const name = data.name.trim();
  const email = data.email.trim();
  const subject = data.subject.trim();
  const message = data.message.trim();

  if (!name) {
    errors.name = 'El nombre es obligatorio.';
  } else if (name.length < CONTACT_FORM_LIMITS.name.min) {
    errors.name = 'El nombre debe contener al menos 3 caracteres.';
  } else if (name.length > CONTACT_FORM_LIMITS.name.max) {
    errors.name = 'El nombre no puede superar los 100 caracteres.';
  }

  if (!email) {
    errors.email = 'El correo electrónico es obligatorio.';
  } else if (email.length > CONTACT_FORM_LIMITS.email.max) {
    errors.email = 'El correo electrónico es demasiado largo.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Ingresa un correo electrónico válido.';
  }

  if (!subject) {
    errors.subject = 'El asunto es obligatorio.';
  } else if (subject.length < CONTACT_FORM_LIMITS.subject.min) {
    errors.subject = 'El asunto debe contener al menos 5 caracteres.';
  } else if (subject.length > CONTACT_FORM_LIMITS.subject.max) {
    errors.subject = 'El asunto no puede superar los 150 caracteres.';
  }

  if (!message) {
    errors.message = 'El mensaje es obligatorio.';
  } else if (message.length < CONTACT_FORM_LIMITS.message.min) {
    errors.message = 'El mensaje debe contener al menos 20 caracteres.';
  } else if (message.length > CONTACT_FORM_LIMITS.message.max) {
    errors.message = 'El mensaje no puede superar los 2000 caracteres.';
  }

  return errors;
}
