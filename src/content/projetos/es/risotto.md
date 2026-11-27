---
titulo: Risotto
resumo: "Gestor de dotfiles open source para Linux, hecho en Rust, para encontrar y compartir ricings con la comunidad."
stack: ["Rust", "Linux", "Open source"]
repo: "https://github.com/alpakaless/risotto"
destaque: true
ordem: 1
status: em-andamento
---

## El problema

Quien personaliza su propio Linux (el famoso *ricing*) termina con configuraciones repartidas en decenas de archivos y carpetas. Compartir un setup, o reproducir el de otra persona, suele significar clonar repositorios, copiar archivos a mano y esperar que nada se rompa.

## La solución

Risotto es un gestor de dotfiles que centraliza esas configuraciones y facilita encontrar y compartir ricings con la comunidad.

En la práctica, **aplica un conjunto de dotfiles en el sistema con un clic**, y cada aplicación se puede **revertir**: si el nuevo aspecto rompe algo o no te gusta, puedes volver al estado anterior sin miedo. Así se elimina el riesgo de probar el ricing de otra persona.

## Estado

En desarrollo. El sitio del proyecto ya está listo y pronto tendrá dominio propio.

## Decisiones técnicas

- **Rust**, por el rendimiento, la seguridad de memoria y por generar un único binario, fácil de distribuir.
- **Aplicación reversible**: cada conjunto de dotfiles aplicado se puede deshacer, para experimentar sin miedo a romper el sistema.
