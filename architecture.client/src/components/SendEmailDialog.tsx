import { useMemo, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import "./SendEmailDialog.css";
import { API_BASE_URL } from "../config/apiConfig";

type SendEmailDialogProps = {
  buttonLabel?: string;
  dialogTitle?: string;
};

type EmailRequest = {
  FromEmail?: string;
  Subject?: string;
  Message?: string;
};

export default function SendEmailDialog({
  dialogTitle = "Изпращане на имейл",
}: SendEmailDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const [fromEmail, setFromEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const canSend = useMemo(() => {
    return fromEmail.trim().length > 0 && message.trim().length > 0 && !isSending;
  }, [fromEmail, message, isSending]);

  const open = () => {
    setError(null);
    setSuccess(null);
    dialogRef.current?.showModal();
  };

  const close = () => {
    dialogRef.current?.close();
  };

  const send = async () => {
    setError(null);
    setSuccess(null);

    const payload: EmailRequest = {
      FromEmail: fromEmail.trim(),
      Subject: subject.trim() || undefined,
      Message: message.trim(),
    };

    if (!payload.FromEmail || !payload.Message) return;

    try {
      setIsSending(true);

      const res = await fetch(`${API_BASE_URL}/contact-me/send`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        setError("Грешка при изпращане. Моля, опитайте отново.");
        return;
      }

      const ok = (await res.json()) as boolean;
      if (!ok) {
        setError("Имейлът не беше изпратен. Моля, опитайте отново.");
        return;
      }

      setSuccess("Изпратено успешно.");
      setSubject("");
      setMessage("");
      setFromEmail("");
      window.setTimeout(() => close(), 600);
    } catch {
      setError("Грешка при изпращане. Моля, опитайте отново.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <>
    <a href="#" onClick={open}>
        <FontAwesomeIcon icon={faEnvelope} aria-hidden="true" />
    </a>

      <dialog
        ref={dialogRef}
        className="send-email-dialog"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="send-email-dialog-content">
          <h3>{dialogTitle}</h3>

          <div className="form-row">
            <label htmlFor="email-from">Вашият имейл</label>
            <input
              id="email-from"
              type="email"
              value={fromEmail}
              onChange={(e) => setFromEmail(e.target.value)}
              placeholder="name@example.com"
              autoComplete="email"
            />
          </div>

          <div className="form-row">
            <label htmlFor="email-subject">Тема</label>
            <input
              id="email-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
          </div>

          <div className="form-row">
            <label htmlFor="email-message">Съобщение</label>
            <textarea
              id="email-message"
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          {error && <div className="form-error">{error}</div>}
          {success && <div className="form-success">{success}</div>}

          <div className="dialog-actions">
            <button type="button" onClick={send} disabled={!canSend}>
              {isSending ? "Изпращане..." : "Изпрати"}
            </button>

            <button type="button" onClick={close} disabled={isSending}>
              Отказ
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}