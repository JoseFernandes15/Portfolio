import { type FormEvent, useRef, useState } from "react";
import { SITE_META } from "../data/portfolio";
import {
  EMAIL_MAX_LENGTH,
  MESSAGE_MAX_LENGTH,
  buildMailtoHref,
  validateContactPayload,
  type ContactValidationErrors,
} from "../utils/contactValidation";
import { useDocumentMeta } from "../utils/useDocumentMeta";
import styles from "./ContactPage.module.css";

type SubmitState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; text: string }
  | { kind: "fallback"; text: string; mailtoHref: string }
  | { kind: "error"; text: string };

async function copyTextWithFallback(value: string): Promise<boolean> {
  if (
    typeof navigator !== "undefined" &&
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === "function"
  ) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Prossegue para o fallback clássico abaixo.
    }
  }

  if (typeof document === "undefined") return false;

  const helper = document.createElement("textarea");
  helper.value = value;
  helper.setAttribute("readonly", "");
  helper.className = "v3-sr-only";
  document.body.appendChild(helper);
  helper.select();
  let copied = false;
  try {
    copied =
      typeof document.execCommand === "function" &&
      document.execCommand("copy");
  } catch {
    copied = false;
  } finally {
    document.body.removeChild(helper);
  }
  return copied;
}

export function ContactPage() {
  useDocumentMeta({
    title: "Contacto — José Fernandes",
    description:
      "Canais diretos de José Pedro Fernandes (geral@josefernandes.dev, LinkedIn e GitHub) e formulário de contacto.",
    canonicalPath: "/contacto",
  });

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ kind: "idle" });
  const [copyStatus, setCopyStatus] = useState<string>("");

  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const messageInputRef = useRef<HTMLTextAreaElement | null>(null);

  async function handleCopyEmail() {
    const ok = await copyTextWithFallback(SITE_META.email);
    setCopyStatus(
      ok
        ? `Endereço ${SITE_META.email} copiado.`
        : `Não foi possível copiar automaticamente. Endereço: ${SITE_META.email}`,
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validateContactPayload({
      email,
      message,
      website,
    });
    setErrors(validationErrors);

    if (validationErrors.email) {
      emailInputRef.current?.focus();
      return;
    }
    if (validationErrors.message) {
      messageInputRef.current?.focus();
      return;
    }

    setSubmitState({ kind: "submitting" });

    const mailtoHref = buildMailtoHref(SITE_META.email, email, message);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          message: message.trim(),
          website,
        }),
      });

      const data = (await response.json().catch(() => null)) as {
        ok?: boolean;
        mode?: string;
        error?: string;
      } | null;

      if (response.ok && data?.ok) {
        setSubmitState({
          kind: "success",
          text: "A sua mensagem foi enviada com sucesso!",
        });
        setEmail("");
        setMessage("");
        setWebsite("");
        return;
      }

      if (
        response.status === 404 ||
        response.status === 501 ||
        response.status === 502 ||
        data?.mode === "mailto_fallback"
      ) {
        setSubmitState({
          kind: "fallback",
          text: "O envio automático não está ativo neste ambiente. A sua mensagem foi preservada para envio direto pelo seu cliente de email.",
          mailtoHref,
        });
        return;
      }

      setSubmitState({
        kind: "error",
        text:
          data?.error ??
          "Não foi possível enviar a mensagem. Pode utilizar o endereço direto.",
      });
    } catch {
      setSubmitState({
        kind: "fallback",
        text: "Não foi possível contactar o servidor neste ambiente. A sua mensagem foi preservada para envio direto pelo seu cliente de email.",
        mailtoHref,
      });
    }
  }

  return (
    <div className={styles.page}>
      <div className="v3-container">
        <div className={styles.headerBlock}>
          <h1 className={styles.pageTitle}>Contacto</h1>
          <p className={styles.pageLead}>
            Para questões sobre desenvolvimento web, projetos ou oportunidades
            profissionais, utilize o email direto ou o formulário abaixo.
          </p>
        </div>

        <div className={styles.diptych}>
          {/* Coluna esquerda — Pinho Atlântico */}
          <section
            className={styles.channelsCol}
            aria-labelledby="channels-heading"
          >
            <h2 id="channels-heading" className={styles.channelsTitle}>
              Canais diretos
            </h2>

            <div className={styles.emailBlock}>
              <span className={styles.channelLabel}>Endereço de email</span>
              <p className={styles.emailValue}>{SITE_META.email}</p>
              <div className={styles.emailActions}>
                <button
                  type="button"
                  className={styles.copyBtn}
                  onClick={handleCopyEmail}
                >
                  {copyStatus.includes("copiado")
                    ? "Endereço copiado"
                    : "Copiar endereço"}
                </button>
                <a href={SITE_META.mailto} className={styles.mailtoLink}>
                  Abrir email
                </a>
              </div>
              <p className={styles.copyStatus} role="status" aria-live="polite">
                {copyStatus}
              </p>
            </div>

            <dl className={styles.detailsList}>
              <div className={styles.detailRow}>
                <dt className={styles.channelLabel}>LinkedIn</dt>
                <dd className={styles.detailValue}>
                  <a
                    href={SITE_META.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.channelLink}
                  >
                    Perfil no LinkedIn de José Pedro Fernandes
                  </a>
                </dd>
              </div>
              <div className={styles.detailRow}>
                <dt className={styles.channelLabel}>GitHub</dt>
                <dd className={styles.detailValue}>
                  <a
                    href={SITE_META.githubRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.channelLink}
                  >
                    Repositório JoseFernandes15/Portfolio
                  </a>
                </dd>
              </div>
              <div className={styles.detailRow}>
                <dt className={styles.channelLabel}>Localização</dt>
                <dd className={styles.detailPlain}>{SITE_META.location}</dd>
              </div>
            </dl>
          </section>

          {/* Coluna direita — Formulário em Papel Cal-Mineral */}
          <section className={styles.formCol} aria-labelledby="form-heading">
            <h2 id="form-heading" className={styles.formTitle}>
              Envie-me um email
            </h2>

            <form className={styles.form} onSubmit={handleSubmit} noValidate>
              {/* Campo honeypot oculto */}
              <div className="v3-sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="contact-email" className={styles.label}>
                  Endereço de email
                </label>
                <input
                  ref={emailInputRef}
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="nome@exemplo.pt"
                  maxLength={EMAIL_MAX_LENGTH}
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }
                  }}
                  aria-invalid={errors.email ? "true" : "false"}
                  aria-describedby={
                    errors.email ? "contact-email-error" : undefined
                  }
                  className={styles.input}
                />
                {errors.email ? (
                  <p
                    id="contact-email-error"
                    className={styles.errorText}
                    role="alert"
                  >
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div className={styles.field}>
                <div className={styles.labelRow}>
                  <label htmlFor="contact-message" className={styles.label}>
                    Mensagem
                  </label>
                  <span className={styles.counter}>
                    {message.trim().length} / {MESSAGE_MAX_LENGTH}
                  </span>
                </div>
                <textarea
                  ref={messageInputRef}
                  id="contact-message"
                  name="message"
                  rows={6}
                  placeholder="Escreva a sua mensagem (mínimo 10 caracteres)..."
                  maxLength={MESSAGE_MAX_LENGTH}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  aria-invalid={errors.message ? "true" : "false"}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                  className={styles.textarea}
                />
                {errors.message ? (
                  <p
                    id="contact-message-error"
                    className={styles.errorText}
                    role="alert"
                  >
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <button
                type="submit"
                className={styles.submitBtn}
                disabled={submitState.kind === "submitting"}
              >
                {submitState.kind === "submitting"
                  ? "A enviar..."
                  : "Enviar mensagem"}
              </button>

              {submitState.kind === "success" ? (
                <p
                  className={styles.successBox}
                  role="status"
                  aria-live="polite"
                >
                  {submitState.text}
                </p>
              ) : null}

              {submitState.kind === "error" ? (
                <p className={styles.errorBox} role="alert">
                  {submitState.text}
                </p>
              ) : null}

              {submitState.kind === "fallback" ? (
                <div
                  className={styles.fallbackBox}
                  role="status"
                  aria-live="polite"
                >
                  <p className={styles.fallbackText}>{submitState.text}</p>
                  <div className={styles.fallbackActions}>
                    <a
                      href={submitState.mailtoHref}
                      className={styles.fallbackPrimaryLink}
                    >
                      Abrir no cliente de email
                    </a>
                    <button
                      type="button"
                      className={styles.fallbackSecondaryBtn}
                      onClick={handleCopyEmail}
                    >
                      Copiar endereço
                    </button>
                  </div>
                </div>
              ) : null}
            </form>
          </section>
        </div>
      </div>
    </div>
  );
}
