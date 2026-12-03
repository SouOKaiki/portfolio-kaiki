"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { Plus, Pencil, Trash2, Loader2 } from "lucide-react";
import { Field, Input, Select, GhostButton } from "@/components/admin/Form";
import { LocalizedField } from "@/components/admin/LocalizedField";
import { UploadField } from "@/components/admin/UploadField";
import { AdminModal } from "@/components/admin/Modal";
import { SortableList, ListRow } from "@/components/admin/SortableList";
import { PageHeader, AdminCard, IconButton, ErrorBox } from "@/components/admin/ui";
import {
  savePortfolioItem,
  deletePortfolioItem,
  reorderItems,
} from "@/app/admin/actions";
import { findMissing } from "@/lib/localize";
import type { RawPortfolioItem, PortfolioCategory } from "@/lib/types";

const CATEGORIES: PortfolioCategory[] = [
  "Animação",
  "Anime",
  "Games",
  "Indie",
  "Comercial",
  "Documentário",
];

function emptyItem(order: number): RawPortfolioItem {
  return {
    id: "",
    title: { pt: "", en: "" },
    category: "Animação",
    role: { pt: "", en: "" },
    posterGradient: "linear-gradient(135deg,#3a0a2a,#7a1145)",
    order,
  };
}

export function PortfolioManager({ initial }: { initial: RawPortfolioItem[] }) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [draft, setDraft] = useState<RawPortfolioItem | null>(null);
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
      const r = await reorderItems("portfolio_items", ids);
      if (!r.ok) {
        alert("Erro ao salvar a ordem: " + r.error);
        router.refresh();
      }
    });
  }

  function save() {
    if (!draft) return;
    const missing = findMissing([
      { label: "Título", value: draft.title },
      { label: "Função / descrição", value: draft.role },
    ]);
    if (missing.length) {
      setShowErrors(true);
      setError(`Preencha PT e EN em: ${missing.join(", ")}.`);
      return;
    }
    setError(null);
    start(async () => {
      try {
        await savePortfolioItem({
          id: draft.id || undefined,
          title: draft.title,
          category: draft.category,
          role: draft.role,
          video_url: draft.videoUrl || null,
          poster_url: draft.posterUrl || null,
          poster_gradient: draft.posterGradient,
          sort_order: draft.order,
        });
        close();
        router.refresh();
      } catch (e) {
        setError(e instanceof Error ? e.message : "Erro ao salvar.");
      }
    });
  }

  function remove(item: RawPortfolioItem) {
    if (!confirm(`Remover "${item.title.pt}"? Esta ação não pode ser desfeita.`)) return;
    start(async () => {
      try {
        await deletePortfolioItem(item.id);
        router.refresh();
      } catch (e) {
        alert(e instanceof Error ? e.message : "Erro ao remover.");
      }
    });
  }

  return (
    <div className="max-w-5xl">
      <PageHeader
        title="Portfólio"
        description="Gerencie os trabalhos exibidos no site."
        action={
          <button
            type="button"
            onClick={() => setDraft(emptyItem(items.length + 1))}
            className="btn-glow"
          >
            <Plus className="h-4 w-4" /> Novo trabalho
          </button>
        }
      />

      {items.length === 0 ? (
        <AdminCard className="py-12 text-center">
          <p className="text-sm text-dim">
            Nenhum trabalho ainda. Clique em &quot;Novo trabalho&quot; para começar.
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
                  className="relative h-14 w-10 flex-shrink-0 overflow-hidden rounded-md border border-line"
                  style={{ background: item.posterGradient }}
                >
                  {item.posterUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={item.posterUrl} alt="" className="h-full w-full object-cover" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{item.title.pt || "(sem título)"}</p>
                  <p className="truncate text-xs text-dim">
                    {item.category}
                    {item.role.pt && ` · ${item.role.pt}`}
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
          <AdminModal wide onClose={close} title={isNew ? "Novo trabalho" : "Editar trabalho"}>
            <div className="space-y-4">
              <LocalizedField
                label="Título"
                value={draft.title}
                onChange={(v) => setDraft({ ...draft, title: v })}
                showErrors={showErrors}
              />
              <LocalizedField
                label="Função / descrição"
                value={draft.role}
                onChange={(v) => setDraft({ ...draft, role: v })}
                showErrors={showErrors}
              />
              <Field label="Categoria">
                <Select
                  value={draft.category}
                  onChange={(e) =>
                    setDraft({ ...draft, category: e.target.value as PortfolioCategory })
                  }
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c} className="bg-ink-900">
                      {c}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Link do vídeo" hint="YouTube, Vimeo, Drive...">
                <Input
                  value={draft.videoUrl ?? ""}
                  onChange={(e) => setDraft({ ...draft, videoUrl: e.target.value })}
                  placeholder="https://..."
                />
              </Field>
              <UploadField
                label="Pôster"
                hint="Imagem em pé (2:3)"
                accept="image/*"
                value={draft.posterUrl}
                onUploaded={(url) => setDraft({ ...draft, posterUrl: url })}
              />

              {error && <ErrorBox>{error}</ErrorBox>}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={save}
                  disabled={pending}
                  className="btn-glow flex-1 justify-center disabled:opacity-50"
                >
                  {pending && <Loader2 className="h-4 w-4 animate-spin" />}
                  {isNew ? "Criar trabalho" : "Salvar alterações"}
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
