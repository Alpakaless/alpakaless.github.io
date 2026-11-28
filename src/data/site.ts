// =====================================================================
// DADOS PESSOAIS: edite este arquivo para atualizar o site.
// Campos com { pt, en, es } têm uma versão para cada idioma.
// Tudo que estiver como "[PREENCHER ...]" aparece destacado no site.
// =====================================================================
import type { T } from '../i18n';

export const pessoa = {
  nome: 'Gustavo de Almeida',
  usuario: 'gustavo', // aparece no terminal do topo: gustavo@arch
  cargo: { pt: 'Programador & Sysadmin', en: 'Developer & Sysadmin', es: 'Programador & Sysadmin' } as T,
  local: 'São Bernardo do Campo, SP',
  curso: 'ADS @ Fatec SCS',
  chamada: {
    pt: 'Construo software e cuido da infraestrutura que o mantém de pé.',
    en: 'I build software and look after the infrastructure that keeps it running.',
    es: 'Construyo software y cuido la infraestructura que lo mantiene en pie.',
  } as T,
  apresentacao: {
    pt: 'Sou estudante de Análise e Desenvolvimento de Sistemas na Fatec São Caetano do Sul, apaixonado por Linux, redes e por entender como as coisas funcionam por baixo dos panos. Hoje desenvolvo o Risotto, um gerenciador de dotfiles open source em Rust. Busco minha primeira oportunidade em infraestrutura, DevOps, administração de sistemas ou desenvolvimento.',
    en: "I'm a Systems Analysis and Development student at Fatec São Caetano do Sul, passionate about Linux, networking and understanding how things work under the hood. I'm currently building Risotto, an open source dotfiles manager written in Rust. I'm looking for my first role in infrastructure, DevOps, systems administration or development.",
    es: 'Soy estudiante de Análisis y Desarrollo de Sistemas en la Fatec São Caetano do Sul, apasionado por Linux, las redes y por entender cómo funcionan las cosas por dentro. Actualmente desarrollo Risotto, un gestor de dotfiles open source en Rust. Busco mi primera oportunidad en infraestructura, DevOps, administración de sistemas o desarrollo.',
  } as T,
  disponivel: true, // mostra o selo "open to work"
};

export const contato = {
  email: 'gusta.al.silva@gmail.com',
  github: 'https://github.com/alpakaless',
  linkedin: 'https://www.linkedin.com/in/gustavoalsilva/',
  // Opcional: depois de ativar o FormSubmit, troque pelo código aleatório que ele
  // envia por e-mail (ex.: 'a1b2c3d4e5...'). Assim seu e-mail não fica no código.
  formEndpoint: 'b875be55a6db788c4e6642d53ae7fefa' as string | undefined,
};

// PDFs em public/: curriculo.pdf (português) e resume.pdf (inglês, usado também em es)
export const curriculoPdf: T = { pt: 'curriculo.pdf', en: 'resume.pdf', es: 'resume.pdf' };

export const habilidades: { grupo: T; itens: (string | T)[] }[] = [
  {
    grupo: { pt: 'Infraestrutura', en: 'Infrastructure', es: 'Infraestructura' },
    itens: [
      { pt: 'Servidores Linux', en: 'Linux servers', es: 'Servidores Linux' },
      { pt: 'Servidores Windows', en: 'Windows servers', es: 'Servidores Windows' },
      { pt: 'Infraestrutura de rede', en: 'Network infrastructure', es: 'Infraestructura de red' },
      { pt: 'Hardware de servidores', en: 'Server hardware', es: 'Hardware de servidores' },
      'SSH',
    ],
  },
  {
    grupo: { pt: 'Sistemas', en: 'Systems', es: 'Sistemas' },
    itens: [
      'Arch Linux',
      { pt: 'Ubuntu (básico)', en: 'Ubuntu (basic)', es: 'Ubuntu (básico)' },
      { pt: 'Bash/Shell (básico)', en: 'Bash/Shell (basic)', es: 'Bash/Shell (básico)' },
      'WSL',
    ],
  },
  { grupo: { pt: 'DevOps & Ferramentas', en: 'DevOps & Tools', es: 'DevOps y Herramientas' }, itens: ['Docker', 'Docker Compose', 'Git', 'GitHub'] },
  { grupo: { pt: 'Linguagens', en: 'Languages', es: 'Lenguajes' }, itens: ['Rust', 'Python', 'PHP', 'JavaScript'] },
  {
    grupo: { pt: 'Banco de dados', en: 'Databases', es: 'Bases de datos' },
    itens: [{ pt: 'SQL (intermediário)', en: 'SQL (intermediate)', es: 'SQL (intermedio)' }, 'MySQL', 'PostgreSQL'],
  },
  { grupo: { pt: 'Web', en: 'Web', es: 'Web' }, itens: ['HTML', 'CSS', 'React', 'Vue', 'TailwindCSS', 'Laravel'] },
  {
    grupo: { pt: 'Idiomas', en: 'Spoken languages', es: 'Idiomas' },
    itens: [
      { pt: 'Português (nativo)', en: 'Portuguese (native)', es: 'Portugués (nativo)' },
      { pt: 'Inglês (intermediário)', en: 'English (intermediate)', es: 'Inglés (intermedio)' },
      { pt: 'Espanhol (básico)', en: 'Spanish (basic)', es: 'Español (básico)' },
    ],
  },
];

export const certificacoes: { nome: T; emissor: string; ano: string; link?: string; status?: 'obtida' | 'em-andamento' }[] = [
  {
    nome: { pt: 'Conceitos Básicos de Redes', en: 'Networking Basics', es: 'Conceptos Básicos de Redes' },
    emissor: 'Cisco Networking Academy',
    ano: '2026',
    link: 'https://www.credly.com/badges/ad61b59d-fef2-4c23-b740-c84aa5738e26/public_url',
    status: 'obtida',
  },
];

export const formacoes: { curso: T; instituicao: string; periodo: T; descricao?: T }[] = [
  {
    curso: {
      pt: 'Tecnologia em Análise e Desenvolvimento de Sistemas',
      en: 'Associate Degree in Systems Analysis and Development',
      es: 'Tecnólogo en Análisis y Desarrollo de Sistemas',
    },
    instituicao: 'Fatec São Caetano do Sul',
    periodo: { pt: '2024 – 2027 (em andamento)', en: '2024 – 2027 (in progress)', es: '2024 – 2027 (en curso)' },
  },
];

// Seção oculta enquanto a lista estiver vazia
export const experiencias: { cargo: T; empresa: string; periodo: T; descricao: T }[] = [];
