import { getRawClients, getRawPortfolio, getRawVoices, rawSiteContent } from '../content';
import { pick, toLocalized } from '../localize';
import type { RawPortfolioItem, RawVoiceSample, RawSiteContent, Localized } from '../types';
import { getPageSettings, normalizeProfile, presentation, web, clientNames, type Profile } from './model';
import { shell, panel, panelCSS } from './template';
import { player } from './player';
import { editorScript } from './editor';

const e = (s:unknown) => String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const json = (v:unknown) => JSON.stringify(v).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026');
const t = (v:Localized, cls='') => '<span class="'+cls+'" data-en="'+e(pick(v,'en'))+'">'+e(pick(v,'pt'))+'</span>';
const icon = (id:string) => '<svg class="ico i-'+id+'" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-'+id+'"/></svg>';
const safeAsset = (s?:string) => s && /^\/showcase\/poster\d+\.webp$/.test(s) ? s : web(s);
const label = (pt:string,en:string) => ' aria-label="'+e(pt)+'" data-label="'+e(en)+'"';

function card(item:RawPortfolioItem,i:number) {
  const link=web(item.videoUrl), poster=safeAsset(item.posterUrl);
  const tag=link?'a':'button';
  const attr=link?'href="'+e(link)+'" target="_blank" rel="noopener noreferrer"':'type="button" data-info';
  const ad=item.category==='Comercial'||link.includes('instagram.com/');
  const picture=poster?'<img loading="'+(i<4?'eager':'lazy')+'" src="'+e(poster)+'" alt="">':'<span class="fallback">'+t(item.title)+'</span>';
  return '<'+tag+' '+attr+' class="project" data-type="'+(ad?'ad':'animation')+'"'+
    label((link?'Assistir a ':'Ver crédito de ')+pick(item.title,'pt')+', '+pick(item.role,'pt'),(link?'Watch ':'View credit for ')+pick(item.title,'en')+', '+pick(item.role,'en'))+'>'+
    '<span class="poster">'+picture+'<span class="watch">'+icon(link?(ad?'up':'play'):'more')+'</span></span>'+
    '<span class="caption"><b>'+t(item.title)+'</b>'+t(item.role)+'</span></'+tag+'>';
}
function audio(v:RawVoiceSample,i:number) {
  const title=toLocalized(v.character), desc=toLocalized(v.specialty);
  const time=String(v.durationLabel||'0:00').match(/^(\d{1,3}):(\d\d)$/);
  const seconds=time?Number(time[1])*60+Number(time[2]):0;
  return '<div class="track '+(i?'clip':'reel')+'" data-track="'+i+'">'+
    '<button class="toggle"'+label('Ouvir '+title.pt,'Play '+pick(title,'en'))+'>'+icon('play')+icon('pause')+'</button>'+
    '<div class="trackName">'+t(title,'trackTitle')+(desc.pt?t(desc,'trackDesc'):'')+'</div>'+
    '<div class="wave"><canvas aria-hidden="true"></canvas><input type="range" min="0" max="'+(seconds||1)+'" step="0.1" value="0"'+label('Posição em '+title.pt,'Seek in '+pick(title,'en'))+'></div>'+
    '<span class="time"><span class="clock">0:00 / </span><span class="dur">'+e(time?.[0]||'0:00')+'</span></span>'+
    '<audio preload="none" src="'+e(web(v.audioUrl))+'"></audio></div>';
}
function statistics(input:RawSiteContent['stats']) {
  return input.map(row=>{
    const value=String(row.value);
    return '<div><strong data-en="'+e(value.replace(/\banos\b/i,'years'))+'">'+e(value)+'</strong>'+t(toLocalized(row.label))+'</div>';
  }).join('');
}
function intro(p:Profile) {
  const credits=p.credits.map(c=>{
    const a=web(c.url),title=e(c.title.pt||c.title.en),name=e(c.who.pt||c.who.en);
    return (name?(e(c.article)+' <b>'+name+'</b>'+(title?' em ':'')):'')+(a?'<a href="'+e(a)+'" target="_blank" rel="noopener noreferrer">'+title+'</a>':title);
  });
  return e(p.lead.pt)+' '+credits.map((s,i)=>(i?(i===credits.length-1?' e ':', '):'')+s).join('')+(credits.length?'.':'');
}

export async function portfolioResponse(editing=false) {
  const [row,items,voices,clients]=await Promise.all([getPageSettings(),getRawPortfolio(),getRawVoices(),getRawClients()]);
  const roster=clientNames(clients);
  const defaults=normalizeProfile(null,roster,items);
  const initial=presentation(row.hero.showcase,roster,items);
  const contact:RawSiteContent['contact']=row.contact;
  const email=String(contact.email||rawSiteContent.contact.email);
  const phone=String(contact.phone||'');
  const catalogue=items.map(p=>({pt:pick(p.title,'pt'),en:pick(p.title,'en'),who:pick(p.role,'pt').split(' ·')[0],whoEn:pick(p.role,'en').split(' ·')[0],url:web(p.videoUrl)}));
  const reel:RawVoiceSample={id:'reel',character:{pt:'Demo de voz',en:'Voice reel'},specialty:{pt:'',en:''},audioUrl:web(row.hero.reelUrl)||rawSiteContent.hero.reelUrl,initials:'',avatarGradient:'',order:0,durationLabel:'0:33'};
  const active=voices.filter(v=>web(v.audioUrl)&&web(v.audioUrl)!==reel.audioUrl);
  const name=e(initial.name);
  const siteUrl='https://www.souokaiki.com/';
  const shareImage=siteUrl+'showcase/kaiki-coroa.jpg';
  const parts:Record<string,string>={
    meta:editing?'<meta name="robots" content="noindex,nofollow">':`<link rel="canonical" href="${siteUrl}">
<meta property="og:type" content="website">
<meta property="og:url" content="${siteUrl}">
<meta property="og:title" content="${name}">
<meta property="og:image" content="${shareImage}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="640">
<meta property="og:image:height" content="640">
<meta property="og:image:alt" content="Ilustração de ${name} com coroa">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="${name}">
<meta name="twitter:image" content="${shareImage}">
<meta name="twitter:image:alt" content="Ilustração de ${name} com coroa">`,
    css:editing?'<style>'+panelCSS+'</style>':'',
    name,ig:e(initial.ig),avatar:e(initial.photo||'/showcase/avatar.webp'),photo:e(initial.card||'/showcase/polaroid.webp'),
    edge:initial.edge,shape:initial.shape,layout:initial.layout,job:e(initial.job.pt),intro:intro(initial),
    projects:items.map(card).join(''),count:String(items.length),demo:audio(reel,0),voices:active.map((v,i)=>audio(v,i+1)).join(''),
    stats:statistics(row.stats),brands:initial.clients.map(n=>'<span>'+e(n)+'</span>').join(''),
    email:e(email),phone:e(phone),tel:e(phone.replace(/[^\d+]/g,'')),
    youtube:e(web(contact.socials?.find(s=>s.platform==='youtube')?.url)||'https://youtube.com/MANGAK1'),
    headline:heading(toLocalized(contact.headline)),note:t(toLocalized(contact.text))
  };
  const state={editing,initial,defaults,catalogue,roster,...(editing?{version:row.version,mediaBase:process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/,'')+'/storage/v1/object/public/media/'}:{})};
  const html=shell.replace(/@@(\w+)@@/g,(_,key)=>parts[key]??'')+(editing?panel:'')+
    '<script>(()=>{\n"use strict";\nconst state='+json(state)+';\n'+player+'\n'+(editing?editorScript:'')+'\n})();</script></body></html>';
  return new Response(html,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','X-Frame-Options':'SAMEORIGIN'}});
}

function heading(input:Localized) {
  const lines=(str:string)=>{
    const a=str.trim().split(/\s*\n\s*/);
    if(a.length>1)return [a[0],a.slice(1).join(' ')];
    const words=str.trim().split(' '),mid=Math.ceil(words.length/2);
    return [words.slice(0,mid).join(' '),words.slice(mid).join(' ')];
  };
  const pt=lines(input.pt||'Vamos dar voz\nao seu projeto?'),en=lines(input.en||'Let’s give your\nproject a voice.');
  return t({pt:pt[0],en:en[0]})+'<br><em>'+t({pt:pt[1],en:en[1]})+'</em>';
}
