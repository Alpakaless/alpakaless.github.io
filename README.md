# Portfólio

Site pessoal estilo blog, feito com [Astro](https://astro.build) e publicado em https://alpakaless.github.io.

Primeira vez mexendo no código? Leia o [GUIA.md](GUIA.md): ele explica cada arquivo.

## Rodar localmente

```bash
npm install
npm run dev      # abre em http://localhost:4321
npm run build    # gera o site estático em dist/
```

## Idiomas

O site existe em português (raiz `/`), inglês (`/en/`) e espanhol (`/es/`).

| O quê | Arquivo |
|---|---|
| Nome, apresentação, contatos, habilidades, certificações, formação (com versão em cada idioma) | `src/data/site.ts` |
| Textos fixos da interface (menus, títulos, página Sobre, painel de acessibilidade) | `src/i18n.ts` |
| Projetos | `src/content/projetos/{pt,en,es}/*.md` (mesmo nome de arquivo nos três idiomas) |
| Posts do blog | `src/content/blog/{pt,en,es}/*.md` (um post pode existir em um idioma só) |
| Currículo em PDF | `public/curriculo.pdf` (pt) e `public/resume.pdf` (en/es), configurável em `site.ts` |
| Cores, fontes e modos de acessibilidade | `src/styles/global.css` |
| Topo estilo desktop (terminal, fastfetch) | `src/components/Desktop.astro` |

Tudo que estiver como `[PREENCHER ...]`, `[ANO]` ou `[OPCIONAL ...]` aparece **destacado em amarelo** no site.

### Novo projeto

Crie `src/content/projetos/pt/nome.md` (e as versões `en/nome.md` e `es/nome.md`), ou edite um dos `futuro-*.md`:

```md
---
titulo: Nome do projeto
resumo: Uma frase sobre o que é e qual problema resolve.
stack: [Go, PostgreSQL, Docker]
repo: https://github.com/usuario/projeto
demo: https://...        # opcional
ordem: 2                 # posição na lista
status: concluido        # concluido | em-andamento | planejado
---

Texto em Markdown...
```

Projetos com `status: planejado` aparecem como "em breve" e não ganham página própria.

### Novo post

Pelo navegador: abra https://alpakaless.github.io/admin/ (editor Sveltia CMS, configurado em `public/admin/config.yml`). O login é por token do GitHub, então só quem tem permissão de escrita no repositório consegue publicar. Cada post salvo vira um commit na `main` e o site se atualiza em uns 2 minutos. Imagens vão para `public/blog/imagens/`.

Pelo código: crie `src/content/blog/pt/titulo-do-post.md` com `titulo`, `resumo`, `data` e `tags`. Use `rascunho: true` para não publicar ainda.

## Acessibilidade

O botão com o ícone de pessoa no topo abre um painel com tamanho do texto, tema, alto contraste, fonte de leitura fácil (Atkinson Hyperlegible), espaçamento confortável, destaque de links e redução de movimento. As escolhas ficam salvas no navegador do visitante. O site também tem link "Pular para o conteúdo", foco visível no teclado e respeita a preferência de "reduzir movimento" do sistema.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub. Se o nome for `alpakaless.github.io`, o site fica em `https://alpakaless.github.io/`.
2. Em `astro.config.mjs`, ajuste `site` (e `base`, se o repositório tiver outro nome, ex.: `base: '/portfolio'`).
3. Faça push para a branch `main`.
4. No GitHub: **Settings → Pages → Source: GitHub Actions**.

O workflow `.github/workflows/deploy.yml` publica automaticamente a cada push.
