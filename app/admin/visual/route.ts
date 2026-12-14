import { createClient } from "@/lib/supabase/server";
import { getRawPortfolio, getRawClients } from "@/lib/content";
import { clientNames, normalizeProfile } from "@/lib/showcase/model";
import { portfolioResponse } from "@/lib/showcase/page";
import { randomUUID } from "node:crypto";

export const dynamic = "force-dynamic";
type DB = Awaited<ReturnType<typeof createClient>>;
async function authenticated() {
  const db = await createClient();
  const {data:{user},error} = await db.auth.getUser();
  if(error || !user) return null;
  return db;
}

export async function GET(request:Request) {
  if (!await authenticated()) return Response.redirect(new URL("/admin/login", request.url),303);
  return portfolioResponse(true);
}

const formats: Record<string,string> = {"image/webp":"webp","image/jpeg":"jpg","image/png":"png","image/avif":"avif"};
const failure=(error:string,status=400)=>Response.json({error},{status});
const stale=()=>failure("Outra aba já atualizou o site. Exporte o rascunho antes de recarregar esta página.",409);
async function addImage(db:DB, file:File){
  const ext = formats[file.type];
  if(!ext || !file.size || file.size > 1900000) throw Error("invalid image");
  const bytes = Buffer.from(await file.arrayBuffer());
  const valid = ext==="webp" ? bytes.toString("ascii",0,4)==="RIFF" && bytes.toString("ascii",8,12)==="WEBP"
    : ext==="jpg" ? bytes[0]===255 && bytes[1]===216 && bytes[2]===255
    : ext==="png" ? bytes.toString("hex",0,8)==="89504e470d0a1a0a"
    : bytes.toString("ascii",4,12)==="ftypavif";
  if(!valid)throw Error("invalid image");
  const path = "profile-"+randomUUID()+"."+ext;
  const storage=db.storage.from("media");
  const {error}=await storage.upload(path,bytes,{contentType:file.type,upsert:false});
  if(error)throw error;
  return storage.getPublicUrl(path).data.publicUrl;
}

export async function POST(request:Request) {
  const origin=request.headers.get("origin");
  if(!origin || !/^https?:\/\//.test(origin) || new URL(origin).host!==request.headers.get("host") || request.headers.get("X-Portfolio-Action")!=="publish")
    return failure("Acesse o editor pelo painel.",403);
  const db=await authenticated();
  if(!db)return failure("Faça login no painel para publicar.",401);
  try {
    const form=await request.formData();
    const payload=String(form.get("profile")||"");
    if(!payload || payload.length>64000)return failure("Confira os ajustes do perfil.");
    const draft=JSON.parse(payload);
    if(!draft.name || !Array.isArray(draft.credits) || !Array.isArray(draft.clients))return failure("Dados incompletos.");
    const [{data:current,error:readError},clients,items]=await Promise.all([
      db.from("site_content").select("hero,updated_at").eq("id",1).single(),
      getRawClients(), getRawPortfolio()
    ]);
    if(readError || !current)return failure("Não foi possível ler o site. Tente novamente.",503);
    if(form.get("version")!==current.updated_at)return stale();
    const names=clientNames(clients);
    const profile=normalizeProfile(draft,names,items);
    for(const key of ["photo","card"] as const){
      const file=form.get(key);
      if(file && typeof file!=="string")profile[key]=await addImage(db,file);
      else if(draft[key] && !profile[key])return failure("Envie a imagem pelo botão Trocar foto.");
    }
    const hero={...current.hero,name:profile.name,showcase:{...profile,baseClients:names}};
    const {data,error}=await db.from("site_content")
      .update({hero,updated_at:new Date().toISOString()})
      .eq("id",1).eq("updated_at",current.updated_at).select("updated_at").maybeSingle();
    if(error)return failure("Não consegui publicar os ajustes. Confira sua sessão.",503);
    if(!data)return stale();
    return Response.json({profile,version:data.updated_at});
  } catch {
    return failure("Não foi possível salvar. Confira as imagens e tente novamente.");
  }
}
