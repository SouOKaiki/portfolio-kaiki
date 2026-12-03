// =============================================================
// i18n — dicionário da interface fixa (PT-BR / English)
// Os textos editáveis pelo admin (nome, descrição, etc.) continuam vindo
// do banco num idioma só. Aqui ficam apenas os rótulos fixos do site.
// Para adicionar uma frase: coloque a chave nos DOIS idiomas.
// =============================================================

export type Lang = "pt" | "en";

export const LANGUAGES: { code: Lang; label: string }[] = [
  { code: "pt", label: "Português" },
  { code: "en", label: "English" },
];

export const dict = {
  pt: {
    "nav.portfolio": "Portfólio",
    "nav.voices": "Vozes",
    "nav.services": "Serviços",
    "nav.studio": "Equipamento",
    "nav.contact": "Contato",

    "hero.listenSamples": "Ouvir samples",

    "equipment.tag": "Meu setup",
    "equipment.title": "Equipamento",
    "equipment.desc":
      "O que eu uso pra entregar áudio limpo e com presença.",
    "equipment.mic.title": "Rode NT1 5th Gen",
    "equipment.mic.desc":
      "Microfone condensador de estúdio. Captação cristalina, baixo ruído próprio, perfeito pra voz.",
    "equipment.daw.title": "DAW Reaper",
    "equipment.daw.desc":
      "Edição, mixagem e masterização. Workflow rápido e plugins de áudio profissionais.",
    "equipment.room.title": "Home studio tratado",
    "equipment.room.desc":
      "Cabine com tratamento acústico, sem reflexões, ruído de fundo ou eco indesejado.",

    "portfolio.tag": "Meus trabalhos",
    "portfolio.title": "Contam com minha voz",
    "portfolio.watch": "Assistir",
    "portfolio.openLink": "Abrir link",
    "portfolio.openNewTab": "Abrir em nova aba",
    "portfolio.prev": "Anterior",
    "portfolio.next": "Próximo",

    "voices.tag": "Range vocal",
    "voices.title": "Minhas vozes",
    "voices.desc":
      "Um mesmo artista, vários registros. Ouça como cada personagem ganha personalidade própria.",

    "marquee.label": "Confiaram no meu trabalho",

    "services.tag": "Serviços & setup",
    "services.title": "Do roteiro ao master",
    "services.desc":
      "Cabine tratada acusticamente, microfones de estúdio e edição própria. Você recebe áudio pronto pra usar.",
    "services.dubbing.title": "Dublagem de animação",
    "services.dubbing.desc":
      "Sincronia labial e interpretação para anime, animação ocidental e produções indie. Personagens que respiram.",
    "services.games.title": "Vozes para games",
    "services.games.desc":
      "Heróis, vilões, NPCs e narração. Performance pensada para o ritmo e a imersão do jogo.",
    "services.mix.title": "Mixagem & edição",
    "services.mix.desc":
      "Limpeza, equalização, tratamento e masterização. Entrego o áudio finalizado, pronto pra publicar.",

    "contact.cta": "Falar comigo",
    "contact.formTitle": "Vamos conversar",
    "contact.formSubtitle": "Me conta o que você precisa. Respondo rápido.",
    "contact.name": "Nome",
    "contact.email": "E-mail",
    "contact.subject": "Assunto",
    "contact.message": "Mensagem",
    "contact.messagePh": "Conte um pouco sobre o seu projeto...",
    "contact.submit": "Enviar mensagem",
    "contact.sending": "Enviando...",
    "contact.success": "Mensagem enviada! Em breve eu respondo.",
    "contact.error": "Não foi possível enviar. Tente de novo ou use o e-mail abaixo.",
    "contact.orEmail": "Ou escreva direto para",
    "contact.close": "Fechar",
    "footer.tagline":
      "Dublagem e voice acting para jogos, animações e animes. Cada história merece a voz certa.",
    "footer.contact": "Contato",
    "footer.madeWith": "Feito com voz.",

    "lang.welcomeTitle": "Escolha seu idioma",
    "lang.welcomeText": "Choose your language",
    "lang.switch": "Idioma",
  },
  en: {
    "nav.portfolio": "Portfolio",
    "nav.voices": "Voices",
    "nav.services": "Services",
    "nav.studio": "Gear",
    "nav.contact": "Contact",

    "hero.listenSamples": "Listen to samples",

    "equipment.tag": "My setup",
    "equipment.title": "Gear",
    "equipment.desc":
      "What I use to deliver clean, present audio.",
    "equipment.mic.title": "Rode NT1 5th Gen",
    "equipment.mic.desc":
      "Studio condenser microphone. Crystal-clear capture, very low self-noise, perfect for voice.",
    "equipment.daw.title": "DAW Reaper",
    "equipment.daw.desc":
      "Editing, mixing and mastering. Fast workflow and professional audio plugins.",
    "equipment.room.title": "Treated home studio",
    "equipment.room.desc":
      "Acoustically treated booth, with no reflections, background noise or unwanted echo.",

    "portfolio.tag": "My work",
    "portfolio.title": "Featuring my voice",
    "portfolio.watch": "Watch",
    "portfolio.openLink": "Open link",
    "portfolio.openNewTab": "Open in new tab",
    "portfolio.prev": "Previous",
    "portfolio.next": "Next",

    "voices.tag": "Vocal range",
    "voices.title": "My voices",
    "voices.desc":
      "One artist, many registers. Hear how each character takes on its own personality.",

    "marquee.label": "Trusted my work",

    "services.tag": "Services & setup",
    "services.title": "From script to master",
    "services.desc":
      "Acoustically treated booth, studio microphones and in-house editing. You get audio ready to use.",
    "services.dubbing.title": "Animation dubbing",
    "services.dubbing.desc":
      "Lip sync and acting for anime, western animation and indie productions. Characters that breathe.",
    "services.games.title": "Game voices",
    "services.games.desc":
      "Heroes, villains, NPCs and narration. Performance built for the game's pace and immersion.",
    "services.mix.title": "Mixing & editing",
    "services.mix.desc":
      "Cleanup, EQ, treatment and mastering. I deliver finished audio, ready to publish.",

    "contact.cta": "Get in touch",
    "contact.formTitle": "Let’s talk",
    "contact.formSubtitle": "Tell me what you need. I reply fast.",
    "contact.name": "Name",
    "contact.email": "Email",
    "contact.subject": "Subject",
    "contact.message": "Message",
    "contact.messagePh": "Tell me a bit about your project...",
    "contact.submit": "Send message",
    "contact.sending": "Sending...",
    "contact.success": "Message sent! I will get back to you soon.",
    "contact.error": "Could not send. Please try again or use the email below.",
    "contact.orEmail": "Or write directly to",
    "contact.close": "Close",
    "footer.tagline":
      "Dubbing and voice acting for games, animation and anime. Every story deserves the right voice.",
    "footer.contact": "Contact",
    "footer.madeWith": "Made with voice.",

    "lang.welcomeTitle": "Choose your language",
    "lang.welcomeText": "Escolha seu idioma",
    "lang.switch": "Language",
  },
} as const;

export type DictKey = keyof (typeof dict)["pt"];
