"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Loader2, Mail, Send, X } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { useT } from "@/lib/i18n/LanguageProvider";
import { sendContactEmail } from "@/app/contact-actions";
import type { SiteContent } from "@/lib/types";

/** Outros botões (ex.: "Contato" do menu) pedem para abrir o formulário com este evento. */
export const OPEN_CONTACT_EVENT = "souokaiki:open-contact";

export function openContactForm() {
  window.dispatchEvent(new Event(OPEN_CONTACT_EVENT));
  document.getElementById("contato")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

const EASE = [0.22, 1, 0.36, 1] as const;

const fieldClass =
  "w-full rounded-md border border-white/[0.12] bg-black/25 px-4 py-3 text-sm text-body " +
  "placeholder:text-dim/50 outline-none transition-all " +
  "focus:border-pink/60 focus:ring-2 focus:ring-pink/20";
const labelClass = "mb-1.5 block text-[11px] uppercase tracking-[0.12em] text-dim";

/**
 * Faixa de contato que, ao clicar em "Falar comigo", se expande e vira o
 * formulário (mesmo modelo do site da Tokaira).
 */
export function Contact({ content }: { content: SiteContent }) {
  const t = useT();
  const { contact } = content;
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const firstFieldRef = useRef<HTMLInputElement>(null);

  // Altura animada: mede o conteúdo e anima a caixa até ela
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | "auto">("auto");
  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  function openForm(focus = true) {
    setOpen(true);
    setStatus((s) => (s === "success" ? "idle" : s));
    if (focus) {
      setTimeout(() => firstFieldRef.current?.focus({ preventScroll: true }), 500);
    }
  }

  useEffect(() => {
    const onOpen = () => openForm();
    window.addEventListener(OPEN_CONTACT_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_CONTACT_EVENT, onOpen);
  }, []);

  function handleSubmit(formData: FormData) {
    setStatus("idle");
    setErrorMsg(null);
    start(async () => {
      const result = await sendContactEmail(formData);
      if (result.ok) {
        setStatus("success");
        return;
      }
      // Envio por e-mail não configurado: abre o app de e-mail já preenchido
      if (result.error === "EMAIL_NOT_CONFIGURED") {
        const name = formData.get("name")?.toString() ?? "";
        const email = formData.get("email")?.toString() ?? "";
        const subject = formData.get("subject")?.toString() ?? "";
        const message = formData.get("message")?.toString() ?? "";
        const body = encodeURIComponent(`${message}\n\n${name} (${email})`);
        const subj = encodeURIComponent(subject || `Contato de ${name}`);
        window.location.href = `mailto:${contact.email}?subject=${subj}&body=${body}`;
        return;
      }
      setStatus("error");
      setErrorMsg(result.error);
    });
  }

  return (
    <section id="contato" className="mx-auto max-w-[1200px] scroll-mt-24 px-7 py-[120px]">
      <Reveal>
        <motion.div
          animate={{ height }}
          transition={{ duration: 0.55, ease: EASE }}
          className="relative overflow-hidden rounded-xl border border-line-strong bg-gradient-to-br from-pink/[0.12] to-purple/[0.12] backdrop-blur-xl"
        >
          {/* Glow superior */}
          <span className="pointer-events-none absolute -top-[150px] left-1/2 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-purple opacity-30 blur-[130px]" />
          {/* Camada extra de rosa quando vira formulário */}
          <motion.div
            aria-hidden
            initial={false}
            animate={{ opacity: open ? 1 : 0 }}
            transition={{ duration: 0.5 }}
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-pink/[0.14] via-transparent to-purple/[0.12]"
          />

          <div ref={contentRef} className="relative">
            <AnimatePresence mode="wait" initial={false}>
              {!open ? (
                <motion.div
                  key="cta"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className="px-6 py-[70px] text-center sm:px-[50px]"
                >
                  <h2 className="mb-[18px] whitespace-pre-line font-display text-[clamp(2rem,5vw,3.2rem)] font-semibold uppercase leading-[1.05] tracking-[-0.01em]">
                    {contact.headline}
                  </h2>
                  <p className="mx-auto mb-9 max-w-[480px] text-[15px] leading-relaxed text-dim md:text-[16px]">
                    {contact.text}
                  </p>
                  <button type="button" onClick={() => openForm()} className="btn-glow">
                    <Mail size={18} />
                    {t("contact.cta")}
                  </button>
                </motion.div>
              ) : status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="px-6 py-14 text-center"
                >
                  <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-full bg-brand-gradient shadow-glow">
                    <Check className="h-6 w-6 text-white" />
                  </div>
                  <p className="mb-6 text-body">{t("contact.success")}</p>
                  <button type="button" onClick={() => setOpen(false)} className="btn-ghost">
                    {t("contact.close")}
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35, delay: 0.1 }}
                  className="px-6 py-8 sm:px-9 sm:py-10"
                >
                  <div className="mx-auto max-w-2xl">
                    <div className="mb-6 flex items-start justify-between gap-4">
                      <div>
                        <h2 className="mb-1 font-display text-2xl font-semibold uppercase tracking-[-0.01em] sm:text-3xl">
                          {t("contact.formTitle")}
                        </h2>
                        <p className="text-sm text-dim">{t("contact.formSubtitle")}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setOpen(false)}
                        aria-label={t("contact.close")}
                        className="shrink-0 rounded-md border border-white/[0.10] bg-white/[0.06] p-2 transition-colors hover:bg-white/[0.12]"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    <form action={handleSubmit} className="space-y-4">
                      <div className="grid gap-4 sm:grid-cols-2">
                        <label className="block">
                          <span className={labelClass}>{t("contact.name")}</span>
                          <input ref={firstFieldRef} name="name" required className={fieldClass} />
                        </label>
                        <label className="block">
                          <span className={labelClass}>{t("contact.email")}</span>
                          <input name="email" type="email" required className={fieldClass} />
                        </label>
                      </div>

                      <label className="block">
                        <span className={labelClass}>{t("contact.subject")}</span>
                        <input name="subject" className={fieldClass} />
                      </label>

                      <label className="block">
                        <span className={labelClass}>{t("contact.message")}</span>
                        <textarea
                          name="message"
                          required
                          rows={5}
                          placeholder={t("contact.messagePh")}
                          className={`${fieldClass} min-h-[120px] resize-y`}
                        />
                      </label>

                      {status === "error" && (
                        <p className="rounded-md border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-400">
                          {t("contact.error")}
                          {errorMsg && <span className="mt-1 block text-xs opacity-70">{errorMsg}</span>}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={pending}
                        className="btn-glow w-full justify-center disabled:opacity-50"
                      >
                        {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                        {pending ? t("contact.sending") : t("contact.submit")}
                      </button>

                      <p className="pt-1 text-center text-xs text-dim">
                        {t("contact.orEmail")}{" "}
                        <a
                          href={`mailto:${contact.email}`}
                          className="inline-flex items-center gap-1 text-pink hover:underline"
                        >
                          <Mail className="h-3 w-3" /> {contact.email}
                        </a>
                      </p>
                    </form>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </Reveal>
    </section>
  );
}
