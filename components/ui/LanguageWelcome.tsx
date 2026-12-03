"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLang } from "@/lib/i18n/LanguageProvider";
import type { Lang } from "@/lib/i18n/dict";

// Pop-up de boas-vindas para escolher idioma na primeira visita.
// `show` (vindo do servidor, via cookie) só DEFINE se o modal aparece no
// primeiro render. A partir daí, o estado de aberto/fechado é LOCAL — assim
// a animação de saída roda na hora em que o usuário clica, sem depender do
// router.refresh() que demora um pouquinho.
export function LanguageWelcome({ show }: { show: boolean }) {
  const { setLang } = useLang();
  const [open, setOpen] = useState(show);

  function choose(l: Lang) {
    setOpen(false); // fecha imediatamente (com animação)
    setLang(l); // persiste o cookie e dispara o refresh dos dados
  }

  return (
    <AnimatePresence>
      {open && <Modal onChoose={choose} />}
    </AnimatePresence>
  );
}

function Modal({ onChoose }: { onChoose: (l: Lang) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[300] flex items-center justify-center bg-black/70 p-6 backdrop-blur-md"
    >
      <motion.div
        initial={{ scale: 0.94, y: 12 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.94, y: 8, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="glass-card relative w-full max-w-[400px] overflow-hidden p-8 text-center"
      >
        <span className="pointer-events-none absolute -top-24 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-purple/30 blur-3xl" />

        <h2 className="relative mb-1 font-display text-[1.5rem] font-semibold tracking-[-0.01em]">
          Escolha seu idioma
        </h2>
        <p className="relative mb-7 text-[14px] font-light text-dim">
          Choose your language
        </p>

        <div className="relative flex flex-col gap-3">
          <button
            onClick={() => onChoose("pt")}
            className="flex items-center justify-center gap-2 rounded-md bg-brand-gradient px-5 py-3.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition hover:shadow-glow-lg"
          >
            🇧🇷 Português
          </button>
          <button
            onClick={() => onChoose("en")}
            className="flex items-center justify-center gap-2 rounded-md border border-line-strong bg-glass px-5 py-3.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-body transition hover:bg-glass-strong"
          >
            🇺🇸 English
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
