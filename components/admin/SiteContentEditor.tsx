"use client";

import { useState, useTransition } from "react";
import { Save, Check, Loader2 } from "lucide-react";
import { Field, Input } from "@/components/admin/Form";
import { LocalizedField } from "@/components/admin/LocalizedField";
import { UploadField } from "@/components/admin/UploadField";
import { PageHeader, AdminCard, ErrorBox } from "@/components/admin/ui";
import { saveSiteContent } from "@/app/admin/actions";
import { findMissing } from "@/lib/localize";
import type { RawSiteContent } from "@/lib/types";

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-pink">
      {children}
    </h3>
  );
}

export function SiteContentEditor({ initial }: { initial: RawSiteContent }) {
  const [hero, setHero] = useState(initial.hero);
  const [stats, setStats] = useState(initial.stats);
  const [contact, setContact] = useState(initial.contact);
  const [pending, start] = useTransition();
  const [saved, setSaved] = useState(false);
  const [showErrors, setShowErrors] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function save() {
    // Reúne todos os campos bilíngues e exige PT + EN em cada um.
    const missing = findMissing([
      ...stats.map((s, i) => ({ label: `Rótulo do número ${i + 1}`, value: s.label })),
      { label: "Título de contato", value: contact.headline },
      { label: "Texto de contato", value: contact.text },
    ]);
    if (missing.length) {
      setShowErrors(true);
      setError(`Faltam PT e/ou EN em: ${missing.join(", ")}.`);
      return;
    }
    setShowErrors(false);
    setError(null);
    start(async () => {
      try {
        await saveSiteContent({ hero: {reelUrl: hero.reelUrl}, stats, contact });
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Erro ao salvar.");
      }
    });
  }

  return (
    <div className="max-w-3xl">
      <PageHeader
        title="Conteúdo do site"
        description="Textos e informações da página inicial."
      />

      <div className="space-y-4">
        <AdminCard className="space-y-4">
          <SectionTitle>Início</SectionTitle>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <UploadField
              label="Sua foto"
              accept="image/*"
              value={hero.photoUrl}
              onUploaded={(url) => setHero({ ...hero, photoUrl: url })}
            />
            <Field label="Seu nome">
              <Input value={hero.name} onChange={(e) => setHero({ ...hero, name: e.target.value })} />
            </Field>
          </div>
          <LocalizedField
            label="Título (parte fixa)"
            value={hero.titleLead}
            onChange={(v) => setHero({ ...hero, titleLead: v })}
            showErrors={showErrors}
          />
          <LocalizedField
            label="Título (palavra em destaque)"
            value={hero.titleHighlight}
            onChange={(v) => setHero({ ...hero, titleHighlight: v })}
            showErrors={showErrors}
          />
          <LocalizedField
            label="Descrição"
            textarea
            value={hero.subtitle}
            onChange={(v) => setHero({ ...hero, subtitle: v })}
            showErrors={showErrors}
          />
          <LocalizedField
            label="Texto do botão de registro de voz"
            value={hero.primaryCtaLabel}
            onChange={(v) => setHero({ ...hero, primaryCtaLabel: v })}
            showErrors={showErrors}
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <UploadField
              label="Áudio do registro de voz"
              hint="Ou cole um link ao lado"
              accept="audio/*,video/*"
              value={hero.reelUrl}
              onUploaded={(url) => setHero({ ...hero, reelUrl: url })}
            />
            <Field label="Link do registro" hint="Arquivo de áudio HTTPS, ou use o envio">
              <Input
                value={hero.reelUrl}
                onChange={(e) => setHero({ ...hero, reelUrl: e.target.value })}
                placeholder="https://..."
              />
            </Field>
          </div>
        </AdminCard>

        <AdminCard>
          <SectionTitle>Números</SectionTitle>
          <div className="space-y-3">
            {stats.map((s, i) => (
              <div key={i} className="space-y-3 rounded-xl border border-line p-4">
                <Field label="Valor (ex.: 120+)">
                  <Input
                    value={s.value}
                    onChange={(e) => {
                      const next = [...stats];
                      next[i] = { ...s, value: e.target.value };
                      setStats(next);
                    }}
                  />
                </Field>
                <LocalizedField
                  label="Rótulo"
                  value={s.label}
                  onChange={(v) => {
                    const next = [...stats];
                    next[i] = { ...s, label: v };
                    setStats(next);
                  }}
                  showErrors={showErrors}
                />
              </div>
            ))}
          </div>
        </AdminCard>

        <AdminCard className="space-y-4">
          <SectionTitle>Contato</SectionTitle>
          <LocalizedField
            label="Título da seção de contato"
            value={contact.headline}
            onChange={(v) => setContact({ ...contact, headline: v })}
            showErrors={showErrors}
          />
          <LocalizedField
            label="Texto da chamada de contato"
            textarea
            value={contact.text}
            onChange={(v) => setContact({ ...contact, text: v })}
            showErrors={showErrors}
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Field label="E-mail">
              <Input
                value={contact.email}
                onChange={(e) => setContact({ ...contact, email: e.target.value })}
              />
            </Field>
            <Field label="Telefone">
              <Input
                value={contact.phone}
                onChange={(e) => setContact({ ...contact, phone: e.target.value })}
              />
            </Field>
            <Field label="Localização">
              <Input
                value={contact.location}
                onChange={(e) => setContact({ ...contact, location: e.target.value })}
              />
            </Field>
            {contact.socials.map((soc, i) => soc.platform !== "instagram" && (
              <Field key={soc.platform} label={`Link ${soc.platform}`}>
                <Input
                  value={soc.url}
                  onChange={(e) => {
                    const next = [...contact.socials];
                    next[i] = { ...soc, url: e.target.value };
                    setContact({ ...contact, socials: next });
                  }}
                />
              </Field>
            ))}
          </div>
        </AdminCard>

        {error && <ErrorBox>{error}</ErrorBox>}

        <div className="flex items-center gap-4 pt-2">
          <button
            type="button"
            onClick={save}
            disabled={pending}
            className="btn-glow justify-center disabled:opacity-50"
          >
            {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {pending ? "Salvando..." : "Salvar tudo"}
          </button>
          {saved && (
            <span className="inline-flex items-center gap-1.5 text-sm text-green-400">
              <Check className="h-4 w-4" /> Salvo!
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
