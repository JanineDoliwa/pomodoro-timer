# 06: Chime

**What to build:** Wenn eine **Phase** **expired** ist, erklingt eine **Chime**, auch wenn der Tab im Hintergrund liegt. In Brave kommt sie höchstens 1 Sekunde nach der **End time**. Nach **Pause** oder **Reset** erklingt keine **Chime**, und pro **expired** **Phase** erklingt sie genau einmal. Umsetzung nach ADR 0001.

**Blocked by:** 03 (Pause und Resume), 04 (Reset), 05 (Expired-Übergang)

**Status:** ready-for-agent

- [ ] Die **Chime** ist ein kurzer, von der App selbst erzeugter Ton (Web Audio) mit fester Lautstärke, ohne Audiodatei.
- [ ] Die Audio-Uhr wird im Klick auf **Start** bzw. **Resume** erzeugt oder fortgesetzt (Autoplay-Regel).
- [ ] Bei **Start** und **Resume** wird die **Chime** zur **End time** auf der Audio-Uhr im Voraus eingeplant.
- [ ] Bei **Pause** und **Reset** wird die eingeplante **Chime** gestrichen.
- [ ] Meldet der Kern „**Chime** fällig“ und die vorgeplante **Chime** hat nicht gespielt (z. B. nach dem Ruhezustand), spielt sie sofort.
- [ ] Pro **expired** **Phase** erklingt die **Chime** genau einmal, auch wenn Vorplanung und Ersatz-Timer zusammentreffen.
- [ ] Der Chime-Adapter enthält keine eigenen Entscheidungen. Er führt nur aus, was der Kern meldet, und hat deshalb keine automatischen Tests.
