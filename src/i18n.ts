// =====================================================================
// IDIOMAS: textos fixos da interface em português, inglês e espanhol.
// Para editar um texto, procure a chave e troque nas três línguas.
// =====================================================================

export const langs = ['pt', 'en', 'es'] as const;
export type Lang = (typeof langs)[number];
export const defaultLang: Lang = 'pt';

export const langMeta: Record<Lang, { label: string; nome: string; htmlLang: string; locale: string }> = {
  pt: { label: 'PT', nome: 'Português', htmlLang: 'pt-BR', locale: 'pt-BR' },
  en: { label: 'EN', nome: 'English', htmlLang: 'en', locale: 'en-US' },
  es: { label: 'ES', nome: 'Español', htmlLang: 'es', locale: 'es-ES' },
};

/** Texto com versão em cada idioma */
export type T = Record<Lang, string>;
export const tr = (v: string | T, lang: Lang) => (typeof v === 'string' ? v : v[lang]);

/** Rotas estáticas: pt fica na raiz, en e es em /en e /es */
export const langPaths = () => langs.map((l) => ({ params: { lang: l === defaultLang ? undefined : l } }));
export const getLang = (param: string | undefined): Lang => (langs.includes(param as Lang) ? (param as Lang) : defaultLang);

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
/** Link interno no idioma certo: url('en', '/sobre') -> /en/sobre */
export const url = (lang: Lang, path = '/') => {
  const p = path.startsWith('/') ? path : `/${path}`;
  const pre = lang === defaultLang ? '' : `/${lang}`;
  return `${base}${pre}${p === '/' && pre ? '' : p}` || '/';
};
/** Arquivo em /public (não muda com o idioma) */
export const asset = (path: string) => `${base}/${path.replace(/^\//, '')}`;

/** Caminho atual sem o prefixo de idioma (para o seletor de idioma) */
export const stripLang = (pathname: string) => {
  let p = pathname.slice(base.length) || '/';
  for (const l of langs) if (p === `/${l}` || p.startsWith(`/${l}/`)) p = p.slice(l.length + 1) || '/';
  return p.replace(/\/$/, '') || '/';
};

export const ui = {
  // navegação
  'nav.inicio': { pt: 'Início', en: 'Home', es: 'Inicio' },
  'nav.sobre': { pt: 'Sobre', en: 'About', es: 'Sobre mí' },
  'nav.projetos': { pt: 'Projetos', en: 'Projects', es: 'Proyectos' },
  'nav.blog': { pt: 'Blog', en: 'Blog', es: 'Blog' },
  'nav.curriculo': { pt: 'Currículo', en: 'Résumé', es: 'Currículum' },
  'nav.contato': { pt: 'Contato', en: 'Contact', es: 'Contacto' },
  'nav.principal': { pt: 'Principal', en: 'Main', es: 'Principal' },
  'nav.pular': { pt: 'Pular para o conteúdo', en: 'Skip to content', es: 'Saltar al contenido' },
  'nav.idioma': { pt: 'Idioma', en: 'Language', es: 'Idioma' },
  'nav.tema': { pt: 'Alternar tema claro/escuro', en: 'Toggle light/dark theme', es: 'Cambiar tema claro/oscuro' },
  'footer.feito': { pt: 'feito com Astro · hospedado no GitHub Pages', en: 'built with Astro · hosted on GitHub Pages', es: 'hecho con Astro · alojado en GitHub Pages' },

  // hero (desktop)
  'hero.ws': { pt: 'Seções da página', en: 'Page sections', es: 'Secciones de la página' },
  'hero.aria': { pt: 'Apresentação', en: 'Introduction', es: 'Presentación' },
  'hero.acoes': { pt: 'ls ./acoes', en: 'ls ./actions', es: 'ls ./acciones' },
  'hero.contato': { pt: 'contato.sh', en: 'contact.sh', es: 'contacto.sh' },
  'hero.projetos': { pt: 'projetos/', en: 'projects/', es: 'proyectos/' },
  'hero.ls': { pt: 'ls -l ~/projetos', en: 'ls -l ~/projects', es: 'ls -l ~/proyectos' },
  'hero.embreve': { pt: 'em breve', en: 'coming soon', es: 'próximamente' },
  'hero.uptime': { pt: 'ADS até 2027', en: 'degree until 2027', es: 'ADS hasta 2027' },
  'hero.redes': { pt: 'redes', en: 'networking', es: 'redes' },
  'hero.cert': { pt: 'Cisco · Redes', en: 'Cisco · Networking', es: 'Cisco · Redes' },
  'hero.disponivel': { pt: 'aberto a vagas', en: 'open to work', es: 'disponible' },

  // home
  'home.sobre.label': { pt: 'Sobre', en: 'About', es: 'Sobre mí' },
  'home.sobre.h2': { pt: 'Software e a <em>infraestrutura</em> que o mantém de pé.', en: 'Software, and the <em>infrastructure</em> that keeps it running.', es: 'Software y la <em>infraestructura</em> que lo mantiene en pie.' },
  'home.sobre.mais': { pt: 'Mais sobre mim →', en: 'More about me →', es: 'Más sobre mí →' },
  'home.stat.formatura': { pt: 'formatura em ADS', en: 'expected graduation', es: 'graduación en ADS' },
  'home.stat.rust': { pt: 'no projeto principal', en: 'in my main project', es: 'en el proyecto principal' },
  'home.stat.cert': { pt: 'certificação Cisco', en: 'Cisco certificate', es: 'certificación Cisco' },
  'home.stat.idiomas': { pt: 'idiomas', en: 'languages', es: 'idiomas' },
  'home.proj.label': { pt: 'Projetos', en: 'Projects', es: 'Proyectos' },
  'home.proj.h2': { pt: 'O que eu <em>construí</em>.', en: 'What I have <em>built</em>.', es: 'Lo que he <em>construido</em>.' },
  'home.form.label': { pt: 'Formação', en: 'Education', es: 'Formación' },
  'home.form.h2': { pt: 'Estudo e <em>certificações</em>.', en: 'Studies and <em>certifications</em>.', es: 'Estudios y <em>certificaciones</em>.' },
  'home.form.cv': { pt: 'Currículo completo', en: 'Full résumé', es: 'Currículum completo' },
  'home.blog.label': { pt: 'Blog', en: 'Blog', es: 'Blog' },
  'home.blog.h2': { pt: 'Anotações do <em>terminal</em>.', en: 'Notes from the <em>terminal</em>.', es: 'Notas desde la <em>terminal</em>.' },
  'home.blog.todos': { pt: 'Todos os posts →', en: 'All posts →', es: 'Todas las entradas →' },
  'home.cta.label': { pt: 'Contato', en: 'Contact', es: 'Contacto' },
  'home.cta.h2': { pt: 'Vamos <em>conversar?</em>', en: "Let's <em>talk?</em>", es: '¿<em>Hablamos?</em>' },
  'home.cta.sub': { pt: 'Aberto a vagas em infraestrutura, DevOps, sysadmin e desenvolvimento.', en: 'Open to roles in infrastructure, DevOps, sysadmin and development.', es: 'Abierto a puestos en infraestructura, DevOps, sysadmin y desarrollo.' },
  'skills.aria': { pt: 'Tecnologias', en: 'Technologies', es: 'Tecnologías' },

  // comuns
  'cv.baixar': { pt: 'Baixar currículo (PDF)', en: 'Download résumé (PDF)', es: 'Descargar currículum (PDF)' },
  'cv.credencial': { pt: 'ver credencial', en: 'view credential', es: 'ver credencial' },
  'status.concluido': { pt: 'concluído', en: 'completed', es: 'terminado' },
  'status.em-andamento': { pt: 'em desenvolvimento', en: 'in development', es: 'en desarrollo' },
  'status.planejado': { pt: 'em breve', en: 'coming soon', es: 'próximamente' },

  // sobre
  'sobre.eyebrow': { pt: 'cat sobre.md', en: 'cat about.md', es: 'cat sobre-mi.md' },
  'sobre.h1': { pt: 'Sobre mim', en: 'About me', es: 'Sobre mí' },
  'sobre.p1': {
    pt: 'Sou o Gustavo, de São Bernardo do Campo (SP), e estou me formando em Análise e Desenvolvimento de Sistemas na Fatec São Caetano do Sul, com conclusão prevista para 2027.',
    en: "I'm Gustavo, from São Bernardo do Campo, Brazil, and I'm finishing a degree in Systems Analysis and Development at Fatec São Caetano do Sul, expected in 2027.",
    es: 'Soy Gustavo, de São Bernardo do Campo (Brasil), y estoy terminando la carrera de Análisis y Desarrollo de Sistemas en la Fatec São Caetano do Sul, con graduación prevista para 2027.',
  },
  'sobre.p2': {
    pt: 'Meu interesse sempre esteve nos dois lados da tecnologia: escrever software e cuidar do ambiente onde ele roda. Uso Linux (principalmente Arch) para desenvolver meus projetos, gosto de redes e de automatizar o que dá para automatizar. Foi dessa mistura que nasceu o Risotto, um gerenciador de dotfiles open source em Rust para a comunidade de ricing no Linux.',
    en: "I've always been drawn to both sides of technology: writing software and taking care of the environment it runs on. I use Linux (mostly Arch) to build my projects, I enjoy networking and automating whatever can be automated. That mix is where Risotto came from, an open source dotfiles manager written in Rust for the Linux ricing community.",
    es: 'Siempre me interesaron los dos lados de la tecnología: escribir software y cuidar el entorno donde se ejecuta. Uso Linux (sobre todo Arch) para desarrollar mis proyectos, me gustan las redes y automatizar todo lo que se pueda. De esa mezcla nació Risotto, un gestor de dotfiles open source en Rust para la comunidad de ricing en Linux.',
  },
  'sobre.p3': {
    pt: 'Procuro uma oportunidade em infraestrutura, DevOps, administração de sistemas ou desenvolvimento, onde eu possa aprender com um time experiente e contribuir desde o começo.',
    en: "I'm looking for an opportunity in infrastructure, DevOps, systems administration or development, where I can learn from an experienced team and contribute from day one.",
    es: 'Busco una oportunidad en infraestructura, DevOps, administración de sistemas o desarrollo, donde pueda aprender de un equipo con experiencia y aportar desde el primer día.',
  },
  'sobre.habilidades': { pt: 'Habilidades', en: 'Skills', es: 'Habilidades' },
  'sobre.btn.form': { pt: 'Formação e certificações', en: 'Education and certifications', es: 'Formación y certificaciones' },

  // projetos
  'proj.eyebrow': { pt: 'ls ~/projetos', en: 'ls ~/projects', es: 'ls ~/proyectos' },
  'proj.h1': { pt: 'Projetos', en: 'Projects', es: 'Proyectos' },
  'proj.sub': { pt: 'O que construí, por que construí e o que aprendi no caminho.', en: 'What I built, why I built it and what I learned along the way.', es: 'Qué construí, por qué y qué aprendí en el camino.' },
  'proj.codigo': { pt: 'Código no GitHub', en: 'Code on GitHub', es: 'Código en GitHub' },
  'proj.demo': { pt: 'Ver demo', en: 'Live demo', es: 'Ver demo' },
  'proj.voltar': { pt: '← Todos os projetos', en: '← All projects', es: '← Todos los proyectos' },

  // blog
  'blog.eyebrow': { pt: 'tail -f blog.log', en: 'tail -f blog.log', es: 'tail -f blog.log' },
  'blog.h1': { pt: 'Blog', en: 'Blog', es: 'Blog' },
  'blog.sub': { pt: 'Anotações sobre desenvolvimento, Linux, redes e infraestrutura.', en: 'Notes on development, Linux, networking and infrastructure.', es: 'Notas sobre desarrollo, Linux, redes e infraestructura.' },
  'blog.voltar': { pt: '← Todos os posts', en: '← All posts', es: '← Todas las entradas' },
  'blog.vazio': { pt: 'Nenhum post ainda.', en: 'No posts yet.', es: 'Aún no hay entradas.' },

  // currículo
  'cv.eyebrow': { pt: 'less curriculo.txt', en: 'less resume.txt', es: 'less curriculum.txt' },
  'cv.h1': { pt: 'Currículo', en: 'Résumé', es: 'Currículum' },
  'cv.sub': { pt: 'Formação e certificações. A versão completa está no PDF.', en: 'Education and certifications. The full version is in the PDF.', es: 'Formación y certificaciones. La versión completa está en el PDF.' },
  'cv.certs': { pt: 'Certificações', en: 'Certifications', es: 'Certificaciones' },
  'cv.formacao': { pt: 'Formação', en: 'Education', es: 'Formación' },
  'cv.experiencia': { pt: 'Experiência', en: 'Experience', es: 'Experiencia' },
  'cv.andamento': { pt: 'em andamento', en: 'in progress', es: 'en curso' },

  // contato
  'contato.eyebrow': { pt: 'ping', en: 'ping', es: 'ping' },
  'contato.h1': { pt: 'Contato', en: 'Contact', es: 'Contacto' },
  'contato.sub': { pt: 'Tem uma vaga, um projeto ou só quer conversar? Respondo rápido por e-mail.', en: 'Have a role, a project or just want to chat? I reply quickly by email.', es: '¿Tienes una vacante, un proyecto o solo quieres conversar? Respondo rápido por correo.' },
  'contato.email.dica': { pt: 'melhor canal para propostas', en: 'best channel for opportunities', es: 'mejor canal para propuestas' },
  'contato.linkedin.dica': { pt: 'trajetória e recomendações', en: 'background and recommendations', es: 'trayectoria y recomendaciones' },
  'contato.github.dica': { pt: 'código dos projetos', en: 'project source code', es: 'código de los proyectos' },

  // formulário de contato
  'form.nome': { pt: 'Nome', en: 'Name', es: 'Nombre' },
  'form.email': { pt: 'Seu e-mail', en: 'Your email', es: 'Tu correo' },
  'form.assunto': { pt: 'Assunto', en: 'Subject', es: 'Asunto' },
  'form.assunto.ph': { pt: 'Vaga, projeto, dúvida...', en: 'Job opening, project, question...', es: 'Vacante, proyecto, pregunta...' },
  'form.mensagem': { pt: 'Mensagem', en: 'Message', es: 'Mensaje' },
  'form.enviar': { pt: 'Enviar mensagem', en: 'Send message', es: 'Enviar mensaje' },
  'form.enviando': { pt: 'Enviando...', en: 'Sending...', es: 'Enviando...' },
  'form.ok': { pt: 'Mensagem enviada! Respondo em breve no seu e-mail.', en: "Message sent! I'll reply to your email soon.", es: '¡Mensaje enviado! Te responderé pronto por correo.' },
  'form.erro': { pt: 'Não foi possível enviar agora. Tente de novo ou escreva direto para', en: "Couldn't send right now. Try again or write directly to", es: 'No se pudo enviar ahora. Inténtalo de nuevo o escribe directamente a' },
  'form.obrigatorio': { pt: 'Todos os campos são obrigatórios.', en: 'All fields are required.', es: 'Todos los campos son obligatorios.' },
  'form.ou': { pt: 'Ou me encontre em', en: 'Or find me on', es: 'O encuéntrame en' },

  // 404
  '404.texto': { pt: 'Essa página não existe.', en: "This page doesn't exist.", es: 'Esta página no existe.' },
  '404.voltar': { pt: 'Voltar ao início', en: 'Back to home', es: 'Volver al inicio' },

  // acessibilidade
  'a11y.abrir': { pt: 'Opções de acessibilidade', en: 'Accessibility options', es: 'Opciones de accesibilidad' },
  'a11y.titulo': { pt: 'Acessibilidade', en: 'Accessibility', es: 'Accesibilidad' },
  'a11y.intro': { pt: 'Ajuste o site do jeito que fica melhor para você. As escolhas ficam salvas neste navegador.', en: 'Adjust the site to what works best for you. Your choices are saved in this browser.', es: 'Ajusta el sitio como te resulte mejor. Tus elecciones se guardan en este navegador.' },
  'a11y.tamanho': { pt: 'Tamanho do texto', en: 'Text size', es: 'Tamaño del texto' },
  'a11y.tema': { pt: 'Tema', en: 'Theme', es: 'Tema' },
  'a11y.escuro': { pt: 'Escuro', en: 'Dark', es: 'Oscuro' },
  'a11y.claro': { pt: 'Claro', en: 'Light', es: 'Claro' },
  'a11y.contraste': { pt: 'Alto contraste', en: 'High contrast', es: 'Alto contraste' },
  'a11y.contraste.d': { pt: 'Cores mais fortes e bordas mais visíveis', en: 'Stronger colors and more visible borders', es: 'Colores más fuertes y bordes más visibles' },
  'a11y.fonte': { pt: 'Fonte de leitura fácil', en: 'Easy-reading font', es: 'Fuente de lectura fácil' },
  'a11y.fonte.d': { pt: 'Troca as fontes por Atkinson Hyperlegible', en: 'Switches fonts to Atkinson Hyperlegible', es: 'Cambia las fuentes por Atkinson Hyperlegible' },
  'a11y.espaco': { pt: 'Espaçamento confortável', en: 'Comfortable spacing', es: 'Espaciado cómodo' },
  'a11y.espaco.d': { pt: 'Mais espaço entre letras, palavras e linhas', en: 'More space between letters, words and lines', es: 'Más espacio entre letras, palabras y líneas' },
  'a11y.links': { pt: 'Destacar links', en: 'Highlight links', es: 'Resaltar enlaces' },
  'a11y.links.d': { pt: 'Sublinha todos os links e botões', en: 'Underlines every link and button', es: 'Subraya todos los enlaces y botones' },
  'a11y.movimento': { pt: 'Reduzir movimento', en: 'Reduce motion', es: 'Reducir movimiento' },
  'a11y.movimento.d': { pt: 'Para animações e o cursor piscando', en: 'Stops animations and the blinking cursor', es: 'Detiene animaciones y el cursor parpadeante' },
  'a11y.reset': { pt: 'Restaurar padrão', en: 'Reset to default', es: 'Restablecer' },
  'a11y.fechar': { pt: 'Fechar', en: 'Close', es: 'Cerrar' },
} satisfies Record<string, T>;

export type UiKey = keyof typeof ui;
export const useT = (lang: Lang) => (key: UiKey) => ui[key][lang];
