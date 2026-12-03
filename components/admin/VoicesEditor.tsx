"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import { Field, Input, GhostButton } from "@/components/admin/Form";
import { LocalizedField } from "@/components/admin/LocalizedField";
import { UploadField } from "@/components/admin/UploadField";
import { AdminModal } from "@/components/admin/Modal";
import { SortableList, ListRow } from "@/components/admin/SortableList";
import { PageHeader, AdminCard, IconButton, ErrorBox } from "@/components/admin/ui";
import {
  saveVoiceSample,
  deleteVoiceSample,
  reorderItems,
} from "@/app/admin/actions";
import { findMissing } from "@/lib/localize";
import type { RawVoiceSample } from "@/lib/types";

function emptyVoice(order: number): RawVoiceSample {
  return {
    id: "",
    character: { pt: "", en: "" },
    specialty: { pt: "", en: "" },
    avatarGradient: "linear-gradient(135deg,#fd0757,#8d50fe)",
    initials: "",
    durationLabel: "0:00",
    order,
  };
}

export function VoicesManager({ initial }: { initial: RawVoiceSample[] }) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [draft, setDraft] = useState<RawVoiceSample | null>(null);
  const [showErrors, setShowErrors] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  useEffect(() => setItems(initial), [initial]);

  const isNew = draft !== null && !draft.id;

  function close() {
    setDraft(null);
    setShowErrors(false);
    setError(null);
  }

  function handleReorder(ids: string[]) {
    const map = new Map(items.map((i) => [i.id, i]));
    setItems(ids.map((id) => map.get(id)!).filter(Boolean));
    start(async () => {
      const r = await reorderItems("voice_samples", ids);
      if (!r.ok) {
        alert("Erro ao salvar a ordem: " + r.error);
        router.refresh();
      }
    });
  }

  function save() {
    if (!draft) return;
    const missing = findMissing([
      { label: "Personagem", value: draft.character },
      { label: "Especialidade", value: draft.specialty },
    ]);
    if (missing.length) {
      setShowErrors(true);
      setError(`Preencha PT e EN em: ${missing.join(", ")}.`);
      return;
    }
    setError(null);
    start(async () => {
      try {
        await saveVoiceSample({
          id: draft.id || undefined,
          character: draft.character,
          specialty: draft.specialty,
          audio_url: draft.audioUrl || null,
          photo_url: draft.photoUrl || null,
          avatar_gradient: draft.avatarGradient,
          initials: draft.initials,
          duration_label: draft.durationLabel,
          sort_order: draft.order,
        });
        close();
        router.refresh();
      } catch (e) {
        setError(e instanceof Error ? e.message : "Erro ao salvar.");
      }
    });
  }

  function remove(item: RawVoiceSample) {
    if (!confirm(`Remover "${item.character.pt}"? Esta ação não pode ser desfeita.`)) return;
    start(async () => {
      try {
        await deleteVoiceSample(item.id);
        router.refresh();
      } catch (e) {
        alert(e instanceof Error ? e.message : "Erro ao remover.");
      }
    });
  }

  return (
    <div className="max-w-5xl">
      <PageHeader
        title="Vozes"
        description="Gerencie seus registros de voz e os áudios de demonstração."
        action={
          <button
            type="button"
            onClick={() => setDraft(emptyVoice(items.length + 1))}
            className="btn-glow"
          >
            <Plus className="h-4 w-4" /> Nova voz
          </button>
        }
      />

      {items.length === 0 ? (
        <AdminCard className="py-12 text-center">
          <p className="text-sm text-dim">
            Nenhuma voz ainda. Clique em &quot;Nova voz&quot; para começar.
          </p>
        </AdminCard>
      ) : (
        <>
          <p className="mb-3 text-xs text-dim">
            Arraste pelo ícone ⠿ para reordenar. A ordem é salva automaticamente.
          </p>
          <SortableList
            items={items}
            onReorder={handleReorder}
            renderItem={(item) => (
              <ListRow>
                <div
                  className="relative grid h-12 w-12 flex-shrink-0 place-items-center overflow-hidden rounded-full font-display text-sm font-semibold text-white"
                  style={{ background: item.avatarGradient }}
                >
                  {item.photoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.photoUrl} alt="" className="h-full w-full object-cover" />
                  ) : (
                    item.initials
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {item.character.pt || "(sem nome)"}
                  </p>
                  <p className="truncate text-xs text-dim">
                    {item.specialty.pt}
                    {item.durationLabel && ` · ${item.durationLabel}`}
                    {!item.audioUrl && " · sem áudio"}
                  </p>
                </div>
                <IconButton onClick={() => setDraft(item)} aria-label="Editar">
                  <Pencil className="h-4 w-4" />
                </IconButton>
                <IconButton danger onClick={() => remove(item)} disabled={pending} aria-label="Remover">
                  <Trash2 className="h-4 w-4" />
                </IconButton>
              </ListRow>
            )}
          />
        </>
      )}

      <AnimatePresence>
        {draft && (
          <AdminModal wide onClose={close} title={isNew ? "Nova voz" : "Editar voz"}>
            <div className="space-y-4">
              <LocalizedField
                label="Personagem / registro"
                value={draft.character}
                onChange={(v) => setDraft({ ...draft, character: v })}
                showErrors={showErrors}
              />
              <LocalizedField
                label="Especialidade (ex.: Grave · Ameaçador)"
                value={draft.specialty}
                onChange={(v) => setDraft({ ...draft, specialty: v })}
                showErrors={showErrors}
              />
              <UploadField
                label="Áudio do sample"
                accept="audio/*"
                value={draft.audioUrl}
                onUploaded={(url) => setDraft({ ...draft, audioUrl: url })}
              />
              <UploadField
                label="Foto / arte (opcional)"
                accept="image/*"
                value={draft.photoUrl}
                onUploaded={(url) => setDraft({ ...draft, photoUrl: url })}
              />
              <div className="grid grid-cols-2 gap-3">
                <Field label="Iniciais" hint="Aparecem se não tiver foto">
                  <Input
                    value={draft.initials}
                    maxLength={2}
                    onChange={(e) => setDraft({ ...draft, initials: e.target.value })}
                  />
                </Field>
                <Field label="Duração" hint="Ex.: 0:24">
                  <Input
                    value={draft.durationLabel}
                    onChange={(e) => setDraft({ ...draft, durationLabel: e.target.value })}
                  />
                </Field>
              </div>

              {error && <ErrorBox>{error}</ErrorBox>}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={save}
                  disabled={pending}
                  className="btn-glow flex-1 justify-center disabled:opacity-50"
                >
                  {pending && <Loader2 className="h-4 w-4 animate-spin" />}
                  {isNew ? "Criar voz" : "Salvar alterações"}
                </button>
                <GhostButton onClick={close}>Cancelar</GhostButton>
              </div>
            </div>
          </AdminModal>
        )}
      </AnimatePresence>
    </div>
  );
}
