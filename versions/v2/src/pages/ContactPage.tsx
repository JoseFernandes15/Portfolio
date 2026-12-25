import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { IDENTITY, ROUTE_META } from "../data/portfolio";
import { useDocumentMeta } from "../hooks/useDocumentMeta";
import styles from "./ContactPage.module.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_EMAIL_LEN = 254;
const MIN_MSG_LEN = 10;
const MAX_MSG_LEN = 2000;

interface FormErrors {
  email?: string;
  mensagem?: string;
}

type CopyState = "idle" | "copied" | "failed";

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "fallback"; message: string }
  | { status: "error"; message: string };

function validateContactForm(email: string, mensagem: string): FormErrors {
  const errors: FormErrors = {};
  const trimmedEmail = email.trim();
  const trimmedMsg = mensagem.trim();

  if (!trimmedEmail) {
    errors.email = "Por favor, introduza o seu endereço de email.";
  } else if (
    trimmedEmail.length > MAX_EMAIL_LEN ||
    !EMAIL_PATTERN.test(trimmedEmail)
  ) {
    errors.email = "Por favor, introduza um endereço de email válido.";
  }

  if (!trimmedMsg) {
    errors.mensagem = "Por favor, introduza uma mensagem.";
  } else if (trimmedMsg.length < MIN_MSG_LEN) {
    errors.mensagem = `A mensagem deve ter pelo menos ${MIN_MSG_LEN} caracteres.`;
  } else if (trimmedMsg.length > MAX_MSG_LEN) {
    errors.mensagem = `A mensagem não pode exceder ${MAX_MSG_LEN} caracteres.`;
  }

  return errors;
}

function buildPrefilledMailto(email: string, mensagem: string): string {
  const subject = encodeURIComponent("Contacto — Portfólio José Fernandes");
  const bodyLines = [
    mensagem.trim(),
    "",
    `Responder para: ${email.trim()}`,
  ].join("\n");
  const body = encodeURIComponent(bodyLines);
  return `${IDENTITY.mailtoHref}?subject=${subject}&body=${body}`;
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Continua para fallback via seleção temporária
    }
  }

  if (typeof document === "undefined" || typeof document.execCommand !== "function") {
    return false;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "true");
  textarea.className = "v2-sr-only";
  document.body.appendChild(textarea);

  let succeeded = false;
  try {
    textarea.select();
    succeeded = document.execCommand("copy");
  } catch {
    succeeded = false;
  } finally {
    document.body.removeChild(textarea);
  }

  return succeeded;
}

export function ContactPage() {
  useDocumentMeta(ROUTE_META.contact);

  const emailId = useId();
  const emailErrId = useId();
  const msgId = useId();
  const msgErrId = useId();
  const honeypotId = useId();

  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const copyTimerRef = useRef<number | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);
  const messageInputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = null;
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }

    const ok = await copyTextToClipboard(IDENTITY.email);
    setCopyState(ok ? "copied" : "failed");

    copyTimerRef.current = window.setTimeout(() => {
      setCopyState("idle");
      copyTimerRef.current = null;
    }, 3200);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateContactForm(email, mensagem);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitState({ status: "idle" });
      if (nextErrors.email) {
        emailInputRef.current?.focus();
      } else if (nextErrors.mensagem) {
        messageInputRef.current?.focus();
      }
      return;
    }

    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          mensagem: mensagem.trim(),
          website,
        }),
      });

      const contentType = response.headers.get("content-type") ?? "";
      const payload = contentType.includes("application/json")
        ? ((await response.json()) as {
            ok?: boolean;
            mode?: string;
            message?: string;
          })
        : null;

      if (response.ok && payload?.ok) {
        setSubmitState({
          status: "success",
          message:
            payload.message ?? "A sua mensagem foi enviada com sucesso.",
        });
        setEmail("");
        setMensagem("");
        setWebsite("");
        setErrors({});
        return;
      }

      if (
        response.status === 501 ||
        response.status === 404 ||
        payload?.mode === "mailto_fallback"
      ) {
        setSubmitState({
          status: "fallback",
          message:
            payload?.message ??
            "O servidor de envio automático não está ativo neste ambiente. A sua mensagem foi mantida abaixo para envio direto pelo seu cliente de email.",
        });
        return;
      }

      setSubmitState({
        status: "error",
        message:
          payload?.message ??
          "Não foi possível enviar a mensagem neste momento. Pode utilizar o endereço direto geral@josefernandes.dev.",
      });
    } catch {
      setSubmitState({
        status: "fallback",
        message:
          "O serviço de envio automático está indisponível neste ambiente estático. Pode abrir a mensagem preenchida no seu cliente de email ou copiar o endereço.",
      });
    }
  };

  const prefilledMailto = buildPrefilledMailto(email, mensagem);
  const copyButtonLabel =
    copyState === "copied"
      ? "Endereço copiado"
      : copyState === "failed"
        ? "Cópia indisponível"
        : "Copiar endereço";

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Contacto</h1>
        <p className={styles.lead}>
          Disponível por email direto ou através do formulário abaixo. Todas as
          mensagens chegam a {IDENTITY.email}.
        </p>
      </header>

      <section
        className={styles.grid}
        aria-label="Canais de contacto e formulário"
      >
        {/* Bloco esquerdo: Acesso direto */}
        <div className={styles.directColumn}>
          <div className={styles.directBlock}>
            <h2 className={styles.blockTitle}>Acesso direto</h2>

            <div className={styles.emailBox}>
              <a href={IDENTITY.mailtoHref} className={styles.emailDisplay}>
                {IDENTITY.email}
              </a>

              <div className={styles.emailActions}>
                <button
                  type="button"
                  className={
                    copyState === "copied"
                      ? `${styles.copyButton} ${styles.copyButtonCopied}`
                      : styles.copyButton
                  }
                  onClick={handleCopyEmail}
                >
                  {copyButtonLabel}
                </button>
                <a href={IDENTITY.mailtoHref} className={styles.mailtoButton}>
                  Abrir cliente de email
                </a>
              </div>

              <span className="v2-sr-only" role="status" aria-live="polite">
                {copyState === "copied"
                  ? `Endereço ${IDENTITY.email} copiado para a área de transferência.`
                  : copyState === "failed"
                    ? `Não foi possível copiar automaticamente. Endereço: ${IDENTITY.email}.`
                    : ""}
              </span>
            </div>

            <dl className={styles.channelList}>
              <div className={styles.channelRow}>
                <dt className={styles.channelTerm}>LinkedIn</dt>
                <dd className={styles.channelDesc}>
                  <a
                    href={IDENTITY.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.channelLink}
                    aria-label="Perfil no LinkedIn de José Pedro Fernandes"
                  >
                    linkedin.com/in/josé-pedro-fernandes
                  </a>
                </dd>
              </div>

              <div className={styles.channelRow}>
                <dt className={styles.channelTerm}>GitHub</dt>
                <dd className={styles.channelDesc}>
                  <a
                    href={IDENTITY.githubRepoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.channelLink}
                  >
                    github.com/JoseFernandes15/Portfolio
                  </a>
                </dd>
              </div>

              <div className={styles.channelRow}>
                <dt className={styles.channelTerm}>Localização</dt>
                <dd className={styles.channelDesc}>
                  {IDENTITY.location} ({IDENTITY.timezone})
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Bloco direito: Câmara de formulário (#11222B) */}
        <div className={styles.formColumn}>
          <div className={styles.formChamber}>
            <h2 className={styles.blockTitle}>Enviar mensagem</h2>

            <form
              onSubmit={handleSubmit}
              noValidate
              className={styles.form}
              aria-describedby="estado-envio-formulario"
            >
              {/* Campo honeypot oculto para proteção anti-spam */}
              <div className="v2-sr-only" aria-hidden="true">
                <label htmlFor={honeypotId}>Website</label>
                <input
                  id={honeypotId}
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor={emailId} className={styles.label}>
                  Endereço de email
                </label>
                <input
                  ref={emailInputRef}
                  id={emailId}
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={MAX_EMAIL_LEN}
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? emailErrId : undefined}
                  className={
                    errors.email
                      ? `${styles.input} ${styles.inputError}`
                      : styles.input
                  }
                  placeholder="nome@exemplo.pt"
                />
                {errors.email && (
                  <p id={emailErrId} role="alert" className={styles.errorText}>
                    {errors.email}
                  </p>
                )}
              </div>

              <div className={styles.field}>
                <div className={styles.labelRow}>
                  <label htmlFor={msgId} className={styles.label}>
                    Mensagem
                  </label>
                  <span className={`${styles.charCount} v2-tabular`}>
                    {mensagem.trim().length} / {MAX_MSG_LEN}
                  </span>
                </div>
                <textarea
                  ref={messageInputRef}
                  id={msgId}
                  name="mensagem"
                  rows={6}
                  maxLength={MAX_MSG_LEN}
                  required
                  value={mensagem}
                  onChange={(e) => {
                    setMensagem(e.target.value);
                    if (errors.mensagem) {
                      setErrors((prev) => ({ ...prev, mensagem: undefined }));
                    }
                  }}
                  aria-invalid={Boolean(errors.mensagem)}
                  aria-describedby={errors.mensagem ? msgErrId : undefined}
                  className={
                    errors.mensagem
                      ? `${styles.textarea} ${styles.inputError}`
                      : styles.textarea
                  }
                  placeholder="Descreva brevemente o contexto ou questão que pretende abordar."
                />
                {errors.mensagem && (
                  <p id={msgErrId} role="alert" className={styles.errorText}>
                    {errors.mensagem}
                  </p>
                )}
              </div>

              <div className={styles.submitRow}>
                <button
                  type="submit"
                  className={styles.submitButton}
                  disabled={submitState.status === "submitting"}
                >
                  {submitState.status === "submitting"
                    ? "A enviar..."
                    : "Enviar mensagem"}
                </button>
              </div>

              <div
                id="estado-envio-formulario"
                role="status"
                aria-live="polite"
                className={styles.feedbackRegion}
              >
                {submitState.status === "success" && (
                  <p className={styles.successBox}>{submitState.message}</p>
                )}

                {submitState.status === "error" && (
                  <p className={styles.errorBox}>{submitState.message}</p>
                )}

                {submitState.status === "fallback" && (
                  <div className={styles.fallbackBox}>
                    <p className={styles.fallbackText}>{submitState.message}</p>
                    <div className={styles.fallbackActions}>
                      <a href={prefilledMailto} className={styles.fallbackMailto}>
                        Abrir no cliente de email
                      </a>
                      <button
                        type="button"
                        className={styles.copyButton}
                        onClick={handleCopyEmail}
                      >
                        {copyButtonLabel}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
