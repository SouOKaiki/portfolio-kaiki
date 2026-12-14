export const editorScript = String.raw`function normalize(data){
 if(!data||!Array.isArray(data.credits)||!Array.isArray(data.clients)||!data.name)throw Error('Formato inválido.');
 const out=dup(defaults);
 out.name=text(data.name,54);out.ig=trimIG(data.ig);
 if(!out.name||!/^[a-zA-Z0-9_.]{1,30}$/.test(out.ig))throw Error('Confira o nome e o Instagram.');
 const languagePair=(obj,max)=>({pt:text(obj?.pt,max),en:text(obj?.en,max)});
 out.lead=languagePair(data.lead,200);out.job=languagePair(data.job,90);
 out.credits=data.credits.slice(0,12).map(c=>{
  const item={article:['do','da','de','dos','das',''].includes(c.article)?c.article:'do',who:languagePair(c.who,70),title:languagePair(c.title,100),url:validUrl(c.url),source:Number.isInteger(c.source)&&catalogue[c.source]?c.source:-1};
  if(text(c.url)&&!item.url)throw Error('Use um link com https:// ou deixe o campo em branco.');
  if(!(item.who.pt||item.who.en||item.title.pt||item.title.en))throw Error('Preencha o crédito adicionado ou remova-o.');
  return item;
 });
 for(const k of ['gradient','react','trail','aurora','waves'])if(typeof data[k]==='boolean')out[k]=data[k];
 for(const k of ['a','b'])if(/^#[\da-fA-F]{6}$/.test(data[k]))out[k]=data[k];
 for(const [key,lo,hi] of [['cardX',0,100],['cardY',0,100],['cardZoom',100,200],['size',72,135],['zoom',100,200],['x',0,100],['y',0,100],['light',0,100],['height',15,140],['speed',0,180],['rate',0,120]]){
  if(Number.isFinite(data[key]))out[key]=cap(Math.round(data[key]),lo,hi);
 }
 if(['circle','square','portrait','none'].includes(data.shape))out.shape=data.shape;
 if(['center','side'].includes(data.layout))out.layout=data.layout;
 if(['rim','meter','bare'].includes(data.edge))out.edge=data.edge;
 for(const key of ['card','photo'])if(data[key]){
  if(typeof data[key]==="string"&&validUrl(data[key])&&data[key].startsWith(state.mediaBase)){out[key]=data[key];continue}
  if(typeof data[key]!=='string'||data[key].length>3600000||!/^data:image\/(png|jpeg|webp|avif);base64,[a-zA-Z0-9+/=]+$/.test(data[key]))throw Error('Foto inválida. Escolha um arquivo de até 2,5 MB.');
  out[key]=data[key];
 }
 out.clients=data.clients.map(c=>text(c,100)).filter(Boolean).slice(0,120);
 return out;
}

let imageTab='photo',viewer=false;
function exitVisitor(){
 viewer=false;edButton.hidden=false;edButton.focus({preventScroll:true});
}
function choosePhotoTab(key){
 imageTab=key;
 const card=key==='card';
 $('#avatarTools').hidden=card;$('#cardTools').hidden=!card;
 $('#choosePic span').textContent=card?'Trocar foto da Polaroid':'Trocar avatar';
 $('#defaultPic').textContent=card?'Restaurar foto de camisa vermelha':'Restaurar desenho da coroa';
 $$('[data-pic]').forEach(b=>b.setAttribute('aria-pressed',String(key===b.dataset.pic)));
 goToSection();
}
function setPicture(key,src){
 config[key]=src;
 if(key==='card'){
  config.cardZoom=100;config.cardY=src?50:defaults.cardY;config.cardX=50;
 }else{
  config.zoom=100;config.y=config.x=50;
  if(config.shape==='none')config.shape='circle';
 }
 mark();renderProfile();updateForm();resizeArt();
}
async function webPicture(file){
 if(!/^image\/(png|jpeg|webp|avif)$/.test(file.type))throw Error('Escolha uma imagem em JPG, PNG, AVIF ou WebP.');
 if(file.size>32000000)throw Error('Escolha uma imagem de até 32 MB.');
 const url=URL.createObjectURL(file);
 try{
  const pic=new Image();pic.src=url;await pic.decode();
  const ratio=Math.min(1,1280/Math.max(pic.naturalWidth,pic.naturalHeight));
  if(ratio===1&&file.size<=1200000){
   return await new Promise((resolve,reject)=>{
    const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(Error('Falha na leitura da imagem.'));reader.readAsDataURL(file);
   });
  }
  const canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.round(pic.naturalWidth*ratio));canvas.height=Math.max(1,Math.round(pic.naturalHeight*ratio));
  const ctx=canvas.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(pic,0,0,canvas.width,canvas.height);
  let src=canvas.toDataURL('image/webp',.93);
  if(src.length>1760000)src=canvas.toDataURL('image/jpeg',.86);
  if(src.length>2100000)throw Error('Escolha uma imagem de resolução menor.');
  return src;
 }finally{URL.revokeObjectURL(url)}
}
function bindPhotos(){
 listen($('#visit'),'click',()=>{
  edit(false);viewer=true;edButton.hidden=true;
  announce('Modo visitante. Use Esc ou recarregue a página para voltar ao editor.','Visitor view. Press Esc or reload to show the editor again.');
 });
 listen($('#jumpPhotos'),'click',()=>changeTab('fotos'));
 $$('[data-pic]').forEach(b=>listen(b,'click',()=>choosePhotoTab(b.dataset.pic)));
 const input=$('#picFile');
 listen($('#choosePic'),'click',()=>input.click());
 listen(input,'change',async()=>{
  const file=input.files[0];input.value='';if(!file)return;
  const id=++picVersion,key=imageTab;
  status('Preparando a imagem neste navegador…');
  $('#saveConfig').disabled=true;
  try{
   const src=await webPicture(file);
   if(id===picVersion)setPicture(key,src);
  }catch(err){if(id===picVersion)status(err.name==='Error'?err.message:'Não consegui abrir a imagem. Tente outro arquivo.',true)}
  finally{$('#saveConfig').disabled=false}
 });
 listen($('#defaultPic'),'click',()=>{picVersion++;setPicture(imageTab,'')});
}
/* Painel de ajustes exclusivo da prévia, sem conexão com o painel publicado. */
const panel=$('#editor'),edButton=$('#edit'),edBody=$('.edBody'),edStatus=$('#localStatus');
let tab='perfil',locale='pt',dirty=false,picVersion=0;
const status=(msg,error=false)=>{edStatus.textContent=msg;edStatus.classList.toggle('bad',error)};
const mark=()=>{dirty=true;status('Rascunho com alterações. Clique em Publicar no site para salvá-las.')};
function noteMotion(){
 $('#reduceNote').textContent=reduced.matches?'A redução de movimento está ativa no dispositivo. As animações ficam pausadas.':'O rastro aparece com mouse. Velocidade zero pausa o movimento.';
}
function updateSlider(input){
 if(input.type==='range')$('output',input.parentElement).textContent=input.value+input.dataset.unit;
}
function updateForm(){
 for(const n of $$('[data-key]',panel)){
  const val=config[n.dataset.key];
  if(n.type==='checkbox')n.checked=val;
  else n.value=n.dataset.key==='ig'?'@'+val:val;
  updateSlider(n);
 }
 $('#roster').value=config.clients.join('\n');
 locale=en?'en':'pt';
 for(const n of $$('[data-local]',panel))n.value=config[n.dataset.local][locale];
 $$('[data-locale]').forEach(b=>b.setAttribute('aria-pressed',String(locale===b.dataset.locale)));
 paintCredits();noteMotion();
}
function changeTab(key,scroll=true){
 tab=key;
 $$('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',String(tab===b.dataset.tab)));
 $$('[data-content]').forEach(n=>n.hidden=tab!==n.dataset.content);
 $('#edLocale').hidden=!['perfil','creditos'].includes(key);
 edBody.scrollTop=0;
 if(scroll)goToSection();
}
function goToSection(){
 const dest=tab==='clientes'&&!partners.hidden?partners:tab==='fotos'&&imageTab==='card'?$('.about'):$('.hero');
 if(dest!==$('.hero'))dest.scrollIntoView({block:'center',behavior:canMove()?'smooth':'instant'});
 else window.scrollTo({top:0,behavior:canMove()?'smooth':'instant'});
}
function edit(open){
 if(viewer&&open)exitVisitor();menuOpen(false);panel.hidden=!open;edButton.hidden=open;
 edButton.setAttribute('aria-expanded',String(open));document.documentElement.classList.toggle('editing',open);
 if(open){
  updateForm();changeTab(tab);$('#closeEditor').focus({preventScroll:true});
  if(!dirty)status('Confira o rascunho antes de publicar.');
 }else edButton.focus({preventScroll:true});
 resizeArt();sizeTicker();carouselUpdate();schedule();
}
function stepCredit(i,delta){
 const j=i+delta;
 if(j<0||j>=config.credits.length)return;
 [config.credits[i],config.credits[j]]=[config.credits[j],config.credits[i]];
 mark();renderIntro();paintCredits();focusCredit(j);
}
function focusCredit(i){
 const element=$$('.creditEdit')[i];
 if(element)$('select',element).focus({preventScroll:true});
 if(element)edBody.scrollTo({top:element.offsetTop-edBody.offsetTop-8,behavior:canMove()?'smooth':'instant'});
}
function option(value,label){
 const el=document.createElement('option');el.value=String(value);el.textContent=label;return el;
}
function paintCredits(){
 const fields=$('#creditFields');fields.replaceChildren();
 config.credits.forEach((c,i)=>{
  const group=document.createElement('fieldset');group.className='creditEdit';
  group.innerHTML='<legend>Crédito '+(i+1)+'</legend><div class="order"><button type="button" class="sq raise" aria-label="Mover para cima" title="Mover para cima">%%raise%%</button><button type="button" class="sq lower" aria-label="Mover para baixo" title="Mover para baixo">%%lower%%</button><button type="button" class="sq delete" aria-label="Remover crédito" title="Remover crédito">%%del%%</button></div>'+
  '<label class="setting">Obra do portfólio<select class="source"></select></label><div class="person"><label class="setting article">Artigo<select></select></label><label class="setting">Personagem<input type="text" class="who" maxlength="70"></label></div>'+
  '<label class="setting">Título exibido<input type="text" class="title" maxlength="100"></label><label class="setting">Link da obra<input class="url" placeholder="https://" type="url" inputmode="url" maxlength="1500"></label>';
  const src=$('.source',group),article=$('.article select',group),role=$('.who',group),title=$('.title',group),url=$('.url',group);
  src.append(option(-1,'Personalizado'));
  catalogue.forEach((item,n)=>src.append(option(n,item[locale])));
  src.value=String(c.source);
  for(const name of ['do','da','de','dos','das',''])article.append(option(name,name||'Sem'));
  article.value=c.article;$('.article',group).hidden=locale==='en';
  role.value=c.who[locale];title.value=c.title[locale];url.value=c.url;
  role.placeholder=/^Voz(es)? adicio/.test(catalogue[c.source]?.who||'')?'Vozes adicionais':'';
  listen(src,'change',()=>{
   const id=Number(src.value);c.source=id;
   if(id>=0){
    const selected=catalogue[id];
    const customRole=/^(Vozes adicionais|Voz adicional)/.test(selected.who);
    c.who={pt:customRole?'':selected.who,en:customRole?'':selected.whoEn};
    c.title={pt:selected.pt,en:selected.en};c.url=selected.url;
    c.article=selected.who==='Stephany'?'da':'do';
    role.value=c.who[locale];title.value=c.title[locale];url.value=c.url;article.value=c.article;
    role.placeholder=customRole?'Vozes adicionais':'';
   }
   mark();renderIntro();
  });
  listen(role,'input',()=>{c.who[locale]=role.value;mark();renderIntro()});
  listen(title,'input',()=>{c.title[locale]=title.value;mark();renderIntro()});
  listen(article,'change',()=>{c.article=article.value;mark();renderIntro()});
  listen(url,'input',()=>{c.url=url.value;mark();renderIntro();if(c.url&&!validUrl(c.url))status('Informe um link válido com https://.',true)});
  $('.raise',group).disabled=!i;$('.lower',group).disabled=i===config.credits.length-1;
  listen($('.raise',group),'click',()=>stepCredit(i,-1));listen($('.lower',group),'click',()=>stepCredit(i,1));
  listen($('.delete',group),'click',()=>{config.credits.splice(i,1);mark();renderIntro();paintCredits()});
  fields.append(group);
 });
 $('#addCredit').disabled=config.credits.length>=12;
}
function loadProfile(next){
 picVersion++;config=dup(next);updateForm();applyAll();
}
function bindEditor(){
 bindPhotos();listen(edButton,'click',()=>edit(true));listen($('#closeEditor'),'click',()=>edit(false));
 listen(document,'keydown',e=>{
  if($('dialog[open]'))return;
  if(e.altKey&&e.code==='KeyE'){e.preventDefault();edit(panel.hidden)}
  else if(viewer&&e.key==='Escape')exitVisitor();
  else if(!panel.hidden&&e.key==='Escape')edit(false);
 });
 $$('[data-tab]').forEach(b=>listen(b,'click',()=>changeTab(b.dataset.tab)));
 $$('[data-locale]').forEach(b=>listen(b,'click',()=>{language(b.dataset.locale);updateForm()}));
 $$('[data-lang]').forEach(b=>listen(b,'click',()=>{if(!panel.hidden)updateForm()}));
 for(const n of $$('[data-local]',panel))listen(n,'input',()=>{config[n.dataset.local][locale]=n.value;mark();renderProfile()});
 for(const n of $$('[data-key]',panel)){
  const k=n.dataset.key;
  listen(n,'input',()=>{
   let val=n.type==='checkbox'?n.checked:n.type==='range'?Number(n.value):n.value;
   config[k]=k==='ig'?trimIG(val):val;
   updateSlider(n);mark();
   if(k==='rate')sizeTicker();
   else if(['name','ig','layout','shape','size','zoom','x','y','edge','cardX','cardY','cardZoom'].includes(k)){renderProfile();if(['shape','layout','edge','size'].includes(k))resizeArt()}
   else applyStyles();
  });
 }
 listen($('#addCredit'),'click',()=>{
  if(config.credits.length>=12)return;
  config.credits.push({who:{pt:'',en:''},title:{pt:'',en:''},article:'do',url:'',source:-1});
  mark();paintCredits();focusCredit(config.credits.length-1);
 });
 listen($('#roster'),'input',e=>{config.clients=e.target.value.split(/\r?\n/).map(s=>text(s,100)).filter(Boolean).slice(0,120);mark();renderClients()});
 listen($('#seeClients'),'click',()=>{if(partners.hidden){status('Inclua pelo menos um cliente para mostrar a faixa.',true);return}edit(false);goToSection()});
 listen($('#saveConfig'),'click',async()=>{
  const save=$('#saveConfig');
  let next;
  try{next=normalize(config)}catch(err){status(err.message,true);return}
  if(!state.version){status('Não foi possível ler a versão atual. Recarregue a página.',true);return}
  save.disabled=true;edBody.inert=true;$('.tabs').inert=true;$('.edLinks').inert=true;$('#undoConfig').disabled=true;
  status('Publicando…');
  try{
   const body=new FormData();
   for(const k of ['photo','card'])if(next[k].startsWith('data:')){
    const img=await (await fetch(next[k])).blob();
    body.set(k,img,k);next[k]='';
   }
   body.set('profile',JSON.stringify(next));body.set('version',state.version);
   const res=await fetch('/admin/visual',{method:'POST',headers:{'X-Portfolio-Action':'publish'},body,credentials:'same-origin',redirect:'error'});
   const response=await res.json();
   if(!res.ok){status(response.error||'Não foi possível publicar. Tente novamente.',true);return}
   saved=response.profile;state.version=response.version;dirty=false;loadProfile(saved);edit(false);
   announce('Alterações publicadas no site.','Changes published.');
  }catch{status('Confira sua conexão e seu login. O rascunho permanece aberto.',true)}
  finally{save.disabled=false;edBody.inert=false;$('.tabs').inert=false;$('.edLinks').inert=false;$('#undoConfig').disabled=false}
 });
 listen(window,'beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}});

 listen($('#undoConfig'),'click',()=>{dirty=false;loadProfile(saved);edit(false)});
 listen($('#resetProfile'),'click',()=>{loadProfile(defaults);mark();status('Padrões restaurados. Publique para manter ou cancele para desfazer.')});
 listen($('#downloadProfile'),'click',()=>{
  try{
   const out=normalize(config);
   const blob=new Blob([JSON.stringify(out,null,2)],{type:'application/json'});
   const link=document.createElement('a');link.download='portfolio-kaiki-config.json';link.href=URL.createObjectURL(blob);link.click();setTimeout(()=>URL.revokeObjectURL(link.href),15000);
   status('Ajustes exportados com as imagens que você escolheu.');
  }catch(err){status(err.message,true)}
 });
 listen($('#importProfile'),'click',()=>$('#configFile').click());
 listen($('#configFile'),'change',async e=>{
  const file=e.target.files[0];e.target.value='';if(!file)return;
  try{
   if(file.size>7600000)throw Error('size');
   const next=normalize(JSON.parse(await file.text()));
   loadProfile(next);mark();status('Ajustes importados. Confira antes de publicar.');
  }catch{status('Escolha um JSON de ajustes exportado por esta prévia.',true)}
 });
}
bindEditor();edit(true);`;
