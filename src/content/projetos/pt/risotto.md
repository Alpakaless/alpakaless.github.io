---
titulo: Risotto
resumo: "Gerenciador de dotfiles open source para Linux, feito em Rust, para encontrar e compartilhar ricings com a comunidade."
stack: ["Rust", "Linux", "Open source"]
repo: "https://github.com/alpakaless/risotto"
destaque: true
ordem: 1
status: em-andamento
---

## O problema

Quem personaliza o próprio Linux (o famoso *ricing*) acaba com configurações espalhadas por dezenas de arquivos e pastas. Compartilhar um setup, ou reproduzir o de outra pessoa, costuma significar clonar repositórios, copiar arquivos na mão e torcer para nada quebrar.

## A solução

O Risotto é um gerenciador de dotfiles que centraliza essas configurações e facilita encontrar e compartilhar ricings com a comunidade.

Na prática, ele **aplica um conjunto de dotfiles no sistema com um clique**, e cada aplicação pode ser **revertida**: se o novo visual quebrar algo ou não agradar, dá para voltar ao estado anterior sem medo. Isso tira o risco de experimentar o ricing de outra pessoa.

## Status

Em desenvolvimento. O site do projeto já está pronto e vai ganhar domínio próprio em breve.

## Decisões técnicas

- **Rust**, pela performance, segurança de memória e por gerar um binário único, fácil de distribuir.
- **Aplicação reversível**: cada conjunto de dotfiles aplicado pode ser desfeito, para o usuário experimentar sem medo de quebrar o sistema.
