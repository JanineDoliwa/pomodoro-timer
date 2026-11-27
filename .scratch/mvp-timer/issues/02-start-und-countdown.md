# 02: Start und Countdown

**What to build:** Ein Klick auf **Start** macht die **ready** **Phase** **running**. Die **Remaining time** auf der Seite und im Tab-Titel nimmt sichtbar ab. Sie stimmt auch dann, wenn der Tab im Hintergrund lag, und ist bei der Rückkehr zum Tab sofort richtig. Die Zeit wird immer als „**End time** minus jetzt“ berechnet, nie heruntergezählt (ADR 0001).

**Blocked by:** 01 (Gerüst und Anfangszustand)

**Status:** ready-for-agent

- [ ] **Start** ist nur bei einer **ready** **Phase** verfügbar und macht sie **running**.
- [ ] Bei **Start** setzt der Kern die **End time** auf jetzt + **Remaining time**.
- [ ] Bei **running** ergibt sich die **Remaining time** aus **End time** − jetzt, nie unter null.
- [ ] Die Anzeige rundet auf volle Sekunden auf: Direkt nach **Start** steht dort 25:00, eine Sekunde später 24:59.
- [ ] Der Tab-Titel lautet bei **running** `mm:ss · Focus` bzw. `mm:ss · Break`.
- [ ] Ein Anzeige-Takt aktualisiert Seite und Tab-Titel nur zur Darstellung und liest immer aus dem Kern.
- [ ] Bei Sichtbarkeitswechsel, Fokus und `pageshow` wird die Anzeige sofort neu berechnet.
- [ ] Tests prüfen mit übergebenen Uhrzeiten die **Remaining time** nach **Start**, nach Sekunden, nach Minuten und kurz vor der **End time**. Sie prüfen auch, dass **Start** bei einer **running** **Phase** nichts ändert.

## Comments

**Aus dem Review von Ticket 01 (2026-11-27):** In `createTimer()` (`src/timer.ts`) sind `phase` und `state` derzeit feste Werte im zurückgegebenen Objekt. Sobald **Start** den Zustand ändert, müssen sie zu Gettern (oder Abfrage-Methoden) werden, sonst liefern sie veraltete Werte. Außerdem akzeptiert `tabTitle` vorerst nur `state: "ready"` und muss hier um **running** erweitert werden.
