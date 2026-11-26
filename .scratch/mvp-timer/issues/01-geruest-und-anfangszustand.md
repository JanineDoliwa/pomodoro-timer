# 01: Gerüst und Anfangszustand

**What to build:** Das Projekt lässt sich mit einem Befehl lokal starten. Im Browser zeigt die Seite einen **Focus**, der **ready** ist, mit einer **Remaining time** von 25:00. Der Tab-Titel lautet `Focus ready`. Dahinter steht bereits der Timer-Kern (siehe Spec) mit seinem Anfangszustand, und die ersten automatischen Tests laufen.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] Das Projekt ist mit Vite, TypeScript und Vitest aufgesetzt, ohne UI-Framework.
- [ ] `npm run dev` startet die App lokal, `npm test` führt die Tests aus.
- [ ] Der Timer-Kern hat keine Browser-Abhängigkeiten und liest die Uhrzeit nie selbst.
- [ ] Nach dem Laden ist ein **Focus** **ready** mit der **Remaining time** 25:00.
- [ ] Die Seite zeigt die Art der **Phase** (`Focus`) und groß die **Remaining time** (`25:00`).
- [ ] Der Tab-Titel lautet `Focus ready`.
- [ ] Tests decken den Anfangszustand, das Format `mm:ss` und den Tab-Titel für **ready** (`Focus ready`, `Break ready`) ab.
- [ ] Die Begriffe in Code und Oberfläche folgen `GLOSSARY.md`.
