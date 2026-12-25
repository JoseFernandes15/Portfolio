export const EMAIL_MAX_LENGTH = 254;
export const MESSAGE_MIN_LENGTH = 10;
export const MESSAGE_MAX_LENGTH = 2000;

export interface ContactPayload {
  email: string;
  message: string;
  website?: string;
}

export interface ContactValidationErrors {
  email?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactPayload(
  payload: ContactPayload,
): ContactValidationErrors {
  const errors: ContactValidationErrors = {};
  const email = payload.email.trim();
  const message = payload.message.trim();

  if (!email) {
    errors.email = "Por favor, introduza o seu endereço de email.";
  } else if (email.length > EMAIL_MAX_LENGTH || !EMAIL_PATTERN.test(email)) {
    errors.email = "Por favor, introduza um endereço de email válido.";
  }

  if (!message) {
    errors.message = "Por favor, introduza uma mensagem.";
  } else if (message.length < MESSAGE_MIN_LENGTH) {
    errors.message = `A mensagem deve ter pelo menos ${MESSAGE_MIN_LENGTH} caracteres.`;
  } else if (message.length > MESSAGE_MAX_LENGTH) {
    errors.message = `A mensagem não pode ultrapassar ${MESSAGE_MAX_LENGTH} caracteres.`;
  }

  return errors;
}

export function buildMailtoHref(
  recipientEmail: string,
  senderEmail: string,
  message: string,
): string {
  const subject = "Contacto — Portfólio";
  const bodyLines = [
    message.trim(),
    "",
    senderEmail.trim() ? `Responder para: ${senderEmail.trim()}` : "",
  ].filter((line, idx, arr) => line !== "" || idx < arr.length - 1);

  const params = new URLSearchParams({
    subject,
    body: bodyLines.join("\n"),
  });

  return `mailto:${recipientEmail}?${params.toString().replace(/\+/g, "%20")}`;
}
