# 07: Handtest-Abnahme in Brave und Safari

**What to build:** Ich spiele die Prüfliste aus der Spec (Abschnitt „Testing Decisions“, „Prüfliste für den Handtest“) in Brave und Safari durch und bestätige, dass das MVP im echten Einsatz funktioniert: mit Hintergrund-Tab, echter Wartezeit und schlafendem Mac.

**Blocked by:** 06 (Chime)

**Status:** ready-for-human

- [ ] Brave, Schritt 1: Beim Öffnen ist **Focus** **ready** mit 25:00, und der Tab-Titel lautet `Focus ready`.
- [ ] Brave, Schritt 2: Nach 25 Minuten im Hintergrund kommt die **Chime** höchstens 1 Sekunde nach der **End time** (mit Stoppuhr gemessen).
- [ ] Brave, Schritt 3: Bei der Rückkehr ist **Break** **ready**, der Tab-Titel lautet `Break ready`, und die Anzeige stimmt sofort.
- [ ] Brave, Schritt 4: **Pause** friert die **Remaining time** ein, der Tab-Titel beginnt mit `⏸`, und es erklingt keine **Chime**. Nach **Resume** kommt die **Chime** zur neuen **End time**.
- [ ] Brave, Schritt 5: Nach **Reset** während **running** ist die **Phase** **ready** mit voller Dauer, und zur alten **End time** erklingt keine **Chime**.
- [ ] Brave, Schritt 6: Schläft der Mac über die **End time** hinaus, erklingt beim Aufwachen die **Chime** einmal sofort, und die nächste **Phase** ist **ready**.
- [ ] Brave, Schritt 7: Nach dem Neuladen ist **Focus** **ready** mit 25:00.
- [ ] Safari: Die Schritte 1, 3, 4, 5 und 7 funktionieren wie in Brave.
- [ ] Safari: Im Vordergrund erklingt die **Chime** bei **expired**. Im Hintergrund darf sie zu spät kommen, aber die Anzeige stimmt bei der Rückkehr sofort.

## Comments

**Aus dem Review von Ticket 02 (2026-11-27):** Wird die App von Hand ausprobiert, bevor Ticket 05 umgesetzt ist, bleibt eine **Phase** nach ihrer **End time** bei `00:00 · Focus` stehen. Das ist dann kein Fehler, sondern der noch fehlende Übergang zu **expired**.
