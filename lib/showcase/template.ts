export const shell = String.raw`<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#0d0911">
@@meta@@
<meta name="description" content="@@name@@. Dublagem brasileira para animações, animes e games. Ouça as amostras de voz e conheça meus trabalhos.">
<title>@@name@@ — Dublador</title>
<link rel="icon" type="image/png" href="/showcase/mic.png">
<link rel="preload" as="font" type="font/woff2" href="/showcase/sora.woff2" crossorigin>
<link href="/showcase/site.css?v=3.1" rel="stylesheet">
@@css@@
</head>
<body><canvas id="light" aria-hidden="true"></canvas><canvas id="tail" aria-hidden="true"></canvas><div id="publicSite">
<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="display:block;position:absolute;width:0;height:0"><symbol id="i-up" viewBox="0 0 24 24"><path d="M7 7h10v10"></path><path d="M7 17 17 7"></path></symbol><symbol id="i-back" viewBox="0 0 24 24"><path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path></symbol><symbol id="i-next" viewBox="0 0 24 24"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></symbol><symbol id="i-top" viewBox="0 0 24 24"><path d="m5 12 7-7 7 7"></path><path d="M12 19V5"></path></symbol><symbol id="i-down" viewBox="0 0 24 24"><path d="M12 5v14"></path><path d="m19 12-7 7-7-7"></path></symbol><symbol id="i-play" viewBox="0 0 24 24"><polygon points="6 3 20 12 6 21 6 3"></polygon></symbol><symbol id="i-pause" viewBox="0 0 24 24"><rect x="14" y="4" width="4" height="16" rx="1"></rect><rect x="6" y="4" width="4" height="16" rx="1"></rect></symbol><symbol id="i-close" viewBox="0 0 24 24"><path d="M18 6 6 18"></path><path d="m6 6 12 12"></path></symbol><symbol id="i-hamb" viewBox="0 0 24 24"><line x1="4" x2="20" y1="12" y2="12"></line><line x1="4" x2="20" y1="6" y2="6"></line><line x1="4" x2="20" y1="18" y2="18"></line></symbol><symbol id="i-more" viewBox="0 0 24 24"><path d="M5 12h14"></path><path d="M12 5v14"></path></symbol><symbol id="i-ig" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></symbol><symbol id="i-yt" viewBox="0 0 24 24"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"></path><path d="m10 15 5-3-5-3z"></path></symbol><symbol id="i-copy" viewBox="0 0 24 24"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></symbol><symbol id="i-film" viewBox="0 0 24 24"><path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z"></path><path d="m6.2 5.3 3.1 3.9"></path><path d="m12.4 3.4 3.1 4"></path><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"></path></symbol><symbol id="i-game" viewBox="0 0 24 24"><line x1="6" x2="10" y1="11" y2="11"></line><line x1="8" x2="8" y1="9" y2="13"></line><line x1="15" x2="15.01" y1="12" y2="12"></line><line x1="18" x2="18.01" y1="10" y2="10"></line><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"></path></symbol><symbol id="i-mix" viewBox="0 0 24 24"><line x1="21" x2="14" y1="4" y2="4"></line><line x1="10" x2="3" y1="4" y2="4"></line><line x1="21" x2="12" y1="12" y2="12"></line><line x1="8" x2="3" y1="12" y2="12"></line><line x1="21" x2="16" y1="20" y2="20"></line><line x1="12" x2="3" y1="20" y2="20"></line><line x1="14" x2="14" y1="2" y2="6"></line><line x1="8" x2="8" y1="10" y2="14"></line><line x1="16" x2="16" y1="18" y2="22"></line></symbol><symbol id="i-grid" viewBox="0 0 24 24"><rect width="7" height="7" x="3" y="3" rx="1"></rect><rect width="7" height="7" x="14" y="3" rx="1"></rect><rect width="7" height="7" x="14" y="14" rx="1"></rect><rect width="7" height="7" x="3" y="14" rx="1"></rect></symbol><symbol id="i-mail" viewBox="0 0 24 24"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></symbol><symbol id="i-mic" viewBox="0 0 24 24"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"></path><path d="M19 10v2a7 7 0 0 1-14 0v-2"></path><line x1="12" x2="12" y1="19" y2="22"></line></symbol><symbol id="i-audio" viewBox="0 0 24 24"><path d="M2 10v3"></path><path d="M6 6v11"></path><path d="M10 3v18"></path><path d="M14 8v7"></path><path d="M18 5v13"></path><path d="M22 10v3"></path></symbol><symbol id="i-room" viewBox="0 0 24 24"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></symbol><symbol id="i-edit" viewBox="0 0 24 24"><path d="M20 7h-9"></path><path d="M14 17H5"></path><circle cx="17" cy="17" r="3"></circle><circle cx="7" cy="7" r="3"></circle></symbol><symbol id="i-save" viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"></path></symbol><symbol id="i-upload" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" x2="12" y1="3" y2="15"></line></symbol><symbol id="i-undo" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path></symbol><symbol id="i-del" viewBox="0 0 24 24"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path><line x1="10" x2="10" y1="11" y2="17"></line><line x1="14" x2="14" y1="11" y2="17"></line></symbol><symbol id="i-export" viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" x2="12" y1="15" y2="3"></line></symbol><symbol id="i-profile" viewBox="0 0 24 24"><circle cx="12" cy="8" r="5"></circle><path d="M20 21a8 8 0 0 0-16 0"></path></symbol><symbol id="i-tune" viewBox="0 0 24 24"><line x1="21" x2="14" y1="4" y2="4"></line><line x1="10" x2="3" y1="4" y2="4"></line><line x1="21" x2="12" y1="12" y2="12"></line><line x1="8" x2="3" y1="12" y2="12"></line><line x1="21" x2="16" y1="20" y2="20"></line><line x1="12" x2="3" y1="20" y2="20"></line><line x1="14" x2="14" y1="2" y2="6"></line><line x1="8" x2="8" y1="10" y2="14"></line><line x1="16" x2="16" y1="18" y2="22"></line></symbol><symbol id="i-credits" viewBox="0 0 24 24"><rect width="18" height="14" x="3" y="5" rx="2" ry="2"></rect><path d="M7 15h4M15 15h2M7 11h2M13 11h4"></path></symbol><symbol id="i-people" viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></symbol><symbol id="i-raise" viewBox="0 0 24 24"><path d="m18 15-6-6-6 6"></path></symbol><symbol id="i-lower" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"></path></symbol><symbol id="i-file" viewBox="0 0 24 24"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path><path d="M14 2v4a2 2 0 0 0 2 2h4"></path><path d="M12 18v-6"></path><path d="m9 15 3 3 3-3"></path></symbol><symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></symbol><symbol id="i-eye" viewBox="0 0 24 24"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path><circle cx="12" cy="12" r="3"></circle></symbol></svg>
<a class="skip" href="#portfolio"><span class="" data-en="Skip to portfolio">Ir ao portfólio</span></a>
<header id="bar">
 <div class="wrap barInner">
  <a class="logo" href="#top" aria-label="@@name@@"><img alt="" width="195" height="220" src="/showcase/mic.png"></a>
  <nav id="menu" aria-label="Principal" data-label="Main"><a href="#top" aria-current="location"><span class="" data-en="Home">Início</span></a><a href="#portfolio" ><span class="" data-en="Portfolio">Portfólio</span></a><a href="#vozes" ><span class="" data-en="Voices">Vozes</span></a><a href="#servicos" ><span class="" data-en="Services">Serviços</span></a><a href="#estudio" ><span class="" data-en="Studio">Estúdio</span></a></nav>
  <div class="utility">
   <div class="languages" role="group" aria-label="Idioma" data-label="Language"><button data-lang="pt" aria-pressed="true" aria-label="Português">PT</button><span aria-hidden="true">/</span><button data-lang="en" aria-pressed="false" aria-label="English">EN</button></div>
   <button class="talk white" data-contact><span class="" data-en="Contact">Contato</span> <svg aria-hidden="true" class="ico i-up" viewBox="0 0 24 24"><use href="#i-up"/></svg></button>
   <button id="hamburger" aria-label="Menu" aria-expanded="false" aria-controls="menu"><svg aria-hidden="true" class="ico i-hamb" viewBox="0 0 24 24"><use href="#i-hamb"/></svg><svg aria-hidden="true" class="ico i-close" viewBox="0 0 24 24"><use href="#i-close"/></svg></button>
  </div>
 </div>
</header>
<main>
<section id="top" class="hero" data-shape="@@shape@@" data-layout="@@layout@@" data-edge="@@edge@@" aria-label="Apresentação" data-label="Introduction">
<div class="wrap heroInner">
  <div class="stage">
   <canvas id="silk" aria-hidden="true"></canvas>
   <div class="portrait">
    <canvas id="halo" aria-hidden="true"></canvas>
    <div class="crop"><img width="960" height="960" id="portraitImage" src="@@avatar@@" alt="Avatar de @@name@@" fetchpriority="high"></div>
   </div>
  </div>
  <div class="intro">
   <h1 data-name>@@name@@</h1>
   <p class="job">@@job@@</p>
   <p class="bio">@@intro@@</p>
   @@demo@@
  </div>
 </div>
</section>
<section id="portfolio" class="wrap work">
 <div class="row">
  <h2><span class="" data-en="Portfolio">Portfólio</span></h2>
  <div class="tools">
   <button id="all" aria-expanded="false" aria-controls="gallery"><svg aria-hidden="true" class="ico i-grid" viewBox="0 0 24 24"><use href="#i-grid"/></svg><span><span class="" data-en="View all">Ver todos</span> <span class="num">(@@count@@)</span></span></button>
   <div class="arrows"><button class="round" id="previous" aria-label="Trabalhos anteriores" data-label="Previous projects"><svg aria-hidden="true" class="ico i-back" viewBox="0 0 24 24"><use href="#i-back"/></svg></button><button class="round" id="next" aria-label="Próximos trabalhos" data-label="Next projects"><svg aria-hidden="true" class="ico i-next" viewBox="0 0 24 24"><use href="#i-next"/></svg></button></div>
  </div>
 </div>
 <div class="filters" hidden role="group" aria-label="Categoria" data-label="Category">
  <button aria-pressed="true" data-filter="all"><span class="" data-en="All">Todos</span></button>
  <button aria-pressed="false" data-filter="animation"><span class="" data-en="Animation">Animação</span></button>
  <button aria-pressed="false" data-filter="ad"><span class="" data-en="Commercial">Comercial</span></button>
 </div>
 <div id="gallery">@@projects@@</div>
 <div class="progress" aria-hidden="true"><span></span></div>
</section>
<div class="wrap stats">@@stats@@</div>
<section id="vozes" class="voices">
 <div class="wrap split">
  <div class="about">
   <h2><span class="" data-en="My voices">Minhas vozes</span></h2>
<div class="memory">
    <figure class="instant">
     <a class="account" data-ig href="https://www.instagram.com/@@ig@@/" target="_blank" rel="noopener noreferrer">
      <div class="print"><img id="cardPic" src="@@photo@@" alt="@@name@@" width="256" height="342" loading="lazy"></div>
      <span>&#64;@@ig@@</span>
     </a>
    </figure>
    <svg class="doodle" viewBox="0 0 128 84" aria-hidden="true"><path d="M121 10c-3 48-80 48-62 10 15-31 49 44-45 47m15-19L10 67l27 10" fill="none" stroke="currentColor" stroke-width="3.7" stroke-linecap="round" stroke-linejoin="round"/></svg>
   </div>
  </div>
  <div class="voiceList">@@voices@@</div>
 </div>
</section>
<section class="partners" aria-label="Clientes" data-label="Clients">
 <p><span class="" data-en="Clients and collaborators">Quem já trabalhou comigo</span></p>
 <div class="stream"><div class="ticker"><div id="clientNames">@@brands@@</div></div></div>
</section>
<section id="servicos" class="wrap split services">
 <h2><span class="" data-en="Services">Serviços</span></h2>
 <div class="serviceList"><details open><summary><svg aria-hidden="true" class="ico i-film" viewBox="0 0 24 24"><use href="#i-film"/></svg><span class="" data-en="Animation dubbing">Dublagem de animação</span><svg aria-hidden="true" class="ico i-more" viewBox="0 0 24 24"><use href="#i-more"/></svg></summary><p><span class="" data-en="For anime and independent animation, I match each line to the character’s mouth movements, pauses and intentions.">Em animes e animações independentes, ajusto a fala à boca, às pausas e à intenção do personagem.</span></p></details><details ><summary><svg aria-hidden="true" class="ico i-game" viewBox="0 0 24 24"><use href="#i-game"/></svg><span class="" data-en="Video game voices">Vozes para games</span><svg aria-hidden="true" class="ico i-more" viewBox="0 0 24 24"><use href="#i-more"/></svg></summary><p><span class="" data-en="I record dialogue, reactions and efforts for leads, villains and NPCs, keeping each voice consistent across scenes.">Gravo diálogos, reações e esforços para protagonistas, vilões e NPCs. Mantenho a voz de cada personagem consistente entre cenas.</span></p></details><details ><summary><svg aria-hidden="true" class="ico i-mix" viewBox="0 0 24 24"><use href="#i-mix"/></svg><span class="" data-en="Editing and mixing">Edição e mixagem</span><svg aria-hidden="true" class="ico i-more" viewBox="0 0 24 24"><use href="#i-more"/></svg></summary><p><span class="" data-en="I clean up recordings, shape vocal dynamics and prepare files for mixing or final delivery.">Limpo a gravação, ajusto a dinâmica da voz e preparo os arquivos para a mixagem ou a entrega final.</span></p></details></div>
</section>
<section id="estudio" class="studio">
 <div class="wrap split">
  <div class="studioCopy">
   <h2><span class="" data-en="My studio">Meu estúdio</span></h2>
   <p><span class="" data-en="I record in Londrina, Brazil. I also edit and mix the voices you’ve been listening to here.">Gravo em Londrina, no Paraná. Aqui eu também edito e mixo as vozes que você ouviu.</span></p>
  </div>
  <dl class="hardware">
   <div><dt><svg aria-hidden="true" class="ico i-mic" viewBox="0 0 24 24"><use href="#i-mic"/></svg> <span class="" data-en="Microphone">Microfone</span></dt><dd>RØDE NT1 5th Gen</dd></div>
   <div><dt><svg aria-hidden="true" class="ico i-audio" viewBox="0 0 24 24"><use href="#i-audio"/></svg> <span class="" data-en="Editing and mixing">Edição e mixagem</span></dt><dd>REAPER</dd></div>
   <div><dt><svg aria-hidden="true" class="ico i-room" viewBox="0 0 24 24"><use href="#i-room"/></svg> <span class="" data-en="Recording booth">Cabine</span></dt><dd><span class="" data-en="Acoustic treatment">Tratamento acústico</span></dd></div>
  </dl>
 </div>
</section>
<section id="contato" class="contact">
 <div class="wrap">
  <h2>@@headline@@</h2>
  <div class="contactBtns"><button class="talk white" data-contact><span class="" data-en="Get in touch">Falar comigo</span> <svg aria-hidden="true" class="ico i-up" viewBox="0 0 24 24"><use href="#i-up"/></svg></button><div class="email"><a href="mailto:@@email@@">@@email@@</a><button class="copy" aria-label="Copiar e-mail" data-label="Copy email"><svg aria-hidden="true" class="ico i-copy" viewBox="0 0 24 24"><use href="#i-copy"/></svg></button></div></div>
 </div>
</section>
</main>
<footer class="wrap">
 <a class="logo" href="#top" aria-label="@@name@@"><img alt="" width="195" height="220" src="/showcase/mic.png"></a>
 <span>© 2026 <span data-name>@@name@@</span></span>
 <a class="phone" href="tel:@@tel@@">@@phone@@</a>
 <div class="social">
  <a data-ig href="https://www.instagram.com/@@ig@@/" rel="noopener noreferrer" target="_blank" aria-label="Instagram"><svg aria-hidden="true" class="ico i-ig" viewBox="0 0 24 24"><use href="#i-ig"/></svg></a>
  <a href="@@youtube@@" rel="noopener noreferrer" target="_blank" aria-label="YouTube"><svg aria-hidden="true" class="ico i-yt" viewBox="0 0 24 24"><use href="#i-yt"/></svg></a>
  <a class="round" href="#top" aria-label="Voltar ao topo" data-label="Back to top"><svg aria-hidden="true" class="ico i-top" viewBox="0 0 24 24"><use href="#i-top"/></svg></a>
 </div>
</footer></div>
<aside class="mini" hidden aria-label="Reprodutor de voz" data-label="Voice player"><button id="playMini" class="toggle" aria-label="Reproduzir ou pausar" data-label="Play or pause"><svg aria-hidden="true" class="ico i-play" viewBox="0 0 24 24"><use href="#i-play"/></svg><svg aria-hidden="true" class="ico i-pause" viewBox="0 0 24 24"><use href="#i-pause"/></svg></button><div><strong></strong><input type="range" min="0" step="0.1" aria-label="Posição do áudio" data-label="Seek"></div><time></time><button id="stopMini" aria-label="Fechar reprodutor" data-label="Close player"><svg aria-hidden="true" class="ico i-close" viewBox="0 0 24 24"><use href="#i-close"/></svg></button></aside>
<dialog id="info" aria-labelledby="credit-name"><button class="round close" aria-label="Fechar" data-label="Close"><svg aria-hidden="true" class="ico i-close" viewBox="0 0 24 24"><use href="#i-close"/></svg></button><img alt=""><h3 id="credit-name"></h3><p></p></dialog>
<dialog id="contactForm" aria-labelledby="contactTitle">
 <button class="round close" aria-label="Fechar" data-label="Close"><svg aria-hidden="true" class="ico i-close" viewBox="0 0 24 24"><use href="#i-close"/></svg></button>
 <h3 id="contactTitle"><span class="" data-en="Let’s talk">Vamos conversar?</span></h3>
 <form>
  <label><span class="" data-en="Your name">Seu nome</span><input name="person" autocomplete="name" required maxlength="100"></label>
  <label><span class="" data-en="Your email">Seu e-mail</span><input name="email" type="email" autocomplete="email" required maxlength="190"></label>
  <label><span class="" data-en="Subject">Assunto</span><input name="subject" required maxlength="120"></label>
  <label><span class="" data-en="Your project">Sobre o projeto</span><textarea name="message" rows="4" required maxlength="1500" placeholder="Qual é o personagem, o tamanho do roteiro e o prazo?"></textarea></label>
  <p>@@note@@</p>
  <button class="talk white" type="submit"><span class="" data-en="Send message">Enviar mensagem</span> <svg aria-hidden="true" class="ico i-up" viewBox="0 0 24 24"><use href="#i-up"/></svg></button>
 </form>
 <div class="email"><a href="mailto:@@email@@">@@email@@</a><button class="copy" aria-label="Copiar e-mail" data-label="Copy email"><svg aria-hidden="true" class="ico i-copy" viewBox="0 0 24 24"><use href="#i-copy"/></svg></button></div>
 <small role="status"></small>
</dialog>
<div id="status" role="status"></div>`;
export const panel = String.raw`<button id="edit" title="Editar site (Alt + E)" aria-label="Editar site" data-label="Edit preview" aria-controls="editor" aria-expanded="false"><svg aria-hidden="true" class="ico i-edit" viewBox="0 0 24 24"><use href="#i-edit"/></svg> <span class="" data-en="Edit preview">Editar site</span></button>
<aside id="editor" aria-label="Editor do portfólio" lang="pt" hidden>
 <div class="edHead"><div><a href="/admin"><small>← Voltar ao painel</small></a><h3>Editar site</h3></div><button id="visit" class="sq" title="Ver como visitante" aria-label="Ver como visitante"><svg aria-hidden="true" class="ico i-eye" viewBox="0 0 24 24"><use href="#i-eye"/></svg></button><button class="sq" id="closeEditor" aria-label="Fechar editor" title="Ver página inteira"><svg aria-hidden="true" class="ico i-close" viewBox="0 0 24 24"><use href="#i-close"/></svg></button></div>
 <div class="tabs" role="group" aria-label="Seções do editor">
  <button data-tab="perfil" aria-pressed="true">Perfil</button>
  <button data-tab="fotos" aria-pressed="false">Fotos</button>
  <button data-tab="creditos" aria-pressed="false">Créditos</button>
  <button data-tab="efeitos" aria-pressed="false">Efeitos</button>
  <button data-tab="clientes" aria-pressed="false">Clientes</button>
 </div>
 <div class="edBody">
  <div id="edLocale"><span>Editar idioma</span><div><button data-locale="pt" aria-pressed="true">PT</button><button data-locale="en" aria-pressed="false">EN</button></div></div>
  <section data-content="perfil">
   <button id="jumpPhotos" class="outlined wide"><svg aria-hidden="true" class="ico i-profile" viewBox="0 0 24 24"><use href="#i-profile"/></svg> Editar avatar e Polaroid</button>
   <label class="setting">Nome<input type="text" data-key="name" maxlength="54"></label>
   <label class="setting">Atuação<input data-local="job" type="text" maxlength="90"></label>
   <label class="setting">Instagram<input data-key="ig" type="text" maxlength="31" spellcheck="false" placeholder="@souokaiki"></label>
   <label class="setting">Disposição<select data-key="layout"><option value="center">Centralizada</option><option value="side">Lado a lado</option></select></label>
<p class="help">Para conferir a página sem o editor, use o botão de olho no topo deste painel.</p>
  </section>
  <section data-content="fotos" hidden>
   <div class="picTabs">
    <button id="chooseAvatar" data-pic="photo" aria-pressed="true"><span class="thumbCrop"><img alt="" id="thumb"></span>Avatar</button>
    <button id="chooseCard" data-pic="card" aria-pressed="false"><span class="thumbCrop isCard"><img alt="" id="thumbCard"></span>Polaroid</button>
   </div>
   <input hidden id="picFile" type="file" accept="image/png,image/jpeg,image/webp,image/avif">
   <button id="choosePic" class="outlined wide"><svg aria-hidden="true" class="ico i-upload" viewBox="0 0 24 24"><use href="#i-upload"/></svg> <span>Trocar avatar</span></button>
   <button class="textBtn" id="defaultPic">Restaurar desenho da coroa</button>
   <div id="cardTools" hidden>
    <label class="slide">Zoom <output></output><input type="range" data-key="cardZoom" min="100" max="200" data-unit="%"></label>
    <label class="slide">Enquadramento vertical <output></output><input type="range" data-key="cardY" min="0" max="100" data-unit="%"></label>
    <label class="slide">Enquadramento horizontal <output></output><input type="range" data-key="cardX" min="0" max="100" data-unit="%"></label>
    <p class="help">A legenda acompanha o Instagram definido em Perfil. Alterar esta foto mantém o avatar da abertura.</p>
   </div>
   <div id="avatarTools">
   <label class="setting">Formato do avatar<select data-key="shape"><option value="circle">Circular</option><option value="square">Quadrado</option><option value="portrait">Retrato</option><option value="none">Ocultar foto</option></select></label>
   <div id="photoTools">
    <label class="setting">Moldura<select data-key="edge"><option value="meter">Espectro de voz</option><option value="rim">Aro duplo</option><option value="bare">Sem borda</option></select></label>
    <label class="slide">Tamanho do avatar <output></output><input type="range" data-key="size" min="72" max="135" data-unit="%"></label>
    <label class="slide">Zoom <output></output><input type="range" data-key="zoom" min="100" max="200" data-unit="%"></label>
    <label class="slide">Enquadramento vertical <output></output><input type="range" data-key="y" min="0" max="100" data-unit="%"></label>
    <label class="slide">Enquadramento horizontal <output></output><input type="range" data-key="x" min="0" max="100" data-unit="%"></label>
   </div></div>
  </section>
  <section data-content="creditos" hidden>
   <label class="setting">Início da apresentação<input type="text" data-local="lead" maxlength="200"></label>
   <p class="example" id="liveText"></p>
   <div id="creditFields"></div>
   <button class="outlined wide" id="addCredit"><svg aria-hidden="true" class="ico i-more" viewBox="0 0 24 24"><use href="#i-more"/></svg> Adicionar crédito</button>
   <p class="help">Selecione uma obra do portfólio ou preencha os campos. Os nomes mudam por idioma. O link e a ordem valem para os dois.</p>
  </section>
  <section data-content="efeitos" hidden>
   <h4>Paleta</h4>
   <div class="colorRow"><label><input type="color" data-key="a"><span>Cor inicial</span></label><label><input type="color" data-key="b"><span>Cor final</span></label></div>
   <label class="check">Degradê nos textos<input type="checkbox" data-key="gradient"></label>
   <label class="check">Fundo animado<input type="checkbox" data-key="aurora"></label>
   <label class="check">Ondas atrás da foto<input type="checkbox" data-key="waves"></label>
   <label class="check">Reação ao áudio<input type="checkbox" data-key="react"></label>
   <label class="check">Rastro do mouse<input type="checkbox" data-key="trail"></label>
   <label class="slide">Intensidade do fundo<output></output><input type="range" data-key="light" min="0" max="100" data-unit="%"></label>
   <label class="slide">Altura das ondas<output></output><input type="range" data-key="height" min="15" max="140" data-unit="%"></label>
   <label class="slide">Velocidade dos efeitos<output></output><input type="range" data-key="speed" min="0" max="180" data-unit="%"></label>
   <p class="help" id="reduceNote"></p>
  </section>
  <section data-content="clientes" hidden>
   <label class="setting">Nomes dos clientes<textarea rows="12" maxlength="1800" id="roster" spellcheck="false"></textarea></label>
   <p class="help">Um nome por linha. Alterações posteriores em Clientes no painel substituem esta lista.</p>
   <label class="slide">Velocidade da faixa<output></output><input type="range" data-key="rate" min="0" max="120" data-unit=" px/s"></label>
   <button class="outlined wide" id="seeClients"><svg aria-hidden="true" class="ico i-eye" viewBox="0 0 24 24"><use href="#i-eye"/></svg> Ver carrossel</button>
  </section>
 </div>
 <div class="edFoot">
  <div id="localStatus" role="status">As alterações ficam no rascunho até você publicar.</div>
  <div class="edActions"><button class="outlined" id="undoConfig" title="Desfazer alterações não salvas">Cancelar</button><button id="saveConfig"><svg aria-hidden="true" class="ico i-save" viewBox="0 0 24 24"><use href="#i-save"/></svg> Publicar no site</button></div>
  <div class="edLinks"><button id="downloadProfile"><svg aria-hidden="true" class="ico i-export" viewBox="0 0 24 24"><use href="#i-export"/></svg> Exportar</button><button id="importProfile"><svg aria-hidden="true" class="ico i-upload" viewBox="0 0 24 24"><use href="#i-upload"/></svg> Importar</button><button id="resetProfile"><svg aria-hidden="true" class="ico i-undo" viewBox="0 0 24 24"><use href="#i-undo"/></svg> Restaurar</button></div>
  <input id="configFile" type="file" accept="application/json,.json" hidden>
 </div>
</aside>`;
export const panelCSS = String.raw`/* Controles exclusivos do arquivo de prévia. */
:root{--ed:392px}
#edit{position:fixed;z-index:55;bottom:17px;left:18px;min-height:41px;gap:8px;color:#f4eafa;background:#17121bea;backdrop-filter:blur(15px);border:1px solid #fff3;border-radius:22px;font-size:13px;font-weight:700;padding:0 16px;box-shadow:0 10px 24px #0003}
#edit:hover{border-color:var(--soft)}
#edit .ico{width:17px;height:17px}
#editor{display:grid;grid-template-rows:auto auto minmax(0,1fr) auto;position:fixed;top:0;bottom:0;right:0;width:var(--ed);z-index:63;background:#15121c;color:#faf9fc;border-left:1px solid #fff2;box-shadow:-12px 0 60px #06000d4d;font:600 14px/1.5 var(--body);animation:slideIn .24s ease-out;max-height:100dvh}
@keyframes slideIn{from{opacity:0;transform:translateX(9px)}}
#editor .ico{width:17px;height:17px}
.edHead,.tabs,.edActions,.edLinks,#edLocale,#edLocale>div,.check,.colorRow,.photoBox,.order,.person{display:flex;align-items:center}
.edHead{padding:21px 22px 14px;justify-content:space-between}
.edHead small{font:600 11px var(--font);color:#ffa0c2;letter-spacing:.12em;text-transform:uppercase}
.edHead h3{font:600 25px var(--font);letter-spacing:-.055em;margin-top:3px;padding:0}
.sq{width:34px;height:34px;border-radius:50%;color:#e2d8eb}
#closeEditor{border:1px solid #ffffff35}
#closeEditor .ico{width:21px;height:21px}
.sq:hover,.edLinks button:hover,.edBody .outlined:hover,#undoConfig:hover,#edLocale button:hover{background:#ffffff12}
#editor button:disabled{opacity:.28;cursor:default}
.tabs{padding:0 18px;border-bottom:1px solid var(--line);gap:7px;justify-content:space-between}
.tabs button{font-size:14px;font-weight:700;padding:11px 5px;color:#b5adc4;border-bottom:2px solid transparent}
.tabs button:hover{color:#fff}
.tabs button[aria-pressed=true]{border-color:#fa397a;color:white}
.edBody{overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#5d4d66 transparent;padding:19px 22px 29px}
#edLocale{justify-content:space-between;font-size:13px;margin-bottom:14px;color:#d6cce3}
#edLocale>div{background:#090711;border-radius:9px;padding:3px;border:1px solid var(--line)}
#edLocale button{font:600 12px var(--font);height:29px;min-width:42px;border-radius:6px}
#edLocale [aria-pressed=true]{background:#4d355e;color:white}
.photoBox{gap:23px;margin:16px 0 22px}
#thumb{width:81px;height:81px;object-fit:cover;object-position:var(--fx) var(--fy);border-radius:50%}
.outlined{border-radius:10px;border:1px solid #ffffff3d;padding:9px 14px;font-weight:700;font-size:13px}
.wide{width:100%}
.textBtn{color:#debfeb;font-weight:650;font-size:12px;display:block;padding:6px 0}
.textBtn:hover{text-decoration:underline}
.setting,.slide{display:block;font-size:13px;color:#e2dceb;font-weight:700}
.edBody .setting{margin-bottom:14px}
.edBody input[type=text],.edBody input[type=url],.edBody select,.edBody textarea{display:block;background:#0d0a13;color:#fcf6ff;font:500 14px/1.5 var(--body);padding:10px 11px;width:100%;min-width:0;min-height:42px;border-radius:9px;border:1px solid #ffffff24;margin-top:6px}
#editor textarea{resize:vertical}
#editor :focus-visible{outline:2px solid #ee92cb;outline-offset:1px}
.edBody h4{font:600 18px var(--font);margin:0 0 10px}
.colorRow{gap:10px;margin-bottom:18px}
.colorRow label{display:flex;align-items:center;gap:9px;background:#231e2c;padding:6px 10px;border-radius:10px;flex:1;cursor:pointer}
.edBody input[type=color]{appearance:none;cursor:pointer;border:none;background:transparent;width:35px;height:37px;padding:0}
.edBody input[type=color]::-webkit-color-swatch{border-radius:6px;border:1px solid var(--line)}
.slide{padding-top:13px}
.slide output{float:right;font:500 13px var(--font);color:#e4b1e9}
.slide input{width:100%;display:block;accent-color:#ff427b;margin:8px 0 2px;cursor:pointer;height:20px}
.check{justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--line);font-size:14px;cursor:pointer}
.check input{margin:0;width:36px;height:21px;background:#51475e;border-radius:16px;appearance:none;cursor:pointer}
.check input:checked{background:#ef2b70}
.check input:before{content:"";display:block;border-radius:50%;height:15px;width:15px;background:#fff;margin:3px;transition:transform .18s}.check input:checked:before{transform:translateX(15px)}
.example,.help{font-size:13px;font-weight:500;color:#ccc2d6;line-height:1.5;margin:12px 0;overflow-wrap:anywhere}
.example{border-left:2px solid #ed4980;padding:4px 0 4px 10px;font-size:14px;color:#fff}
.creditEdit{min-width:0;margin:22px 0 18px;padding:15px 13px 1px;border:1px solid #ffffff22;border-radius:13px;position:relative}
.creditEdit legend{color:#f5b5d1;font-weight:700;padding:0 6px;font-size:13px}
.creditEdit .order{position:absolute;top:-21px;right:10px;background:#15121c}
.delete:hover{color:#ff89af}
.person{gap:8px}.person label{min-width:0;flex:1}.person .article{flex:none;width:78px}
#editor .creditEdit .setting{margin-bottom:12px}
.edFoot{padding:12px 20px max(13px,env(safe-area-inset-bottom));border-top:1px solid var(--line);background:#191521}
#localStatus{font-size:12px;color:#c9bfd3;min-height:18px;margin-bottom:10px;line-height:1.4}
#localStatus.bad{color:#ff97b2}
.edActions{gap:10px}
.edActions button{min-height:41px;font-weight:700;font-size:14px}
#saveConfig{background:#fff4f9;color:#170e1a;border-radius:10px;flex:1}
#saveConfig:hover{background:#ffcee2}
.edLinks{justify-content:space-between;margin-top:7px;gap:2px}
.edLinks button{color:#d8cadf;border-radius:6px;font-size:12px;gap:6px;padding:6px 5px}
.edLinks .ico{width:15px;height:15px}
@media(min-width:1300px){
 .editing #publicSite{margin-right:var(--ed)}
 .editing #bar{right:var(--ed)}
 .editing .mini{left:calc((100% - var(--ed))/2)}
 .editing #silk{width:calc(101vw - var(--ed))}
 .editing [data-layout=side] #silk{width:calc(90vw - var(--ed))}
 .editing h1{font-size:clamp(62px,6.7vw,110px)}
 .editing [data-layout=side] h1{font-size:clamp(66px,5.9vw,110px)}
 .editing .hero{--diam:calc(clamp(160px,min(22svh,15vw),235px) * var(--photo-scale))}
 .editing nav{gap:1.25vw;font-size:14px}
 .editing .utility{gap:12px}
 .editing .job{font-size:13px}
 .editing .clip{gap:12px}
}
@media(max-width:1299px) and (min-width:941px){
 .editing #publicSite{margin-right:360px}
 .editing #bar{right:360px}
 .editing #silk{width:calc(101vw - 360px)}
 .editing #editor{width:360px}
 .editing nav{display:none}
 .editing .barInner{display:flex;justify-content:space-between}
 .editing .heroInner{display:flex}
 .editing .hero .intro{text-align:center;align-items:center}
 .editing .hero .bio{margin-inline:auto;text-wrap:balance}
 .editing .hero h1{max-width:100%;font-size:5.9vw;margin:18px 0 0}
 .editing .hero .stage{--diam:calc(162px * var(--photo-scale))}
 .editing .hero #silk{mask-image:none}
 .editing .split{grid-template-columns:100%;gap:28px}
 .editing #voiceMap{display:none}
 .editing #gallery{--per:3}
 .editing .contactBtns{flex-direction:column}
 .editing .mini{left:calc(50% - 180px)}
}
@media(max-width:940px){
 #editor{width:min(100%,420px)}
 #editor input[type=text],#editor input[type=url],#editor select,#editor textarea{font-size:16px}
 #edit{left:12px;bottom:12px}
 .mini:not([hidden]) ~ #edit{bottom:99px}
}
@media(max-width:540px){
 #editor{max-height:78dvh;top:auto;width:100%;border-top:1px solid var(--line);border-radius:22px 22px 0 0}
 .edHead{padding:12px 18px 6px}.edHead h3{font-size:20px}.edHead small{display:none}
 .edBody{padding:13px 17px 25px}.tabs{padding:0 14px}.tabs button{font-size:13px;padding:9px 2px}
 .edFoot{padding:10px 14px max(8px,env(safe-area-inset-bottom))}
 #edit{width:42px;padding:0}#edit span{display:none}
}
@media(min-width:961px) and (max-width:1299px){
 .editing [data-layout=side] .heroInner{display:grid;grid-template-columns:59% 41%}
 .editing [data-layout=side] .intro{text-align:left;align-items:start}
 .editing [data-layout=side] h1{font-size:clamp(46px,5vw,65px);line-height:1.03}
 .editing [data-layout=side] .job{font-size:11px;letter-spacing:.11em}
 .editing [data-layout=side] .bio{font-size:16px;max-width:100%;margin-left:0;text-wrap:pretty}
 .editing [data-layout=side] .reel{width:100%;column-gap:12px}
 .editing [data-layout=side] .trackTitle{font-size:14px}
 .editing [data-layout=side] .time{font-size:11px}
 .editing [data-layout=side] .toggle{height:50px}
 .editing [data-layout=side] #silk{mask-image:linear-gradient(90deg,transparent 11%,black 38%)}
}
@supports not (color:color-mix(in srgb,white,black)){
 :root{--soft:#ff78ad;--lilac:#be92ff}
 .hasGradient h1{background-image:linear-gradient(110deg,white,#ffbfdd,white,#dbc9ff,white)}
}
.cssLight #publicSite:before{animation:fallbackLight var(--period) ease-in-out infinite alternate;background-size:170% 155%}
@keyframes fallbackLight{from{background-position:0% 40%}to{background-position:90% 72%}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;scroll-behavior:auto!important;transition:none!important}}

#visit{margin-left:auto;margin-right:10px}
#visit .ico{width:20px;height:20px}
#jumpPhotos{margin:0 0 17px}
#editor .tabs{gap:4px;padding-inline:16px}
#editor .tabs button{font-size:13px;padding-inline:2px}
#editor #thumb,#editor #thumbCard{width:58px;height:58px;object-fit:cover;border-radius:50%;object-position:var(--fx) var(--fy)}
.thumbCrop{width:58px;height:58px;overflow:hidden;border-radius:50%;display:block}
.thumbCrop.isCard{border-radius:5px}
#editor #thumb{transform:scale(var(--zoom));transform-origin:var(--fx) var(--fy)}
#editor #thumbCard{border-radius:5px;object-position:var(--card-x) var(--card-y);transform:scale(var(--card-zoom));transform-origin:var(--card-x) var(--card-y)}
.picTabs{display:flex;gap:9px;margin-bottom:14px}
.picTabs button{flex:1;display:flex;flex-direction:column;background:#1e1925;border:1px solid #ffffff14;border-radius:14px;padding:16px 5px;font-size:14px}
.picTabs button:hover{background:#322439}
.picTabs button[aria-pressed=true]{border-color:#ff74a2;background:#311f31}
#choosePic{margin-bottom:5px}
#defaultPic{margin:0 auto 20px}
#editor input[type=range]{cursor:ew-resize}
#edLocale[hidden],#cardTools[hidden],#avatarTools[hidden]{display:none!important}

#editor .edHead a{display:block} #editor .edHead small{font-size:10px}#editor .edHead h3{font-size:22px}#editor .edHead a:hover small{color:#fff}`;
