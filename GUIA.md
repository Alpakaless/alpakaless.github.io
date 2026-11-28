# Guia do código

Este guia explica como o portfólio funciona, arquivo por arquivo. A ideia é que você consiga mexer em qualquer parte sozinho e explicar as decisões numa entrevista.

---

## 1. O que é o Astro, em 1 minuto

O Astro é um **gerador de sites estáticos**. No `npm run build`, ele lê seus componentes e arquivos Markdown e gera **HTML puro** na pasta `dist/`. O GitHub Pages só serve esses arquivos prontos, sem servidor nem banco de dados.

Por padrão, **nenhum JavaScript vai para o navegador**. Os únicos scripts que chegam lá são os que marquei com `<script is:inline>` (tema, relógio e painel de acessibilidade). Por isso o site é leve e rápido.

Um arquivo `.astro` tem duas partes:

```astro
---
// 1) "frontmatter": TypeScript que roda NA HORA DO BUILD (nunca no navegador)
import { pessoa } from '../data/site';
const titulo = 'Olá';
---
<!-- 2) template: HTML normal, com {expressões} parecidas com JSX/Vue -->
<h1>{titulo}, {pessoa.nome}</h1>
<ul>{lista.map((item) => <li>{item}</li>)}</ul>

<style>
  /* CSS com escopo: só vale para este componente (igual ao <style scoped> do Vue) */
  h1 { color: var(--accent); }
</style>
```

Para quem conhece Vue, a comparação ajuda:

| Vue | Astro |
|---|---|
| `<script setup>` | bloco `---` do topo (mas roda só no build) |
| `v-for="x in lista"` | `{lista.map((x) => <li>{x}</li>)}` |
| `v-if="cond"` | `{cond && <p>...</p>}` |
| `props` / `defineProps` | `const { lang } = Astro.props` |
| `<slot />` | `<slot />` (igual) |
| `<style scoped>` | `<style>` (já tem escopo por padrão) |

---

## 2. Mapa do projeto

```
.
├── astro.config.mjs          configuração do Astro (endereço do site)
├── package.json              dependências e scripts (dev, build, preview)
├── .github/workflows/
│   └── deploy.yml            CI/CD: build e publicação automáticos no GitHub Pages
├── public/                   arquivos copiados como estão (PDF do currículo, favicon)
└── src/
    ├── data/site.ts          SEUS DADOS: nome, contatos, skills, certificações, formação
    ├── i18n.ts               textos da interface em pt/en/es + funções de idioma
    ├── lib.ts                funções que buscam projetos e posts por idioma
    ├── content.config.ts     "schema" dos arquivos Markdown (campos obrigatórios)
    ├── content/
    │   ├── projetos/{pt,en,es}/*.md
    │   └── blog/{pt,en,es}/*.md
    ├── styles/global.css     cores, fontes, botões, cards, modos de acessibilidade
    ├── layouts/Base.astro    "esqueleto" de toda página: <head>, topo, rodapé
    ├── components/           pedaços reutilizáveis
    │   ├── Desktop.astro       o hero estilo Arch (waybar, terminal, fastfetch)
    │   ├── ProjectCard.astro   card de projeto
    │   ├── PostList.astro      lista de posts
    │   ├── ContactForm.astro   formulário de contato (envia via FormSubmit)
    │   └── A11yPanel.astro     painel de acessibilidade
    └── pages/                CADA ARQUIVO AQUI VIRA UMA URL
        ├── 404.astro
        └── [...lang]/
            ├── index.astro         /            /en/          /es/
            ├── sobre.astro         /sobre       /en/sobre     /es/sobre
            ├── curriculo.astro     ...
            ├── contato.astro
            ├── projetos/index.astro
            ├── projetos/[id].astro /projetos/risotto  (uma página por .md)
            ├── blog/index.astro
            └── blog/[id].astro     /blog/nome-do-post
```

---

## 3. Como uma página nasce (o fluxo)

Pegando `/en/sobre` como exemplo:

1. O Astro vê o arquivo `src/pages/[...lang]/sobre.astro`. O `[...lang]` é um **parâmetro de rota**, como o `/:lang` do Vue Router.
2. Esse arquivo exporta `getStaticPaths = langPaths`, e `langPaths()` (em `i18n.ts`) devolve três rotas: `lang = undefined` (português, na raiz), `lang = 'en'` e `lang = 'es'`. Por isso o Astro gera **três HTMLs** a partir de um arquivo.
3. No topo da página, `getLang(Astro.params.lang)` descobre o idioma e `useT(lang)` cria a função `t()` que busca os textos.
4. A página usa `<Base lang={lang}>`, que monta o `<head>`, o topo com o menu, o seletor de idioma e o rodapé, e coloca o conteúdo no `<slot />`.
5. No build, tudo isso vira `dist/en/sobre/index.html`.

As páginas `[id].astro` (projetos e posts) fazem o mesmo, mas o `getStaticPaths` percorre todos os arquivos `.md` de cada idioma e gera uma página por arquivo.

---

## 4. Arquivo por arquivo

### `src/data/site.ts`: seus dados
É o arquivo que você mais vai editar. Os campos com tradução usam o formato `{ pt: '...', en: '...', es: '...' }`, que tem o tipo `T`. Já um campo que é igual em todos os idiomas (como `'Docker'`) pode ser só uma string. A função `tr(valor, lang)` escolhe a versão certa.

- `experiencias` está vazio, e por isso a seção some da página de currículo. Basta adicionar um item que ela aparece.
- `curriculoPdf` aponta para `public/curriculo.pdf` (pt) e `public/resume.pdf` (en e es).

### `src/i18n.ts`: idiomas
- `ui`: um dicionário com **todos os textos fixos** (menus, títulos, a página Sobre, o painel). Para mudar um texto, ache a chave e troque nas três línguas.
- `url(lang, '/sobre')`: monta o link certo (`/sobre`, `/en/sobre`...). **Sempre use essa função** para links internos.
- `asset('curriculo.pdf')`: link para arquivos de `public/`.
- `stripLang()`: tira o `/en` do endereço atual. O seletor de idioma usa isso para levar você à mesma página em outra língua.

### `src/content.config.ts` + `src/content/`: Markdown
Define as **coleções** `projetos` e `blog` e valida o frontmatter de cada `.md` com **Zod** (`z.string()`, `z.enum(...)`). Se faltar um campo obrigatório, o build falha e mostra o erro. Isso evita publicar algo quebrado.

Os arquivos ficam separados por idioma (`pt/`, `en/`, `es/`). O `id` de cada um vira `pt/risotto`, e a função `slug()` em `lib.ts` tira o prefixo para formar a URL.

### `src/lib.ts`
- `getProjetos(lang)`: lista os projetos do idioma, ordenados pelo campo `ordem`.
- `getPosts(lang)`: lista os posts do idioma, do mais novo para o mais antigo, e esconde os que têm `rascunho: true`.

### `src/layouts/Base.astro`: o esqueleto
- `<head>`: título, descrição, tags `hreflang` (dizem ao Google que existem versões em outros idiomas) e um **script inline** que aplica o tema e as preferências de acessibilidade **antes de a página aparecer**, para não piscar.
- Topo: nome, menu (`aria-current="page"` marca a página atual), seletor PT/EN/ES, botão de acessibilidade e botão de tema.
- `<main id="conteudo">` com `<slot />`: aqui entra o conteúdo de cada página. O link "Pular para o conteúdo" aponta para cá.
- Um script que procura textos como `[PREENCHER...]` e os destaca em amarelo, útil enquanto o site está incompleto.

### `src/components/Desktop.astro`: o hero
HTML e CSS puros imitando um desktop com tiling WM:
- `.waybar`: barra com os workspaces (1 a 5, cada número leva à seção com o mesmo número na home: 01 Sobre, 02 Projetos, 03 Formação, 04 Blog, 05 Contato; o nome aparece ao passar o mouse), o selo de disponível e um relógio. Um `IntersectionObserver` acende o workspace da seção que está na tela.
- `.tiles`: um **CSS Grid** com `grid-template-areas` que posiciona o terminal à esquerda e o fastfetch e o `ls` à direita. No celular, vira uma coluna só.
- O `ls ~/projetos` é gerado a partir dos seus `.md` de projeto. Ao adicionar um projeto, ele aparece ali sozinho.

### `src/components/ContactForm.astro`: formulário de contato
Como o site é estático, não existe servidor para mandar e-mail. O formulário envia os dados com `fetch()` para o **FormSubmit** (formsubmit.co), um serviço gratuito que repassa a mensagem para o seu e-mail. O script mostra "enviando...", "enviado" ou o erro sem recarregar a página. Há um campo escondido `_honey` que só robôs preenchem, como proteção contra spam.

Na primeira mensagem, o FormSubmit manda um e-mail de ativação. Depois de ativar, ele também te dá um código aleatório: coloque-o em `contato.formEndpoint` (em `site.ts`) para o seu e-mail não aparecer no código.

### `src/components/A11yPanel.astro`: acessibilidade
Usa o elemento nativo `<dialog>` com `showModal()`, que já cuida do foco, da tecla Esc e do fundo escurecido. Cada opção grava em `localStorage` e coloca um atributo no `<html>`, como `data-contrast="on"` ou `data-fs="125"`. O CSS em `global.css` reage a esses atributos. Nenhuma biblioteca externa é usada.

### `src/styles/global.css`
- **Variáveis CSS** (`--bg`, `--accent`...) com a paleta Catppuccin. O modo claro só troca os valores em `:root[data-theme='light']`.
- Fontes self-hosted via `@fontsource` (sem depender do Google Fonts): JetBrains Mono no texto, Instrument Serif nos títulos e Oswald nos rótulos.
- Classes reutilizáveis: `.wrap`, `.section`, `.label`, `.btn`, `.card`, `.tags`, `.prose`.
- O bloco "Acessibilidade" no topo do arquivo tem as regras de cada opção do painel.

### `.github/workflows/deploy.yml`: CI/CD
A cada `git push` na `main`, o GitHub Actions:
1. faz checkout do código;
2. usa a action oficial `withastro/action`, que instala as dependências e roda `npm run build`;
3. publica a pasta `dist/` no GitHub Pages (`actions/deploy-pages`).

Isso é **CI/CD de verdade**. Vale citar em entrevista de DevOps: "o deploy do meu portfólio é automatizado com GitHub Actions".

---

## 5. Tarefas comuns

| Quero... | Faço... |
|---|---|
| Rodar localmente | `npm install` e depois `npm run dev`, e abro http://localhost:4321 |
| Mudar meu texto de apresentação | `src/data/site.ts` → `pessoa.apresentacao` (3 idiomas) |
| Mudar o texto da página Sobre | `src/i18n.ts` → chaves `sobre.p1`, `sobre.p2`, `sobre.p3` |
| Adicionar uma skill | `src/data/site.ts` → `habilidades` |
| Adicionar um projeto | criar `src/content/projetos/{pt,en,es}/nome.md` (veja o README) |
| Escrever um post | abrir https://alpakaless.github.io/admin/ e entrar com o token do GitHub (ou criar `src/content/blog/pt/nome-do-post.md`) |
| Trocar o currículo | substituir `public/curriculo.pdf` (pt) e `public/resume.pdf` (en/es) |
| Mudar cores | `src/styles/global.css` → variáveis no `:root` |
| Publicar | `git add . && git commit -m "..." && git push`, e o Actions faz o resto |

---

## 6. Perguntas de entrevista que você consegue responder

- **Por que um site estático?** Não precisa de servidor nem banco, é mais rápido, mais seguro (não há backend para atacar) e a hospedagem no GitHub Pages é grátis.
- **Como funciona a internacionalização?** É uma rota dinâmica `[...lang]` mais um dicionário tipado em `i18n.ts`. Cada página é gerada três vezes no build, e as tags `hreflang` informam os buscadores.
- **E a acessibilidade?** Uso HTML semântico, link para pular ao conteúdo, foco visível, contraste verificado nas cores, respeito ao `prefers-reduced-motion` e um painel próprio com `<dialog>` nativo.
- **Como é o deploy?** GitHub Actions faz build e publicação a cada push na `main`.

## 7. Para aprender mais

- Tutorial oficial do Astro (monta um blog do zero, cerca de 2 horas): https://docs.astro.build/pt-br/tutorial/0-introduction/
- Coleções de conteúdo: https://docs.astro.build/pt-br/guides/content-collections/
- Rotas dinâmicas: https://docs.astro.build/pt-br/guides/routing/
