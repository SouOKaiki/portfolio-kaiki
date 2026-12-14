import type {
  PortfolioItem,
  VoiceSample,
  Client,
  Service,
  SiteContent,
  RawPortfolioItem,
  RawVoiceSample,
  RawClient,
  RawSiteContent,
} from "./types";
import type { Lang } from "./i18n/dict";
import { pick } from "./localize";

// =============================================================
// CONTEÚDO DO SITE — fonte única (bilíngue PT/EN).
// O site recebe textos JÁ resolvidos no idioma atual; o admin edita os
// objetos {pt,en}. Quando o Supabase está conectado, os dados vêm do banco
// no mesmo formato. Os componentes do site não mudam.
// =============================================================

export const rawSiteContent: RawSiteContent = {
  hero: {
    name: "Kaiki Augusto",
    photoUrl: "/me.jpg",
    titleLead: { pt: "Vamos dar vida", en: "Let's bring your" },
    titleHighlight: { pt: "projeto?", en: "project to life?" },
    subtitle: {
      pt: "Sou dublador profissional. Dou vida a personagens de jogos, animações, animes e tudo o que você precisar.",
      en: "I'm a professional voice actor. I bring to life characters in games, animation, anime and anything you need.",
    },
    primaryCtaLabel: { pt: "Meu registro de voz", en: "My voice reel" },
    reelUrl: "https://crgkabaqcgjhfkqasepe.supabase.co/storage/v1/object/public/media/1779918632388-r67kb40hrch.flac",
  },
  stats: [
    { value: "120+", label: { pt: "Projetos entregues", en: "Projects delivered" } },
    { value: "5 anos", label: { pt: "Na cabine", en: "In the booth" } },
    { value: "40+", label: { pt: "Personagens", en: "Characters" } },
  ],
  contact: {
    headline: {
      pt: "Vamos dar voz\nao seu projeto?",
      en: "Let's give voice\nto your project?",
    },
    text: {
      pt: "Me conta o que você precisa. Respondo rápido e mando um orçamento sem enrolação.",
      en: "Tell me what you need. I reply fast and send a straightforward quote.",
    },
    email: "kaidingreis@gmail.com",
    phone: "+55 43 9187-3106",
    location: "Londrina · PR",
    socials: [
      { platform: "instagram", url: "https://instagram.com/souokaiki" },
      { platform: "youtube", url: "https://youtube.com/MANGAK1" },
      { platform: "linkedin", url: "https://linkedin.com/" },
    ],
  },
};

export const rawPortfolio: RawPortfolioItem[] = [
  {
    "id": "backup-0",
    "title": {
      "pt": "Patas da Pureza",
      "en": "Paws of Purity"
    },
    "role": {
      "pt": "Mylo",
      "en": "Mylo"
    },
    "category": "Animação",
    "videoUrl": "https://www.youtube.com/watch?v=isk2kWKeQBA",
    "posterUrl": "/showcase/poster0.webp",
    "posterGradient": "",
    "order": 0
  },
  {
    "id": "backup-1",
    "title": {
      "pt": "Paus & Pedras",
      "en": "Sticks & Stones II"
    },
    "role": {
      "pt": "Lampert",
      "en": "Lampert"
    },
    "category": "Animação",
    "videoUrl": "https://www.youtube.com/watch?v=9w4exFg9HE4",
    "posterUrl": "/showcase/poster1.webp",
    "posterGradient": "",
    "order": 1
  },
  {
    "id": "backup-2",
    "title": {
      "pt": "Patrick Foxy",
      "en": "Patrick Foxy"
    },
    "role": {
      "pt": "Vozes adicionais",
      "en": "Additional voices"
    },
    "category": "Animação",
    "videoUrl": "https://www.youtube.com/watch?v=3MVE6yledLg",
    "posterUrl": "/showcase/poster2.webp",
    "posterGradient": "",
    "order": 2
  },
  {
    "id": "backup-3",
    "title": {
      "pt": "Electro Andes",
      "en": "Electro Andes"
    },
    "role": {
      "pt": "Pietro",
      "en": "Pietro"
    },
    "category": "Animação",
    "videoUrl": "https://www.youtube.com/watch?v=KNNUhFe1i-0",
    "posterUrl": "/showcase/poster3.webp",
    "posterGradient": "",
    "order": 3
  },
  {
    "id": "backup-4",
    "title": {
      "pt": "Plastic Crunch",
      "en": "Plastic Crunch"
    },
    "role": {
      "pt": "Vozes adicionais",
      "en": "Additional voices"
    },
    "category": "Animação",
    "videoUrl": "https://www.youtube.com/watch?v=fR13wdqqtPo",
    "posterUrl": "/showcase/poster4.webp",
    "posterGradient": "",
    "order": 4
  },
  {
    "id": "backup-5",
    "title": {
      "pt": "Apukunapa Kutimuynin",
      "en": "Apukunapa Kutimuynin"
    },
    "role": {
      "pt": "Illapa",
      "en": "Illapa"
    },
    "category": "Animação",
    "videoUrl": "https://www.youtube.com/watch?v=C5O305mfkUA",
    "posterUrl": "/showcase/poster5.webp",
    "posterGradient": "",
    "order": 5
  },
  {
    "id": "backup-6",
    "title": {
      "pt": "LOKI: NVR",
      "en": "LOKI: NVR"
    },
    "role": {
      "pt": "Stephany",
      "en": "Stephany"
    },
    "category": "Animação",
    "videoUrl": "",
    "posterUrl": "/showcase/poster6.webp",
    "posterGradient": "",
    "order": 6
  },
  {
    "id": "backup-7",
    "title": {
      "pt": "Feathers and Fur",
      "en": "Feathers and Fur"
    },
    "role": {
      "pt": "Samuel",
      "en": "Samuel"
    },
    "category": "Animação",
    "videoUrl": "https://www.youtube.com/watch?v=SfSsmAlcvhw",
    "posterUrl": "/showcase/poster7.webp",
    "posterGradient": "",
    "order": 7
  },
  {
    "id": "backup-8",
    "title": {
      "pt": "大星 DAISING",
      "en": "大星 DAISING"
    },
    "role": {
      "pt": "Voz adicional",
      "en": "Additional voice"
    },
    "category": "Animação",
    "videoUrl": "https://www.youtube.com/watch?v=3OXbHHsIpwE",
    "posterUrl": "/showcase/poster8.webp",
    "posterGradient": "",
    "order": 8
  },
  {
    "id": "backup-9",
    "title": {
      "pt": "Realidade X",
      "en": "Realidade X"
    },
    "role": {
      "pt": "Dake · Voz original",
      "en": "Dake · Original voice"
    },
    "category": "Animação",
    "videoUrl": "https://www.youtube.com/watch?v=0TFTpD_Cmsk",
    "posterUrl": "/showcase/poster9.webp",
    "posterGradient": "",
    "order": 9
  },
  {
    "id": "backup-10",
    "title": {
      "pt": "REDGHOST",
      "en": "REDGHOST"
    },
    "role": {
      "pt": "Vozes adicionais",
      "en": "Additional voices"
    },
    "category": "Comercial",
    "videoUrl": "https://www.instagram.com/reel/DU_-jSlEeGe/",
    "posterUrl": "/showcase/poster10.webp",
    "posterGradient": "",
    "order": 10
  },
  {
    "id": "backup-11",
    "title": {
      "pt": "Cadentes",
      "en": "Cadentes"
    },
    "role": {
      "pt": "Spencer · Voz original",
      "en": "Spencer · Original voice"
    },
    "category": "Comercial",
    "videoUrl": "https://www.instagram.com/reel/DZDNaUyp9JB/",
    "posterUrl": "/showcase/poster11.webp",
    "posterGradient": "",
    "order": 11
  }
];
export const rawVoices: RawVoiceSample[] = [
  {
    "id": "backup-0",
    "character": {
      "pt": "Voz de criança",
      "en": "Child voice"
    },
    "specialty": {
      "pt": "Energia e determinação",
      "en": "Energetic and determined"
    },
    "durationLabel": "0:16",
    "audioUrl": "https://crgkabaqcgjhfkqasepe.supabase.co/storage/v1/object/public/media/1780011352983-ewum1fjgnh.flac",
    "avatarGradient": "",
    "initials": "",
    "order": 0
  },
  {
    "id": "backup-1",
    "character": {
      "pt": "Voz natural",
      "en": "Natural voice"
    },
    "specialty": {
      "pt": "Jovem e comercial",
      "en": "Young and conversational"
    },
    "durationLabel": "0:13",
    "audioUrl": "https://crgkabaqcgjhfkqasepe.supabase.co/storage/v1/object/public/media/1779938572130-lbfu88dg92.flac",
    "avatarGradient": "",
    "initials": "",
    "order": 1
  },
  {
    "id": "backup-2",
    "character": {
      "pt": "Voz grave",
      "en": "Deep voice"
    },
    "specialty": {
      "pt": "Tom sombrio e imersivo",
      "en": "Dark and immersive"
    },
    "durationLabel": "0:24",
    "audioUrl": "https://crgkabaqcgjhfkqasepe.supabase.co/storage/v1/object/public/media/1779938577278-0ugxtvkidtkj.flac",
    "avatarGradient": "",
    "initials": "",
    "order": 2
  },
  {
    "id": "backup-3",
    "character": {
      "pt": "Vozes caricatas",
      "en": "Cartoon voices"
    },
    "specialty": {
      "pt": "Expressão e humor",
      "en": "Expressive and playful"
    },
    "durationLabel": "0:28",
    "audioUrl": "https://crgkabaqcgjhfkqasepe.supabase.co/storage/v1/object/public/media/1779938595141-ge3eqjdtjou.flac",
    "avatarGradient": "",
    "initials": "",
    "order": 3
  }
];
export const rawClients: RawClient[] = [
  {
    "id": "backup-0",
    "name": "KariKari",
    "order": 0
  },
  {
    "id": "backup-1",
    "name": "Frenchis Animinis",
    "order": 1
  },
  {
    "id": "backup-2",
    "name": "Studio MoonMoon",
    "order": 2
  },
  {
    "id": "backup-3",
    "name": "Melolo",
    "order": 3
  },
  {
    "id": "backup-4",
    "name": "DramaBox",
    "order": 4
  },
  {
    "id": "backup-5",
    "name": "FreeReels",
    "order": 5
  },
  {
    "id": "backup-6",
    "name": "DramaWave",
    "order": 6
  },
  {
    "id": "backup-7",
    "name": "NetShort",
    "order": 7
  },
  {
    "id": "backup-8",
    "name": "ShortMax",
    "order": 8
  },
  {
    "id": "backup-9",
    "name": "RebelTaxi",
    "order": 9
  },
  {
    "id": "backup-10",
    "name": "Ninakami",
    "order": 10
  },
  {
    "id": "backup-11",
    "name": "Bellolandia",
    "order": 11
  }
];

export const services: Service[] = [
  { id: "1", title: "", description: "", icon: "film", order: 1 },
  { id: "2", title: "", description: "", icon: "gamepad", order: 2 },
  { id: "3", title: "", description: "", icon: "sliders", order: 3 },
];

// -------------------------------------------------------------
// RESOLVEDORES: bilíngue -> string no idioma atual
// -------------------------------------------------------------

export function resolveSiteContent(raw: RawSiteContent, lang: Lang): SiteContent {
  return {
    hero: {
      name: raw.hero.name,
      photoUrl: raw.hero.photoUrl,
      titleLead: pick(raw.hero.titleLead, lang),
      titleHighlight: pick(raw.hero.titleHighlight, lang),
      subtitle: pick(raw.hero.subtitle, lang),
      primaryCtaLabel: pick(raw.hero.primaryCtaLabel, lang),
      reelUrl: raw.hero.reelUrl,
    },
    stats: raw.stats.map((s) => ({ value: s.value, label: pick(s.label, lang) })),
    contact: {
      headline: pick(raw.contact.headline, lang),
      text: pick(raw.contact.text, lang),
      email: raw.contact.email,
      phone: raw.contact.phone,
      location: raw.contact.location,
      socials: raw.contact.socials,
    },
  };
}

function resolvePortfolio(raw: RawPortfolioItem, lang: Lang): PortfolioItem {
  return {
    id: raw.id,
    title: pick(raw.title, lang),
    category: raw.category,
    role: pick(raw.role, lang),
    videoUrl: raw.videoUrl,
    posterUrl: raw.posterUrl,
    posterGradient: raw.posterGradient,
    order: raw.order,
  };
}

function resolveVoice(raw: RawVoiceSample, lang: Lang): VoiceSample {
  return {
    id: raw.id,
    character: pick(raw.character, lang),
    specialty: pick(raw.specialty, lang),
    audioUrl: raw.audioUrl,
    photoUrl: raw.photoUrl,
    avatarGradient: raw.avatarGradient,
    initials: raw.initials,
    durationLabel: raw.durationLabel,
    order: raw.order,
  };
}

function resolveClient(raw: RawClient): Client {
  return { id: raw.id, name: raw.name, logoUrl: raw.logoUrl, order: raw.order };
}

// -------------------------------------------------------------
// CAMADA DE ACESSO — Supabase quando configurado; senão estático.
// -------------------------------------------------------------

import { createClient } from "@/lib/supabase/server";
import { mapRawPortfolio, mapRawVoice, mapRawClient } from "@/lib/mappers";

const SUPABASE_READY =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export async function getSiteContent(lang: Lang): Promise<SiteContent> {
  if (!SUPABASE_READY) return resolveSiteContent(rawSiteContent, lang);
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("site_content")
      .select("hero, stats, contact")
      .eq("id", 1)
      .single();
    if (!data) return resolveSiteContent(rawSiteContent, lang);
    const merged: RawSiteContent = {
      hero: { ...rawSiteContent.hero, ...(data.hero ?? {}) },
      stats: (data.stats as RawSiteContent["stats"]) ?? rawSiteContent.stats,
      contact: { ...rawSiteContent.contact, ...(data.contact ?? {}) },
    };
    return resolveSiteContent(merged, lang);
  } catch {
    return resolveSiteContent(rawSiteContent, lang);
  }
}

export async function getPortfolio(lang: Lang): Promise<PortfolioItem[]> {
  if (!SUPABASE_READY) return rawPortfolio.map((r) => resolvePortfolio(r, lang));
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("portfolio_items")
      .select("*")
      .order("sort_order", { ascending: true });
    const rows = data ? data.map(mapRawPortfolio) : rawPortfolio;
    return rows.map((r) => resolvePortfolio(r, lang));
  } catch {
    return rawPortfolio.map((r) => resolvePortfolio(r, lang));
  }
}

export async function getVoiceSamples(lang: Lang): Promise<VoiceSample[]> {
  if (!SUPABASE_READY) return rawVoices.map((r) => resolveVoice(r, lang));
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("voice_samples")
      .select("*")
      .order("sort_order", { ascending: true });
    const rows = data ? data.map(mapRawVoice) : rawVoices;
    return rows.map((r) => resolveVoice(r, lang));
  } catch {
    return rawVoices.map((r) => resolveVoice(r, lang));
  }
}

export async function getClients(): Promise<Client[]> {
  if (!SUPABASE_READY) return rawClients.map(resolveClient);
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("clients")
      .select("*")
      .order("sort_order", { ascending: true });
    const rows = data ? data.map(mapRawClient) : rawClients;
    return rows.map(resolveClient);
  } catch {
    return rawClients.map(resolveClient);
  }
}

export async function getServices(): Promise<Service[]> {
  return [...services].sort((a, b) => a.order - b.order);
}

// -------------------------------------------------------------
// LEITURA "RAW" (bilíngue) PARA O ADMIN
// -------------------------------------------------------------

export async function getRawSiteContent(): Promise<RawSiteContent> {
  if (!SUPABASE_READY) return rawSiteContent;
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("site_content")
      .select("hero, stats, contact")
      .eq("id", 1)
      .single();
    if (!data) return rawSiteContent;
    return {
      hero: { ...rawSiteContent.hero, ...(data.hero ?? {}) },
      stats: (data.stats as RawSiteContent["stats"]) ?? rawSiteContent.stats,
      contact: { ...rawSiteContent.contact, ...(data.contact ?? {}) },
    };
  } catch {
    return rawSiteContent;
  }
}

export async function getRawPortfolio(): Promise<RawPortfolioItem[]> {
  if (!SUPABASE_READY) return rawPortfolio;
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("portfolio_items")
      .select("*")
      .order("sort_order", { ascending: true });
    return data ? data.map(mapRawPortfolio) : rawPortfolio;
  } catch {
    return rawPortfolio;
  }
}

export async function getRawVoices(): Promise<RawVoiceSample[]> {
  if (!SUPABASE_READY) return rawVoices;
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("voice_samples")
      .select("*")
      .order("sort_order", { ascending: true });
    return data ? data.map(mapRawVoice) : rawVoices;
  } catch {
    return rawVoices;
  }
}

export async function getRawClients(): Promise<RawClient[]> {
  if (!SUPABASE_READY) return rawClients;
  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("clients")
      .select("*")
      .order("sort_order", { ascending: true });
    return data ? data.map(mapRawClient) : rawClients;
  } catch {
    return rawClients;
  }
}
