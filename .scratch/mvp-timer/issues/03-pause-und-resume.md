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

## Comments

**Aus dem Review von Ticket 02 (2026-11-27):** In `src/timer.ts` wird an drei Stellen unterschiedlich geprüft, ob die **Phase** **running** ist: in `remainingTime` über `endTime === undefined`, in der Methode `tabTitle` über `state`, und in der freien Funktion `tabTitle` über `input.state`. `state` und `endTime` sind damit zwei Quellen für dieselbe Information. Außerdem übergibt die Methode `tabTitle` im `else`-Zweig fest `state: "ready"`, sodass eine **paused** **Phase** fälschlich `Focus ready` zeigen würde. Vorschlag: nur nach `state` verzweigen (oder einen Union-Typ wie `{ state: "running", endTime }` nutzen) und den Tab-Titel an einer einzigen Stelle aus `state` bauen.

**Kleinere Hinweise aus dem Review von Ticket 02 (2026-11-27), bei Gelegenheit aufräumen:** `formatRemainingTime` (freie Funktion) und `formattedRemainingTime` (Methode) sind leicht zu verwechseln. Uhrzeiten (`now`, `endTime`) und Dauern (**Remaining time**) sind beide einfach `number`; getrennte Typ-Aliase würden das klären. `DISPLAY_TICK_MS` in `src/main.ts` erinnert an „ticking“, das das Glossar für **Running** ausschließt; `DISPLAY_REFRESH_MS` wäre eindeutiger.
