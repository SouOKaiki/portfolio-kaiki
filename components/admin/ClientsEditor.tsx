"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence } from "framer-motion";
import { Plus, Pencil, Trash2, Loader2, BadgeCheck } from "lucide-react";
import { Field, Input, GhostButton } from "@/components/admin/Form";
import { AdminModal } from "@/components/admin/Modal";
import { SortableList, ListRow } from "@/components/admin/SortableList";
import { PageHeader, AdminCard, IconButton, ErrorBox } from "@/components/admin/ui";
import { saveClient, deleteClient, reorderItems } from "@/app/admin/actions";
import type { RawClient } from "@/lib/types";

export function ClientsManager({ initial }: { initial: RawClient[] }) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [draft, setDraft] = useState<RawClient | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  useEffect(() => setItems(initial), [initial]);

  const isNew = draft !== null && !draft.id;

  function close() {
    setDraft(null);
    setError(null);
  }

  function handleReorder(ids: string[]) {
    const map = new Map(items.map((i) => [i.id, i]));
    setItems(ids.map((id) => map.get(id)!).filter(Boolean));
    start(async () => {
      const r = await reorderItems("clients", ids);
      if (!r.ok) {
        alert("Erro ao salvar a ordem: " + r.error);
        router.refresh();
      }
    });
  }

  function save() {
    if (!draft) return;
    if (!draft.name.trim()) {
      setError("Preencha o nome do cliente.");
      return;
    }
    setError(null);
    start(async () => {
      try {
        await saveClient({
          id: draft.id || undefined,
          name: draft.name.trim(),
          logo_url: draft.logoUrl ?? null,
          sort_order: draft.order,
        });
        close();
        router.refresh();
      } catch (e) {
        setError(e instanceof Error ? e.message : "Erro ao salvar.");
      }
    });
  }

  function remove(item: RawClient) {
    if (!confirm(`Remover "${item.name}"?`)) return;
    start(async () => {
      try {
        await deleteClient(item.id);
        router.refresh();
      } catch (e) {
        alert(e instanceof Error ? e.message : "Erro ao remover.");
      }
    });
  }

  return (
    <div className="max-w-5xl">
      <PageHeader
        title="Clientes"
        description="Nomes que aparecem no carrossel do site."
        action={
          <button
            type="button"
            onClick={() => setDraft({ id: "", name: "", order: items.length + 1 })}
            className="btn-glow"
          >
            <Plus className="h-4 w-4" /> Novo cliente
          </button>
        }
      />

      {items.length === 0 ? (
        <AdminCard className="py-12 text-center">
          <p className="text-sm text-dim">
            Nenhum cliente ainda. Clique em &quot;Novo cliente&quot; para começar.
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
                <div className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-md border border-line bg-white/[0.04] text-dim">
                  <BadgeCheck className="h-5 w-5" />
                </div>
                <p className="min-w-0 flex-1 truncate text-sm font-medium">{item.name}</p>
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
          <AdminModal onClose={close} title={isNew ? "Novo cliente" : "Editar cliente"}>
            <div className="space-y-4">
              <Field label="Nome do cliente">
                <Input
                  value={draft.name}
                  autoFocus
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                />
              </Field>

              {error && <ErrorBox>{error}</ErrorBox>}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={save}
                  disabled={pending}
                  className="btn-glow flex-1 justify-center disabled:opacity-50"
                >
                  {pending && <Loader2 className="h-4 w-4 animate-spin" />}
                  {isNew ? "Criar cliente" : "Salvar alterações"}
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
