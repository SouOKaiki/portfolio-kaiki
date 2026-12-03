"use client";

import type { Localized } from "@/lib/types";
import { fieldClass } from "@/components/admin/styles";
import { cn } from "@/lib/utils";

// Edita um texto nos dois idiomas, lado a lado.
// `showErrors` (vindo da validação ao salvar) destaca em vermelho o campo vazio.
export function LocalizedField({
  label,
  value,
  onChange,
  textarea = false,
  showErrors = false,
}: {
  label: string;
  value: Localized;
  onChange: (v: Localized) => void;
  textarea?: boolean;
  showErrors?: boolean;
}) {
  const Tag = textarea ? "textarea" : "input";
  const ptEmpty = showErrors && !value.pt.trim();
  const enEmpty = showErrors && !value.en.trim();

  const cls = (err: boolean) =>
    cn(
      fieldClass,
      textarea && "min-h-[80px] resize-y",
      err && "border-red-500/60 focus:border-red-500/60 focus:ring-red-500/20"
    );

  return (
    <div className="flex flex-col">
      <span className="mb-1.5 block text-xs uppercase tracking-wider text-dim">{label}</span>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <span className="text-[10px] uppercase tracking-wider text-faint">🇧🇷 Português</span>
          <Tag
            value={value.pt}
            onChange={(e) => onChange({ ...value, pt: (e.target as HTMLInputElement).value })}
            className={cls(ptEmpty)}
          />
          {ptEmpty && <span className="text-[11px] text-red-400">Preencha o português.</span>}
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[10px] uppercase tracking-wider text-faint">🇺🇸 English</span>
          <Tag
            value={value.en}
            onChange={(e) => onChange({ ...value, en: (e.target as HTMLInputElement).value })}
            className={cls(enEmpty)}
          />
          {enEmpty && <span className="text-[11px] text-red-400">Fill in the English.</span>}
        </div>
      </div>
    </div>
  );
}
