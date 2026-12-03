"use client";

import { useRef, useState } from "react";
import { Upload, Loader2, Check } from "lucide-react";
import { uploadFile } from "@/app/admin/actions";

interface UploadFieldProps {
  label: string;
  accept: string; // "image/*" | "audio/*"
  value?: string;
  onUploaded: (url: string) => void;
  hint?: string;
}

// Faz upload para o bucket "media" e devolve a URL pública via onUploaded.
export function UploadField({ label, accept, value, onUploaded, hint }: UploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");

  async function handle(file: File) {
    setState("loading");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const url = await uploadFile(fd);
      if (url) {
        onUploaded(url);
        setState("done");
      } else {
        setState("idle");
      }
    } catch {
      setState("idle");
      alert("Falha no upload. Verifique se você está logado e tente de novo.");
    }
  }

  const isImage = accept.startsWith("image");

  return (
    <div className="flex flex-col">
      <span className="mb-1.5 block text-xs uppercase tracking-wider text-dim">{label}</span>
      <div className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.04] p-2.5">
        {value && isImage && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={value}
            alt="preview"
            className="h-12 w-12 rounded-lg border border-line object-cover"
          />
        )}
        {value && !isImage && <audio src={value} controls className="h-9 min-w-0 max-w-[220px]" />}
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="ml-auto inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.04] px-3 py-2 text-xs uppercase tracking-wider text-body transition-colors hover:bg-white/[0.08]"
        >
          {state === "loading" ? (
            <Loader2 size={14} className="animate-spin" />
          ) : state === "done" ? (
            <Check size={14} className="text-green-400" />
          ) : (
            <Upload size={14} />
          )}
          {value ? "Trocar arquivo" : "Enviar arquivo"}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handle(f);
          }}
        />
      </div>
      {hint && <span className="mt-1 block text-[11px] text-dim/70">{hint}</span>}
    </div>
  );
}
