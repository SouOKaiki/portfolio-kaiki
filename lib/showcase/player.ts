export const player = String.raw`'use strict';
const $=(sel,root=document)=>root.querySelector(sel);
const $$=(sel,root=document)=>Array.from(root.querySelectorAll(sel));
const listen=(node,type,fn)=>node.addEventListener(type,fn);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const bar=$('#bar'),burger=$('#hamburger'), menu=$('#menu'), mini=$('.mini'), toast=$('#status'), allButton=$('#all'), gallery=$('#gallery'), work=$('#portfolio');
let en=false, active=null, expanded=false, lastY=-1, frame=0, toastTimer;
const say=(a,b)=>en?b:a;
const clock=val=>Math.floor(Math.max(0,val)/60)+':'+String(Math.max(0,Math.floor(val))%60).padStart(2,'0');
const announce=(pt,eng)=>{
 clearTimeout(toastTimer);
 let where=$('dialog[open] small')||toast;
 where.textContent=say(pt,eng);
 toastTimer=setTimeout(()=>where.textContent='',4500);
};
const rootStyle=document.documentElement.style;
function menuOpen(open){
 bar.classList.toggle('open',open);burger.setAttribute('aria-expanded',String(open));
}
listen(burger,'click',()=>menuOpen(!bar.classList.contains('open')));
listen(bar,'click',e=>{if(e.target.closest('a'))menuOpen(false)});
listen(document,'click',e=>{if(!bar.contains(e.target))menuOpen(false)});
listen(document,'keydown',e=>{if(e.key==='Escape'&&bar.classList.contains('open')){menuOpen(false);burger.focus()}});
const anchors=$$('nav a');
const sections=anchors.map(a=>$(a.getAttribute('href')));
function scrollUpdate(){
 frame=0;
 const y=window.scrollY;
 if(y!==lastY){bar.classList.toggle('solid',y>28);lastY=y}
 let index=0;
 sections.forEach((area,i)=>{if(area.getBoundingClientRect().top<innerHeight*.34)index=i});
 if($('#contato').getBoundingClientRect().top<innerHeight*.48)index=-1;
 anchors.forEach((a,i)=>{if(index===i)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
 miniVisibility();
}
function schedule(){if(!frame)frame=requestAnimationFrame(scrollUpdate)}
listen(window,'scroll',schedule);
listen(window,'resize',()=>{if(innerWidth>760)menuOpen(false);schedule();carouselUpdate()});
function carouselUpdate(){
 if(expanded)return;
 const max=gallery.scrollWidth-gallery.clientWidth, offset=gallery.scrollLeft;
 $('#previous').disabled=offset<3;$('#next').disabled=offset>max-3;
 const progress=$('.progress span');
 progress.style.width=100*gallery.clientWidth/Math.max(1,gallery.scrollWidth)+'%';
 progress.style.transform='translateX('+(100*offset/Math.max(1,gallery.clientWidth))+'%)';
}
function page(direction){
 const cards=$$('.project',gallery);if(cards.length<2)return;const cell=cards[1].offsetLeft-cards[0].offsetLeft;if(!cell)return;
 gallery.scrollBy({left:direction*Math.max(1,Math.floor((gallery.clientWidth+15)/cell))*cell,behavior:reduced.matches?'instant':'smooth'});
}
listen($('#previous'),'click',()=>page(-1));listen($('#next'),'click',()=>page(1));
listen(gallery,'scroll',carouselUpdate);
const filters=$$('[data-filter]');
function filter(value){
 $$('.project',gallery).forEach(el=>el.hidden=value!=='all'&&value!==el.dataset.type);
 filters.forEach(el=>el.setAttribute('aria-pressed',String(value===el.dataset.filter)));
}
filters.forEach(el=>listen(el,'click',()=>filter(el.dataset.filter)));
function showMode(){
 allButton.innerHTML=expanded?'<svg class="ico" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-close"/></svg>'+say('Recolher','Collapse'):'<svg class="ico" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-grid"/></svg><span>'+say('Ver todos','View all')+' <span class="num">('+gallery.children.length+')</span></span>';
 allButton.setAttribute('aria-expanded',String(expanded));
}
let oldScroll=0;
listen(allButton,'click',()=>{
 if(!expanded)oldScroll=gallery.scrollLeft;
 expanded=!expanded;
 work.classList.toggle('expanded',expanded);$('.filters').hidden=!expanded;
 filter('all');showMode();
 if(!expanded){gallery.scrollLeft=oldScroll;carouselUpdate()}
 schedule();
});
let palette=['#ff2469','#9657ff'];
const timeline=$('input',mini);
const players=$$('.track').map((root,id)=>{
 const p={root,id,el:$('audio',root),btn:$('.toggle',root),range:$('input',root),c:$('canvas',root),time:$('.clock',root),dur:$('.dur',root),title:$('.trackTitle',root),peaks:null,attempted:false};
 p.duration=Number(p.range.max);
 p.position=0;
 return p;
});
function draw(p){
 const w=p.w,h=p.h;if(!w||!h)return;
 const ctx=p.ctx,n=Math.max(1,Math.floor(w/(p.id?4.4:4.1)));
 ctx.clearRect(0,0,w,h);
 const gradient=ctx.createLinearGradient(0,0,w,0);
 gradient.addColorStop(0,palette[0]);gradient.addColorStop(1,palette[1]);
 let seed=14179+p.id*1483;
 const noise=()=>{seed=seed*16807%2147483647;return seed/2147483647};
 const pos=p.position/p.duration;
 for(let i=0;i<n;i++){
  const t=(i+.5)/n, x=w*t;
  const shape=.2+.8*Math.pow(Math.abs(Math.sin(19*t+p.id)*.61+Math.sin(36*t+p.id*.66)*.39),.58);
  const level=p.peaks?p.peaks[Math.floor(t*p.peaks.length)]:Math.max(.05,shape*(.22+.83*noise())*Math.min(1,16*t,16-16*t));
  const tall=Math.max(p.id?2.5:1.4,(h-3)*Math.min(1,level));
  ctx.strokeStyle=t<pos?gradient:p.id?'#8d789d':'#beaeca';
  ctx.globalAlpha=t<=pos?1:p.id?.65:.54+Math.min(.4,level*.57);
  ctx.lineCap='round';ctx.lineWidth=p.id?2.55:2.3;
  ctx.beginPath();ctx.moveTo(x,(h-tall)*.5);ctx.lineTo(x,(h+tall)*.5);ctx.stroke();
 }
 if(!p.id&&pos>0&&pos<1){ctx.globalAlpha=1;ctx.strokeStyle="#fff";ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(w*pos,1);ctx.lineTo(w*pos,h-1);ctx.stroke()}
}
function sizeTrack(p){
 const box=p.c.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);
 p.w=box.width;p.h=box.height;
 p.c.width=Math.round(p.w*dpr);p.c.height=Math.round(p.h*dpr);
 p.ctx=p.c.getContext('2d');if(!p.ctx){p.w=0;return}
 p.ctx.scale(dpr,dpr);draw(p);
}
async function measure(p){
 if(p.attempted||!window.OfflineAudioContext)return;
 p.attempted=true;
 try{
  const r=await fetch(p.el.currentSrc||p.el.src,{credentials:'omit',cache:'force-cache'});
  if(!r.ok)return;
  const off=new OfflineAudioContext(1,1,16000);
  const buf=await off.decodeAudioData(await r.arrayBuffer());
  const arr=buf.getChannelData(0),segments=240,step=Math.floor(arr.length/segments);
  let peak=0;
  const bins=Array.from({length:segments},(_,i)=>{
   let v=0;for(let j=i*step;j<(i+1)*step;j++)v+=arr[j]*arr[j];
   v=Math.sqrt(v/step);peak=Math.max(v,peak);return v;
  });
  if(peak>0){p.peaks=bins.map(v=>Math.pow(v/peak,.55));draw(p)}
 }catch{/* O player nativo continua disponível sem a leitura das amplitudes. */}
}
function miniVisibility(){
 if(!active){mini.hidden=true;return}
 const rc=active.root.getBoundingClientRect();
 mini.hidden=rc.bottom>bar.offsetHeight&&rc.top<innerHeight-24;
}
function sync(p){
 const playing=!p.el.paused&&!p.el.ended;
 p.root.classList.toggle('isPlaying',playing);
 p.btn.setAttribute('aria-label',(playing?say('Pausar ','Pause '):say('Ouvir ','Play '))+p.title.textContent);
 if(active===p){
  mini.classList.toggle('isPlaying',playing);
  $('strong',mini).textContent=p.title.textContent;
  timeline.max=p.duration;miniVisibility();
 }
}
function update(p,t=p.el.currentTime){
 p.position=t||0;
 p.time.textContent=clock(p.position)+' / ';
 p.range.value=p.position;
 if(active===p){timeline.value=p.position;$('time',mini).textContent=clock(p.position)}
 draw(p);
}
function play(p){
 if(active===p&&!p.el.paused){p.el.pause();return}
 if(active&&active!==p)active.el.pause();
 active=p;
 if(p.el.ended||p.position>=p.duration-.04)p.el.currentTime=0;
 if(p.el.error)p.el.load();
 p.btn.setAttribute('aria-busy','true');
 p.el.play().catch(err=>{
  if(err.name==='AbortError')return;
  if(active===p){active=null;mini.hidden=true}
  sync(p);
  announce('Não consegui carregar a gravação. Confira sua conexão e tente de novo.','Audio could not load. Check your connection and try again.');
 }).finally(()=>p.btn.removeAttribute('aria-busy'));
 sync(p);update(p);
}
function seek(p,v){
 if(!p)return;
 if(!p.el.readyState){
  p.pending=v;
  if(!p.waiting){p.waiting=true;p.el.load()}
 }else p.el.currentTime=Number(v);
 update(p,Number(v));
}
players.forEach(p=>{
 sizeTrack(p);
 if('ResizeObserver' in window){p.observer=new ResizeObserver(()=>sizeTrack(p));p.observer.observe(p.c)}else listen(window,'resize',()=>sizeTrack(p));
 listen(p.btn,'click',()=>play(p));
 listen(p.el,'playing',()=>{sync(p);measure(p)});
 listen(p.el,'pause',()=>sync(p));
 listen(p.el,'loadedmetadata',()=>{
  p.waiting=false;
  if(isFinite(p.el.duration)&&p.el.duration>0){p.duration=p.el.duration;p.range.max=p.duration;p.dur.textContent=clock(p.duration)}
  if(p.pending!=null){p.el.currentTime=p.pending;p.pending=null}
  sync(p);update(p);
 });
 listen(p.el,'error',()=>{p.waiting=false;p.btn.removeAttribute('aria-busy');sync(p)});
 listen(p.el,'timeupdate',()=>update(p));
 listen(p.el,'ended',()=>{if(p===active){active=null;mini.hidden=true}p.el.currentTime=0;sync(p);update(p,0)});
 listen(p.range,'input',()=>seek(p,p.range.value));
});
listen($('#playMini'),'click',()=>{if(active)play(active)});
listen(timeline,'input',()=>seek(active,timeline.value));
listen($('#stopMini'),'click',()=>{if(active){active.el.pause();active=null}mini.hidden=true});
const contact=$('#contactForm'), info=$('#info');
function modal(d){menuOpen(false);if(active)active.el.pause();d.showModal()}
$$('[data-contact]').forEach(b=>listen(b,'click',()=>modal(contact)));
$$('[data-info]').forEach(b=>listen(b,'click',()=>{const img=$('img',b);$('img',info).hidden=!img;if(img)$('img',info).src=img.src;$('#credit-name').textContent=$('.caption b',b).textContent;$('p',info).textContent=$('.caption',b).lastElementChild.textContent;modal(info)}));
$$('dialog').forEach(d=>{
 listen($('.close',d),'click',()=>d.close());
 listen(d,'click',e=>{
  if(e.target!==d)return;
  let {left,right,top,bottom}=d.getBoundingClientRect();
  if(e.clientX<left||e.clientX>right||e.clientY<top||e.clientY>bottom)d.close();
 });
});
$$('.copy').forEach(b=>listen(b,'click',async()=>{
 const a=$('a',b.parentNode);
 try{await navigator.clipboard.writeText(a.textContent);announce('E-mail copiado.','Email copied.')}
 catch{let s=window.getSelection();s.removeAllRanges();let r=document.createRange();r.selectNodeContents(a);s.addRange(r);announce('E-mail selecionado. Use a opção de copiar.','Email selected. Use Copy to save it.')}
}));
listen($('form'),'submit',async e=>{
 e.preventDefault();
 if(state.editing){announce('Use o site público para enviar mensagens.','Use the public page to send a message.');return}
 const form=e.target,submit=$('[type="submit"]',form),f=new FormData(form);
 submit.disabled=true;
 try{
  const result=await fetch('/contato',{method:'POST',body:f,credentials:'same-origin'});
  if(result.ok){
   form.reset();announce('Mensagem enviada. Obrigado!','Thank you! Your message has been sent.');
  }else{
   const msg=f.get('message')+'\n\n'+f.get('person')+'\n'+f.get('email');
   location.href=$('.email a',contact).href+'?subject='+encodeURIComponent(f.get('subject'))+'&body='+encodeURIComponent(msg);
   announce('Conclua o envio no seu aplicativo de e-mail.','Finish sending in your email app.');
  }
 }catch{announce('Confira sua conexão ou use o e-mail abaixo.','Check your connection or use the email below.')}
 finally{submit.disabled=false}
});

const bilingual=$$('[data-en]').map(node=>[node,node.textContent,node.dataset.en]);
const labels=$$('[data-label]').map(node=>[node,node.getAttribute('aria-label'),node.dataset.label]);
function language(next){
 en=next==='en';
 document.cookie='tokaira_lang='+(en?'en':'pt')+'; path=/; max-age=31536000; SameSite=Lax';
 document.documentElement.lang=en?'en':'pt-BR';
 document.title=config.name+' — '+say('Dublador','Brazilian voice actor');
 bilingual.forEach(([node,pt,eng])=>node.textContent=say(pt,eng));
 labels.forEach(([node,pt,eng])=>node.setAttribute('aria-label',say(pt,eng)));
 renderProfile();
 $('textarea').placeholder=say('Qual é o personagem, o tamanho do roteiro e o prazo?','Who is the character, how long is the script and when is it due?');
 $$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===next)));
 players.forEach(sync);showMode();schedule();
}
$$('[data-lang]').forEach(b=>listen(b,'click',()=>language(b.dataset.lang)));
const {catalogue,roster,defaults,initial}=state;
const fragmentShader="\r\n      precision highp float;\r\n      uniform vec2  u_res;\r\n      uniform float u_time;\r\n      uniform vec2  u_mouse;       \n      uniform float u_rotation;    \n      uniform float u_speed;\r\n      uniform float u_scale;\r\n      uniform float u_frequency;\r\n      uniform float u_warp;\r\n      uniform float u_mouseInfl;\r\n      uniform float u_noise;\r\n      uniform float u_parallax;\r\n      uniform float u_intensity;\r\n      uniform float u_bandWidth;\r\n      uniform vec3  u_c1;\r\n      uniform vec3  u_c2;\r\n      uniform vec3  u_c3;\r\n      uniform vec3  u_bg;\r\n      uniform float u_opacity;\r\n      float hash(vec2 p) {\r\n        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);\r\n      }\r\n      float vnoise(vec2 p) {\r\n        vec2 i = floor(p);\r\n        vec2 f = fract(p);\r\n        float a = hash(i);\r\n        float b = hash(i + vec2(1.0, 0.0));\r\n        float c = hash(i + vec2(0.0, 1.0));\r\n        float d = hash(i + vec2(1.0, 1.0));\r\n        vec2 u = f * f * (3.0 - 2.0 * f);\r\n        return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);\r\n      }\r\n      vec3 palette(float t) {\r\n        t = fract(t);\r\n        if (t < 0.5) return mix(u_c1, u_c2, smoothstep(0.0, 0.5, t));\r\n        return mix(u_c2, u_c3, smoothstep(0.5, 1.0, t));\r\n      }\r\n      void main() {\r\n        vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);\r\n        vec2 mouse = (u_mouse - 0.5);\r\n        uv += mouse * u_parallax;\r\n        float t = u_time * u_speed;\r\n        float total = 0.0;\r\n        vec3 col = vec3(0.0);\r\n        vec3 colors[3];\r\n        colors[0] = u_c1;\r\n        colors[1] = u_c2;\r\n        colors[2] = u_c3;\r\n        for (int i = 0; i < 3; i++) {\r\n          float fi = float(i);\r\n          float baseAngle = u_rotation + fi * 22.0; \n          float angle = baseAngle + sin(t * 0.5 + fi * 1.7) * 14.0;\r\n          float a = radians(angle);\r\n          float cs = cos(a), sn = sin(a);\r\n          vec2 ruv = mat2(cs, -sn, sn, cs) * uv;\r\n          float shift = sin(t * 0.4 + fi * 2.3) * 0.35;\r\n          float w = vnoise(ruv * 1.2 + vec2(t * 0.2, -t * 0.15 + fi)) - 0.5;\r\n          ruv.x += w * u_warp;\r\n          float d = abs(ruv.x - shift);\r\n          float width = 4.0 + sin(t * 0.6 + fi * 1.3) * 1.5;\r\n          float beam = exp(-d * width) * 0.7;\r\n          col += colors[i] * beam;\r\n          total += beam;\r\n        }\r\n        col /= max(total, 0.001);\r\n        col *= total * u_intensity;\r\n        col = u_bg + col;\r\n        float vign = (1.0 - smoothstep(0.3, 1.4, length(uv)));\r\n        col *= mix(0.5, 1.0, vign);\r\n        float n = (hash(gl_FragCoord.xy + t) - 0.5) * u_noise;\r\n        col += n;\r\n        col = mix(u_bg, col, u_opacity);\r\n        gl_FragColor = vec4(col, 1.0);\r\n      }\r\n    ";
const defaultPhoto='/showcase/avatar.webp',defaultCard='/showcase/polaroid.webp';
const dup=x=>JSON.parse(JSON.stringify(x));
const cap=(x,min,max)=>Math.min(max,Math.max(min,x));
const text=(s,max=128)=>typeof s==='string'?s.trim().slice(0,max):'';
function validUrl(s){
 const href=text(s,1500);if(!href)return '';
 try{const u=new URL(href);return (u.protocol==='https:')&&u.hostname&&!u.username&&!u.password?u.href:''}catch{return ''}
}
const trimIG=s=>text(s,31).replace(/^@/,'');
let saved=dup(initial),config=dup(initial);
const picked=o=>en?(o.en||o.pt):(o.pt||o.en);
function renderIntro(){
 const content=$('.bio');content.replaceChildren();
 const intro=say(config.lead.pt,config.lead.en).trim();
 const items=config.credits.filter(c=>picked(c.who).trim()||picked(c.title).trim());
 const extras=items.filter(c=>!picked(c.who).trim()&&/^Voz(es)? adicio/.test(catalogue[c.source]?.who||''));
 const available=items.filter(c=>!extras.includes(c));
 if(intro&&(available.length||!extras.length||intro!==picked(defaults.lead)))content.append(intro);
 function titleLink(credit,c,workName){
  const href=validUrl(c.url);
  if(!href)return credit.append(workName);
  const a=document.createElement('a');a.textContent=workName;a.href=href;a.target='_blank';a.rel='noopener noreferrer';credit.append(a);
 }
 available.forEach((c,i)=>{
  if(i)content.append(i===available.length-1?say(' e ',' and '):', ');
  else if(intro)content.append(' ');
  const role=picked(c.who).trim(),workName=picked(c.title).trim();
  const credit=document.createElement('span');credit.className='creditName';
  if(role){
   if(!en&&c.article)credit.append(c.article+'\u00a0');
   const strong=document.createElement('b');strong.textContent=role;credit.append(strong);
  }
  if(workName){
   if(role)credit.append(say(' em ',' in '));
   titleLink(credit,c,workName);
  }
  content.append(credit);
 });
 if(available.length&&!/[.?!…]$/.test(content.textContent))content.append('.');
 if(extras.length){
  if(content.textContent.trim()){
   if(!/[.?!…]$/.test(content.textContent))content.append('.');
   content.append(say(' Também gravei vozes adicionais em ',' I also provided additional voices in '));
  }else content.append(say('Gravei vozes adicionais em ','I provided additional voices in '));
  extras.forEach((c,i)=>{
   if(i)content.append(i===extras.length-1?say(' e ',' and '):', ');
   titleLink(content,c,picked(c.title).trim());
  });
  content.append('.');
 }
 content.hidden=!content.textContent.trim();
 if($('#liveText'))$('#liveText').textContent=content.textContent||'Sem apresentação';
}
function renderProfile(){
 const name=config.name.trim()||defaults.name,who=trimIG(config.ig)||defaults.ig;
 $$('[data-name]').forEach(n=>n.textContent=name);
 $$('.logo').forEach(n=>n.setAttribute('aria-label',name));
 $('.job').textContent=picked(config.job);$('.job').hidden=!picked(config.job).trim();
 document.title=name+' — '+say('Dublador','Brazilian voice actor');
 $('#portraitImage').alt='Avatar de '+name;$('#cardPic').alt=name;
 const photo=config.photo||defaultPhoto;
 for(const img of [$('#portraitImage'),$('#thumb')])if(img&&img.getAttribute('src')!==photo)img.setAttribute('src',photo);
 const polaroid=config.card||defaultCard;
 for(const img of [$('#cardPic'),$('#thumbCard')])if(img&&img.getAttribute('src')!==polaroid)img.setAttribute('src',polaroid);
 rootStyle.setProperty('--card-zoom',config.cardZoom/100);rootStyle.setProperty('--card-x',config.cardX+'%');rootStyle.setProperty('--card-y',config.cardY+'%');
 $$('[data-ig]').forEach(a=>a.href='https://www.instagram.com/'+encodeURIComponent(who)+'/');
 $('.account span').textContent='@'+who;
 const hero=$('.hero');hero.dataset.edge=config.edge;hero.dataset.shape=config.shape;hero.dataset.layout=config.layout;
 if($('#photoTools'))$('#photoTools').hidden=config.shape==='none';
 rootStyle.setProperty('--photo-scale',config.size/100);rootStyle.setProperty('--zoom',config.zoom/100);
 rootStyle.setProperty('--fx',config.x+'%');rootStyle.setProperty('--fy',config.y+'%');
 renderIntro();
 motionDirty=true;wake();
}
const ticker=$('.ticker'),names=$('#clientNames'),stream=$('.stream'),partners=$('.partners');
let tickerSignature='',tickRAF=0;
function fillCount(view,period){return Math.max(2,Math.ceil((view+1)/period)+1)}
function sizeTicker(){
 tickRAF=0;
 if(!config.clients.length){partners.hidden=true;return}
 partners.hidden=false;
 const stop=reduced.matches||!config.rate||!config.speed;
 stream.classList.toggle('static',stop);
 if(stop){tickerSignature='';while(ticker.children.length>1)ticker.lastElementChild.remove();return}
 const width=names.getBoundingClientRect().width;
 if(!(width>0))return;
 const copies=fillCount(stream.clientWidth,width);
 const signature=[width,copies,config.rate].join('|');
 if(signature===tickerSignature)return;
 tickerSignature=signature;
 while(ticker.children.length>copies)ticker.lastElementChild.remove();
 while(ticker.children.length<copies){
  const copy=names.cloneNode(true);copy.removeAttribute('id');copy.setAttribute('aria-hidden','true');ticker.append(copy);
 }
 ticker.style.setProperty('--shift',-width+'px');
 ticker.style.setProperty('--duration',width/config.rate+'s');
}
function tickerLater(){if(!tickRAF)tickRAF=requestAnimationFrame(sizeTicker)}
function renderClients(){
 tickerSignature='';ticker.replaceChildren(names);names.replaceChildren();
 config.clients.forEach(n=>{const span=document.createElement('span');span.textContent=n;names.append(span)});
 sizeTicker();
}
function applyStyles(){
 palette=[config.a,config.b];
 rootStyle.setProperty('--pink',config.a);rootStyle.setProperty('--amethyst',config.b);
 rootStyle.setProperty('--power',config.light/100);
 rootStyle.setProperty('--period',(830/Math.max(1,config.speed))+'s');
 document.documentElement.classList.toggle('hasGradient',config.gradient);
 document.documentElement.classList.toggle('noMove',!config.speed||reduced.matches);
 players.forEach(draw);sizeTicker();refreshMotion();
}
function applyAll(){renderProfile();renderClients();applyStyles();schedule()}
/* Um só relógio para a luz do fundo, as ondas e o cursor. */
const light=$('#light'),silk=$('#silk'),halo=$('#halo'),tail=$('#tail'),pointer=matchMedia('(pointer:fine)');
const mouse={x:.5,y:.5,sx:.5,sy:.5},points=[];
const cloth=silk.getContext('2d'),rimCtx=halo.getContext('2d'),trailCtx=tail.getContext('2d');
const rgb=h=>[1,3,5].map(n=>parseInt(h.slice(n,n+2),16));
let lastMove=-1000,frameId=0,prevTime=0,elapsed=0,lastArt=-1000,lastLight=-1000,motionDirty=true,heroVisible=true,haloVisible=true,canvasGL=null,pulse=0;
function initLight(){
 let gl=light.getContext('webgl',{antialias:false,alpha:false,depth:false,powerPreference:'low-power'});
 if(!gl)return null;
 function compile(kind,source){
  const s=gl.createShader(kind);gl.shaderSource(s,source);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){gl.deleteShader(s);return null}
  return s;
 }
 const vs=compile(gl.VERTEX_SHADER,'attribute vec2 a_pos;void main(){gl_Position=vec4(a_pos,0.,1.);}');
 const fs=compile(gl.FRAGMENT_SHADER,fragmentShader);
 if(!vs||!fs)return null;
 const prog=gl.createProgram();gl.attachShader(prog,vs);gl.attachShader(prog,fs);gl.linkProgram(prog);
 gl.deleteShader(vs);gl.deleteShader(fs);
 if(!gl.getProgramParameter(prog,gl.LINK_STATUS))return null;
 gl.useProgram(prog);
 const quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const pos=gl.getAttribLocation(prog,'a_pos');gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
 const uniforms={};
 const loc=name=>uniforms[name]||(uniforms[name]=gl.getUniformLocation(prog,'u_'+name));
 for(const [k,v] of Object.entries({rotation:55,speed:.26,warp:.42,parallax:.095,noise:.014,intensity:.48,opacity:.87}))gl.uniform1f(loc(k),v);
 gl.uniform3f(loc('bg'),.035,.018,.057);
 return t=>{
  gl.viewport(0,0,light.width,light.height);
  gl.uniform2f(loc('res'),light.width,light.height);
  gl.uniform1f(loc('time'),t);
  gl.uniform2f(loc('mouse'),mouse.sx,1-mouse.sy);
  const c=rgb(config.a),d=rgb(config.b);
  gl.uniform3fv(loc('c1'),c.map(n=>n*.72/255));
  gl.uniform3fv(loc('c2'),d.map(n=>n*.72/255));
  gl.uniform3fv(loc('c3'),c.map((n,i)=>(n*.78+d[i]*.22)/255));
  gl.drawArrays(gl.TRIANGLES,0,3);
 };
}
function resizeArt(){
 const res=Math.min(1.6,devicePixelRatio||1);
 for(const [c,ctx] of [[silk,cloth],[halo,rimCtx],[tail,trailCtx]]){
  if(!ctx)continue;
  const r=c.getBoundingClientRect(),d=c===tail?1:res;
  const w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));
  if(c.width!==w)c.width=w;
  if(c.height!==h)c.height=h;
  ctx.setTransform(d,0,0,d,0,0);c.viewW=r.width;c.viewH=r.height;
 }
 const ratio=Math.min(.64,920/Math.max(1,innerWidth));
 const w=Math.max(1,Math.round(innerWidth*ratio)),h=Math.max(1,Math.round(innerHeight*ratio));
 if(light.width!==w)light.width=w;
 if(light.height!==h)light.height=h;
 motionDirty=true;wake();
}
function waveShape(x,k,t,px,py){
 const tau=2*Math.PI,u=x-.5;
 const a=.128*Math.sin(x*tau*1.94+t*.46+k*1.66+.35)+.064*Math.cos(x*tau*3.08-t*.41-k*2.05);
 const b=.6+.28*Math.cos(u*tau*2.05+t*.36+1.1)+.18*Math.sin(x*tau*4.4+t*.62);
 const c=.073*Math.sin(x*tau*.95+t*.23+1.3)+.03*Math.sin(x*tau*4.1+k*2.8+t*.3);
 const pick=Math.exp(-28*(x-px)*(x-px));
 return a*b+c+(py-.5)*.16*pick;
}
function paintSilk(t){
 if(!cloth)return;
 const w=silk.viewW,h=silk.viewH,ctx=cloth;
 ctx.clearRect(0,0,w,h);if(!config.waves||!w||!h)return;
 const ramp=ctx.createLinearGradient(0,0,w,0);
 ramp.addColorStop(0,config.b);ramp.addColorStop(.23,config.a);ramp.addColorStop(.49,'#ef76d6');ramp.addColorStop(.79,config.b);ramp.addColorStop(1,config.a);
 ctx.strokeStyle=ramp;ctx.lineJoin='round';ctx.globalCompositeOperation='lighter';
 const n=w<600?23:36,steps=Math.min(470,Math.ceil(w/5)),amp=config.height/100*(1+pulse*.46);
 for(let i=0;i<n;i++){
  const k=i/(n-1)*2-1;ctx.beginPath();
  for(let j=0;j<=steps;j++){
   const x=j/steps,py=h*(.5+waveShape(x,k,t,mouse.sx,mouse.sy)*amp);
   if(j)ctx.lineTo(x*w,py);else ctx.moveTo(0,py);
  }
  ctx.lineWidth=i%12? .78:1.35;
  ctx.globalAlpha=(.074+.275*Math.pow(1-Math.abs(k),.66))*(1+pulse*.3);
  ctx.stroke();
 }
 ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
}
function paintHalo(t){
 if(!rimCtx)return;
 const ctx=rimCtx,w=halo.viewW,h=halo.viewH;
 ctx.clearRect(0,0,w,h);
 if(!w||!h||config.edge!=='meter'||config.shape!=='circle')return;
 const grad=ctx.createLinearGradient(0,h*.28,w,h*.8);
 grad.addColorStop(0,config.a);grad.addColorStop(.52,'#ff96ce');grad.addColorStop(1,config.b);
 const r=w/2.52,ri=r*1.061,N=104;
 ctx.strokeStyle=grad;ctx.lineCap='round';ctx.lineWidth=cap(w/155,1.2,2.1);
 for(let i=0;i<N;i++){
  const a=i*Math.PI*2/N,c=Math.cos(a),s=Math.sin(a);
  const side=Math.pow(Math.abs(c),5.5);
  const lobe=.51+.26*Math.cos(5*a-1.1*t)+.23*Math.cos(8*a+.61*t);
  const pick=.5+.5*Math.sin(i*12.976+a*2+Math.sin(t*1.8+i*2)*.96);
  const env=cap(side*(.34+.31*lobe+.53*pick)+.12*lobe,0,1);
  const ro=ri+r*(.014+.109*env+.056*env*pulse);
  ctx.globalAlpha=.28+.64*env;
  ctx.beginPath();ctx.moveTo(w*.5+c*ri,h*.5+s*ri);ctx.lineTo(w*.5+c*ro,h*.5+s*ro);ctx.stroke();
 }
 ctx.globalAlpha=1;
}
function canMove(){return !reduced.matches&&config.speed>0}
function onPointer(e){
 if(!canMove()||e.pointerType==='touch')return;
 mouse.x=e.clientX/innerWidth;mouse.y=e.clientY/innerHeight;
 if(config.trail&&pointer.matches&&trailCtx){
  const now=performance.now();
  if(now-lastMove>380)points.length=0;
  lastMove=now;
  points.unshift({x:e.clientX,y:e.clientY,t:now});
  if(points.length>46)points.length=46;
 }
 wake();
}
function clearTrail(){
 points.length=0;
 if(trailCtx)trailCtx.clearRect(0,0,tail.width,tail.height);
}
function paintTrail(now){
 if(!points.length||!trailCtx)return;
 const ctx=trailCtx;
 ctx.clearRect(0,0,tail.width,tail.height);
 while(points.length&&now-points[points.length-1].t>215)points.pop();
 const c=rgb(config.a),d=rgb(config.b);
 ctx.lineJoin='round';ctx.lineCap='round';ctx.shadowBlur=5;
 for(let i=1;i<points.length;i++){
  const a=points[i-1],b=points[i],u=cap((now-b.t)/215,0,1);
  const color=c.map((n,j)=>Math.round(n+(d[j]-n)*u));
  ctx.strokeStyle='rgba('+color.join(',')+','+((1-u)**1.6*.59)+')';ctx.shadowColor=ctx.strokeStyle;ctx.lineWidth=3.1*(1-u)+.24;
  ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
 }
}
function wake(){if(!frameId&&!document.hidden)frameId=requestAnimationFrame(renderFrame)}
function renderFrame(now){
 frameId=0;if(document.hidden)return;
 const running=canMove(),dt=prevTime?Math.max(0,Math.min(75,now-prevTime)):0;prevTime=now;
 if(running)elapsed+=dt*.00001*config.speed;
 const sm=1-Math.exp(-dt*.0045);mouse.sx+=(mouse.x-mouse.sx)*sm;mouse.sy+=(mouse.y-mouse.sy)*sm;
 if(running&&config.react&&active&&!active.el.paused){
  const p=active,level=p.peaks?.[Math.floor(p.el.currentTime/Math.max(1,p.duration)*p.peaks.length)];
  pulse+=((level??(.37+.13*Math.sin(11*elapsed)))-pulse)*.15;
 }else pulse*=.9;
 if(canvasGL&&config.aurora&&config.light&&(motionDirty||now-lastLight>40)){canvasGL(elapsed);lastLight=now}
 if(now-lastArt>=30||motionDirty){
  if(heroVisible||motionDirty)paintSilk(elapsed);
  if(haloVisible||motionDirty)paintHalo(elapsed);
  lastArt=now;
 }
 if(points.length)paintTrail(now);
 motionDirty=false;
 if(running&&(points.length||heroVisible&&config.waves||haloVisible&&config.edge==='meter'||config.aurora&&config.light&&canvasGL))wake();
}
function refreshMotion(){
 if(config.aurora&&config.light&&!canvasGL&&canMove()){
  try{canvasGL=initLight()}catch{canvasGL=null}
 }
 light.hidden=!config.aurora||!canvasGL;
 document.documentElement.classList.toggle('cssLight',config.aurora&&!canvasGL&&canMove());
 if(!config.trail||!canMove())clearTrail();
 motionDirty=true;wake();
}
function observeMotion(){
 resizeArt();
 if('ResizeObserver' in window){
  const sizes=new ResizeObserver(resizeArt);
  for(const target of [silk,halo])sizes.observe(target);
  const ribbon=new ResizeObserver(tickerLater);ribbon.observe(names);ribbon.observe(stream);
  new ResizeObserver(carouselUpdate).observe(gallery);
 }
 if('IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>{
   for(const e of entries){
    if(e.target===silk)heroVisible=e.isIntersecting;
    if(e.target===halo)haloVisible=e.isIntersecting;
    if(e.target===stream)ticker.classList.toggle('wait',!e.isIntersecting);
   }
   motionDirty=true;wake();
  });
  for(const c of [silk,halo,stream])io.observe(c);
  const fade=new IntersectionObserver(list=>{
   for(const e of list)if(e.isIntersecting){if(canMove())e.target.classList.add('arrived');fade.unobserve(e.target)}
  },{threshold:.04});
  $$('.work .row,.stats,.about,.voiceList,.services h2,.serviceList,.studioCopy,.hardware,.contact h2').forEach(c=>fade.observe(c));
 }
 listen(window,'resize',()=>{resizeArt();tickerLater()});
 listen(window,'pointermove',onPointer);
 listen(document,'pointerleave',()=>{mouse.x=mouse.y=.5;clearTrail()});
 listen(window,'blur',clearTrail);
 listen(document,'visibilitychange',()=>{clearTrail();prevTime=0;if(document.hidden){cancelAnimationFrame(frameId);frameId=0}else wake()});
 listen(light,'webglcontextlost',e=>{e.preventDefault();canvasGL=null;light.hidden=true;document.documentElement.classList.toggle('cssLight',canMove()&&config.aurora)});
 listen(light,'webglcontextrestored',refreshMotion);
 reduced.addEventListener?.('change',()=>{applyStyles();if(typeof noteMotion==="function")noteMotion()});
 document.fonts?.ready.then(()=>{sizeTicker();players.forEach(sizeTrack)});
}
renderProfile();renderClients();observeMotion();applyStyles();carouselUpdate();scrollUpdate();
if(document.documentElement.lang==='en'||document.cookie.split(';').some(x=>x.trim()==='tokaira_lang=en'))language('en');`;
