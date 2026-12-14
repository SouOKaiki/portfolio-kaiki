"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { Localized } from "@/lib/types";

// Todas as escritas passam pelo cliente do servidor, que carrega a sessão.
// O RLS no banco garante que só um usuário logado consegue gravar.

async function db() {
  const client = await createClient();
  const { data: { user }, error } = await client.auth.getUser();
  if (error || !user) throw new Error("Faça login para editar o portfólio.");
  return client;
}

function refresh() {
  revalidatePath("/");
  revalidatePath("/admin", "layout");
}

// ---------------- Reordenar (arrastar na lista) ----------------
// Recebe os ids na nova ordem e grava sort_order = 1, 2, 3...
const REORDER_TABLES = ["portfolio_items", "voice_samples", "clients"] as const;

export async function reorderItems(
  table: (typeof REORDER_TABLES)[number],
  orderedIds: string[]
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!REORDER_TABLES.includes(table)) return { ok: false, error: "Tabela inválida" };
  const supabase = await db();
  const results = await Promise.all(
    orderedIds.map((id, i) =>
      supabase.from(table).update({ sort_order: i + 1 }).eq("id", id)
    )
  );
  const failed = results.find((r) => r.error);
  if (failed?.error) return { ok: false, error: failed.error.message };
  refresh();
  return { ok: true };
}

// ---------------- Upload de arquivo ----------------
// Recebe um File (foto/áudio), envia para o bucket "media" e devolve a URL pública.
export async function uploadFile(formData: FormData): Promise<string | null> {
  const file = formData.get("file") as File | null;
  if (!file || file.size === 0) return null;

  const supabase = await db();
  const ext = file.name.split(".").pop() ?? "bin";
  const path = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  const { error } = await supabase.storage
    .from("media")
    .upload(path, file, { upsert: false });
  if (error) throw new Error(error.message);

  const { data } = supabase.storage.from("media").getPublicUrl(path);
  return data.publicUrl;
}

// ---------------- Conteúdo do site (hero, stats, contato) ----------------
export async function saveSiteContent(payload: {
  hero?: Record<string, unknown>;
  stats?: unknown[];
  contact?: Record<string, unknown>;
}) {
  const supabase = await db();
  const {data:current,error:readError} = await supabase.from("site_content").select("hero,updated_at").eq("id",1).single();
  if (readError || !current) throw new Error("Não foi possível carregar o site.");
  const patch: Record<string, unknown> = {updated_at:new Date().toISOString()};
  if(typeof payload.hero?.reelUrl==="string") patch.hero={...current.hero,reelUrl:payload.hero.reelUrl};
  if(payload.stats)patch.stats=payload.stats;
  if(payload.contact)patch.contact=payload.contact;
  const { data, error } = await supabase.from("site_content").update(patch).eq("id",1).eq("updated_at",current.updated_at).select("id").maybeSingle();
  if (!error && !data) throw new Error("O site mudou em outra aba. Recarregue e tente novamente.");
  if (error) throw new Error(error.message);
  refresh();
}

// ---------------- Portfólio ----------------
export async function savePortfolioItem(item: {
  id?: string;
  title: Localized;
  category: string;
  role: Localized;
  video_url?: string | null;
  poster_url?: string | null;
  poster_gradient?: string;
  sort_order?: number;
}) {
  const supabase = await db();
  const { error } = item.id
    ? await supabase.from("portfolio_items").update(item).eq("id", item.id)
    : await supabase.from("portfolio_items").insert(item);
  if (error) throw new Error(error.message);
  refresh();
}

export async function deletePortfolioItem(id: string) {
  const supabase = await db();
  const { error } = await supabase.from("portfolio_items").delete().eq("id", id);
  if (error) throw new Error(error.message);
  refresh();
}

// ---------------- Vozes ----------------
export async function saveVoiceSample(item: {
  id?: string;
  character: Localized;
  specialty: Localized;
  audio_url?: string | null;
  photo_url?: string | null;
  avatar_gradient?: string;
  initials?: string;
  duration_label?: string;
  sort_order?: number;
}) {
  const supabase = await db();
  const { error } = item.id
    ? await supabase.from("voice_samples").update(item).eq("id", item.id)
    : await supabase.from("voice_samples").insert(item);
  if (error) throw new Error(error.message);
  refresh();
}

export async function deleteVoiceSample(id: string) {
  const supabase = await db();
  const { error } = await supabase.from("voice_samples").delete().eq("id", id);
  if (error) throw new Error(error.message);
  refresh();
}

// ---------------- Clientes ----------------
export async function saveClient(item: {
  id?: string;
  name: string;
  logo_url?: string | null;
  sort_order?: number;
}) {
  const supabase = await db();
  const { error } = item.id
    ? await supabase.from("clients").update(item).eq("id", item.id)
    : await supabase.from("clients").insert(item);
  if (error) throw new Error(error.message);
  refresh();
}

export async function deleteClient(id: string) {
  const supabase = await db();
  const { error } = await supabase.from("clients").delete().eq("id", id);
  if (error) throw new Error(error.message);
  refresh();
}
