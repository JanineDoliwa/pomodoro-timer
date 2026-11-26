# 03: Pause und Resume

**What to build:** Ich kann eine **running** **Phase** mit **Pause** einfrieren und mit **Resume** an derselben Stelle weiterlaufen lassen. Solange sie **paused** ist, bleibt die **Remaining time** gleich, auch über lange Zeit. Der Tab-Titel zeigt den Zustand mit `⏸` an. Es sind jeweils nur die Knöpfe sichtbar, die im aktuellen Zustand sinnvoll sind.

**Blocked by:** 02 (Start und Countdown)

**Status:** ready-for-agent

- [ ] **Pause** ist nur bei **running** verfügbar und macht die **Phase** **paused**. Die **Remaining time** wird eingefroren, die **End time** verworfen.
- [ ] **Resume** ist nur bei **paused** verfügbar, macht die **Phase** **running** und setzt die **End time** auf jetzt + eingefrorene **Remaining time**.
- [ ] Der Tab-Titel lautet bei **paused** `⏸ mm:ss · Focus` bzw. `⏸ mm:ss · Break`.
- [ ] Die Oberfläche zeigt je nach Zustand nur die passenden Knöpfe: bei **ready** **Start**, bei **running** **Pause**, bei **paused** **Resume**.
- [ ] Tests prüfen, dass die **Remaining time** bei **paused** auch nach einer Stunde unverändert ist und nach **Resume** korrekt weiter abnimmt.
- [ ] Tests prüfen, dass **Pause** bei **ready** oder **paused** und **Resume** bei **ready** oder **running** nichts ändern.
- [ ] Tests decken die Tab-Titel für **paused** ab.
