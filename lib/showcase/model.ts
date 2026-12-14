import type { Localized, RawClient, RawPortfolioItem } from "../types";
import { createClient } from "../supabase/server";
import { rawSiteContent } from "../content";

const text = (v: unknown, n = 120) => typeof v === "string" ? v.trim().slice(0, n) : "";
export function web(v: unknown) {
  try {
    const u = new URL(text(v, 2048));
    if (u.protocol === "https:" && !u.username && !u.password) return u.href;
  } catch { /* An empty link is a credit without a video. */ }
  return "";
}
export function imageURL(v: unknown) {
  const href = web(v);
  const origin = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "");
  return origin && href.startsWith(origin + "/storage/v1/object/public/media/") ? href : "";
}
type Pair = Localized;
type Credit = { article: string; who: Pair; title: Pair; url: string; source: number };
const defaults: Credit[] = [
  { article:"do", who:{pt:"Mylo",en:"Mylo"}, title:{pt:"Patas da Pureza",en:"Paws of Purity"}, url:"https://www.youtube.com/watch?v=isk2kWKeQBA", source:0 },
  { article:"do", who:{pt:"Lampert",en:"Lampert"}, title:{pt:"Paus & Pedras",en:"Sticks & Stones II"}, url:"https://www.youtube.com/watch?v=9w4exFg9HE4", source:1 }
];
const dict = (x: unknown): Record<string, unknown> => x && typeof x === "object" && !Array.isArray(x) ? x as Record<string,unknown> : {};
const local = (x: unknown, size: number, fallback: Pair = {pt:"",en:""}) => {
  const val = dict(x);
  return typeof val.pt === "string" ? {pt:text(val.pt,size),en:text(val.en,size)} : fallback;
};

export function normalizeProfile(input: unknown, clients: string[], projects: RawPortfolioItem[]) {
  const d = dict(input);
  const choice = (key: string, choices: string[]) => choices.find(c => c === d[key]) || choices[0];
  const num = (key:string, defaultValue:number, low:number, high:number) =>
    typeof d[key] === "number" && Number.isFinite(d[key]) ? Math.max(low, Math.min(high, Math.round(d[key] as number))) : defaultValue;
  const color = (key:string, base:string) => /^#[a-f0-9]{6}$/i.test(text(d[key])) ? text(d[key]) : base;
  const ig=text(d.ig,31).replace(/^@/,"");
  const credits:Credit[] = (Array.isArray(d.credits) ? d.credits : defaults).slice(0,12).map(entry => {
    const c = dict(entry);
    const url = web(c.url);
    const title = local(c.title,100);
    const matched = projects.findIndex(p => url ? web(p.videoUrl) === url : p.title.pt === title.pt);
    return { article:["do","da","de","dos","das",""].includes(String(c.article))?String(c.article):"do",
      who:local(c.who,70),title,url,source:matched };
  }).filter(c=>c.who.pt || c.who.en || c.title.pt || c.title.en);
  return {
    name:text(d.name,54)||"Kaiki Augusto", ig:/^[\w.]{1,30}$/.test(ig)?ig:"souokaiki",
    job:local(d.job,90,{pt:"Dublador",en:"Brazilian voice actor"}),
    lead:local(d.lead,200,{pt:"Sou a voz brasileira",en:"I’m the Brazilian voice of"}),
    layout:choice("layout",["center","side"]),shape:choice("shape",["circle","square","portrait","none"]),
    edge:choice("edge",["meter","rim","bare"]),photo:imageURL(d.photo),card:imageURL(d.card),
    size:num("size",100,72,135),zoom:num("zoom",100,100,200),x:num("x",50,0,100),y:num("y",50,0,100),
    cardX:num("cardX",50,0,100),cardY:num("cardY",36,0,100),cardZoom:num("cardZoom",100,100,200),
    credits,a:color("a","#ff216b"),b:color("b","#9658ff"),light:num("light",19,0,100),
    speed:num("speed",90,0,180),height:num("height",88,15,140),rate:num("rate",55,0,120),
    gradient:d.gradient!==false,react:d.react!==false,trail:d.trail!==false,waves:d.waves!==false,aurora:d.aurora!==false,
    clients:Array.isArray(d.clients)?d.clients.slice(0,120).map(c=>text(c,100)).filter(Boolean):clients
  };
}

export type Profile = ReturnType<typeof normalizeProfile>;
export const clientNames = (items: RawClient[]) => items.map(item=>item.name);
export async function getPageSettings() {
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    const db = await createClient();
    const {data,error} = await db.from("site_content").select("hero, stats, contact, updated_at").eq("id",1).single();
    if (!error && data) return {
      hero:{...rawSiteContent.hero,...data.hero}, stats:data.stats??rawSiteContent.stats,
      contact:{...rawSiteContent.contact,...data.contact}, version:String(data.updated_at)
    };
  }
  return {...rawSiteContent,hero:{...rawSiteContent.hero,showcase:undefined},version:""};
}

export function presentation(input:unknown, roster:string[], items:RawPortfolioItem[]) {
  const d=dict(input);
  // A later edit in the existing Clientes screen takes priority over a custom marquee.
  const keep=Array.isArray(d.baseClients) && JSON.stringify(d.baseClients)===JSON.stringify(roster);
  return normalizeProfile({...d,clients:keep?d.clients:roster},roster,items);
}
