---
titulo: Risotto
resumo: "Open source dotfiles manager for Linux, written in Rust, to discover and share rices with the community."
stack: ["Rust", "Linux", "Open source"]
repo: "https://github.com/alpakaless/risotto"
destaque: true
ordem: 1
status: em-andamento
---

## The problem

Anyone who customizes their own Linux setup (the famous *ricing*) ends up with configuration scattered across dozens of files and folders. Sharing a setup, or reproducing someone else's, usually means cloning repositories, copying files by hand and hoping nothing breaks.

## The solution

Risotto is a dotfiles manager that brings those configurations together and makes it easy to discover and share rices with the community.

In practice, it **applies a set of dotfiles to your system in one click**, and every apply can be **rolled back**: if the new look breaks something or you don't like it, you can return to the previous state without worry. That takes the risk out of trying someone else's rice.

## Status

In development. The project website is ready and will get its own domain soon.

## Technical decisions

- **Rust**, for performance, memory safety and a single binary that is easy to distribute.
- **Reversible applies**: every set of dotfiles can be undone, so users can experiment without fear of breaking their system.
