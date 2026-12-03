"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { fieldClass } from "@/components/admin/styles";

// Campos do painel no padrão do admin da Tokaira.

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs uppercase tracking-wider text-dim">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-[11px] text-dim/70">{hint}</span>}
    </label>
  );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={cn(fieldClass, props.className)} />;
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea {...props} className={cn(fieldClass, "min-h-[80px] resize-y", props.className)} />
  );
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select {...props} className={cn(fieldClass, "cursor-pointer appearance-none", props.className)} />
  );
}

export function PrimaryButton({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      {...props}
      className={cn("btn-glow justify-center disabled:opacity-50", className)}
    >
      {children}
    </button>
  );
}

export function GhostButton({
  children,
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      {...props}
      className={cn("btn-ghost justify-center disabled:opacity-50", className)}
    >
      {children}
    </button>
  );
}
