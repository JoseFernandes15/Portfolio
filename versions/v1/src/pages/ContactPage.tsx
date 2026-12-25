import { useEffect, useRef, useState, type FormEvent } from "react";
import { SITE_IDENTITY } from "../data/portfolio";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import styles from "./ContactPage.module.css";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_EMAIL_LENGTH = 254;
const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 2000;

interface FormErrors {
  email?: string;
  mensagem?: string;
}

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "fallback"; message: string }
  | { status: "error"; message: string };

function validateContactForm(email: string, mensagem: string): FormErrors {
  const errors: FormErrors = {};
  const trimmedEmail = email.trim();
  const trimmedMessage = mensagem.trim();

  if (
    !trimmedEmail ||
    trimmedEmail.length > MAX_EMAIL_LENGTH ||
    !EMAIL_REGEX.test(trimmedEmail)
  ) {
    errors.email = "Por favor, introduza um endereço de email válido.";
  }

  if (trimmedMessage.length < MIN_MESSAGE_LENGTH) {
    errors.mensagem = `Por favor, introduza uma mensagem com pelo menos ${MIN_MESSAGE_LENGTH} caracteres.`;
  } else if (trimmedMessage.length > MAX_MESSAGE_LENGTH) {
    errors.mensagem = `A mensagem não pode ultrapassar ${MAX_MESSAGE_LENGTH} caracteres.`;
  }

  return errors;
}

function buildMailtoHref(email: string, mensagem: string): string {
  const subject = encodeURIComponent("Contacto - Portfólio");
  const bodyLines = email.trim()
    ? `De: ${email.trim()}\n\n${mensagem.trim()}`
    : mensagem.trim();
  const body = encodeURIComponent(bodyLines);
  return `mailto:${SITE_IDENTITY.email}?subject=${subject}&body=${body}`;
}

export function ContactPage() {
  useDocumentMeta({
    title: "Contacto — José Fernandes",
    description:
      "Contacte José Pedro Fernandes através de geral@josefernandes.dev, LinkedIn, GitHub ou formulário de contacto.",
    path: "/contacto",
  });

  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: "idle" });
  const [copied, setCopied] = useState(false);

  const copyTimerRef = useRef<number | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const messageInputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(SITE_IDENTITY.email);
      } else {
        const temp = document.createElement("textarea");
        temp.value = SITE_IDENTITY.email;
        temp.setAttribute("readonly", "");
        temp.className = "v1-sr-only";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateContactForm(email, mensagem);
    setErrors(validationErrors);
    if (validationErrors.email || validationErrors.mensagem) {
      setSubmitState({
        status: "error",
        message: "Verifique os campos assinalados antes de enviar.",
      });
      if (validationErrors.email) {
        emailInputRef.current?.focus();
      } else if (validationErrors.mensagem) {
        messageInputRef.current?.focus();
      }
      return;
    }

    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          mensagem: mensagem.trim(),
          website,
        }),
      });

      const contentType = response.headers.get("content-type") ?? "";
      const data = contentType.includes("application/json")
        ? ((await response.json()) as {
            ok?: boolean;
            mode?: string;
            message?: string;
            error?: string;
          })
        : null;

      if (response.ok && data?.ok) {
        setEmail("");
        setMensagem("");
        setWebsite("");
        setErrors({});
        setSubmitState({
          status: "success",
          message: data.message ?? "A sua mensagem foi enviada com sucesso.",
        });
        return;
      }

      if (response.status === 400 && data?.error) {
        setSubmitState({
          status: "error",
          message: data.error,
        });
        return;
      }

      setSubmitState({
        status: "fallback",
        message:
          "O envio automático por servidor não está ativo neste ambiente. A sua mensagem foi mantida abaixo para poder enviá-la diretamente pelo cliente de email.",
      });
    } catch {
      setSubmitState({
        status: "fallback",
        message:
          "Não foi possível contactar o servidor de envio automático. A sua mensagem foi mantida para envio direto por email.",
      });
    }
  };

  return (
    <>
      <header className={styles.pageHead}>
        <div className="v1-container">
          <h1 className={styles.title}>Contacto</h1>
          <p className={styles.lead}>
            Para conversar sobre desenvolvimento web, estágios ou colaboração num projeto,
            utilize o email direto ou o formulário abaixo.
          </p>
        </div>
      </header>

      <section className={styles.bodySection} aria-label="Canais diretos e formulário">
        <div className={`v1-container ${styles.grid}`}>
          <aside className={styles.channelsPanel}>
            <h2 className={styles.panelTitle}>Canais diretos</h2>

            <div className={styles.channelBlock}>
              <span className={styles.channelLabel}>Endereço de email</span>
              <a href={`mailto:${SITE_IDENTITY.email}`} className={styles.emailLink}>
                {SITE_IDENTITY.email}
              </a>
              <div className={styles.channelActions}>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={
                    copied ? `${styles.copyBtn} ${styles.copyBtnDone}` : styles.copyBtn
                  }
                >
                  {copied ? "Endereço copiado" : "Copiar endereço"}
                </button>
                <a href={`mailto:${SITE_IDENTITY.email}`} className="v1-btn-secondary">
                  Abrir email
                </a>
              </div>
              <span className="v1-sr-only" role="status" aria-live="polite">
                {copied ? "Endereço geral@josefernandes.dev copiado para a área de transferência." : ""}
              </span>
            </div>

            <div className={styles.channelBlock}>
              <span className={styles.channelLabel}>Perfis profissionais</span>
              <ul className={styles.profileList}>
                <li>
                  <a
                    href={SITE_IDENTITY.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="v1-link-architectural"
                  >
                    Perfil no LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_IDENTITY.githubRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="v1-link-architectural"
                  >
                    Repositório no GitHub
                  </a>
                </li>
              </ul>
            </div>

            <div className={styles.channelBlock}>
              <span className={styles.channelLabel}>Localização</span>
              <p className={styles.locationText}>{SITE_IDENTITY.location}</p>
            </div>
          </aside>

          <div className={styles.formPanel}>
            <h2 className={styles.panelTitle}>Envie-me um email</h2>

            <form onSubmit={handleSubmit} noValidate className={styles.form}>
              <div className={styles.field}>
                <label htmlFor="contacto-email" className={styles.label}>
                  Endereço de email
                </label>
                <input
                  ref={emailInputRef}
                  id="contacto-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={MAX_EMAIL_LENGTH}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "contacto-email-erro" : undefined}
                  className={
                    errors.email ? `${styles.input} ${styles.inputError}` : styles.input
                  }
                  placeholder="nome@exemplo.pt"
                  required
                />
                {errors.email && (
                  <p id="contacto-email-erro" role="alert" className={styles.fieldError}>
                    {errors.email}
                  </p>
                )}
              </div>

              <div className={styles.field}>
                <div className={styles.labelRow}>
                  <label htmlFor="contacto-mensagem" className={styles.label}>
                    Mensagem
                  </label>
                  <span className={`${styles.counter} v1-tabular`}>
                    {mensagem.trim().length} / {MAX_MESSAGE_LENGTH}
                  </span>
                </div>
                <textarea
                  ref={messageInputRef}
                  id="contacto-mensagem"
                  name="mensagem"
                  rows={6}
                  maxLength={MAX_MESSAGE_LENGTH}
                  value={mensagem}
                  onChange={(e) => {
                    setMensagem(e.target.value);
                    if (errors.mensagem) {
                      setErrors((prev) => ({ ...prev, mensagem: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.mensagem)}
                  aria-describedby={errors.mensagem ? "contacto-mensagem-erro" : undefined}
                  className={
                    errors.mensagem
                      ? `${styles.textarea} ${styles.inputError}`
                      : styles.textarea
                  }
                  placeholder="Escreva a sua mensagem (mínimo 10 caracteres)..."
                  required
                />
                {errors.mensagem && (
                  <p id="contacto-mensagem-erro" role="alert" className={styles.fieldError}>
                    {errors.mensagem}
                  </p>
                )}
              </div>

              {/* Campo honeypot invisível para prevenção de spam */}
              <div className={styles.honeypot} aria-hidden="true">
                <label htmlFor="contacto-website">Website</label>
                <input
                  id="contacto-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className={styles.submitRow}>
                <button
                  type="submit"
                  className="v1-btn-primary"
                  disabled={submitState.status === "submitting"}
                >
                  {submitState.status === "submitting" ? "A enviar..." : "Enviar mensagem"}
                </button>
              </div>

              <div role="status" aria-live="polite" className={styles.feedbackRegion}>
                {submitState.status === "success" && (
                  <div className={styles.feedbackSuccess}>
                    <p>{submitState.message}</p>
                  </div>
                )}

                {submitState.status === "error" && (
                  <div className={styles.feedbackError}>
                    <p>{submitState.message}</p>
                  </div>
                )}

                {submitState.status === "fallback" && (
                  <div className={styles.feedbackFallback}>
                    <p>{submitState.message}</p>
                    <div className={styles.fallbackActions}>
                      <a
                        href={buildMailtoHref(email, mensagem)}
                        className="v1-btn-primary"
                      >
                        Abrir no cliente de email
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="v1-btn-secondary"
                      >
                        {copied ? "Endereço copiado" : "Copiar endereço"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
