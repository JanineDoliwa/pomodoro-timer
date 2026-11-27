# 05: Expired-Übergang (noch ohne Ton)

**What to build:** Wenn die **End time** einer **running** **Phase** erreicht ist, ist sie **expired**: Nach einem **Focus** ist ein **Break** **ready**, nach einem **Break** ein **Focus**. Die nächste **Phase** startet nicht von selbst. Das klappt auch, wenn der Tab im Hintergrund liegt oder der Mac über die **End time** hinaus geschlafen hat. In diesem Ticket erklingt noch keine **Chime**, aber der Kern meldet bereits, wann sie fällig ist.

**Blocked by:** 02 (Start und Countdown)

**Status:** ready-for-agent

- [ ] Der Kern bietet eine Prüfung „ist die **End time** erreicht?“ an, die mit der übergebenen Uhrzeit den Übergang zu **expired** auslöst.
- [ ] Nach **expired** ist sofort die nächste **Phase** **ready** mit voller Dauer. **Expired** ist kein Zustand, in dem die App stehen bleibt.
- [ ] Der Kern meldet pro **expired** **Phase** genau einmal „**Chime** fällig“, auch wenn die Prüfung mehrfach angestoßen wird.
- [ ] Ein einzelner, nicht verketteter Ersatz-Timer zur **End time** stößt die Prüfung an. Auch der Anzeige-Takt und die Rückkehr zum Tab stoßen sie an.
- [ ] Liegt die übergebene Uhrzeit weit nach der **End time** (Ruhezustand), wird die **Phase** trotzdem genau einmal **expired**.
- [ ] Bei **paused** und **ready** löst die Prüfung keinen Übergang aus.
- [ ] Tests prüfen Focus → Break → Focus, das Fehlen eines automatischen **Start**, die einmalige Meldung und den Fall „40 Minuten Ruhezustand“.

## Comments

**Aus dem Review von Ticket 01 (2026-11-27):** Der Tab-Titel `Break ready` wird in `src/timer.test.ts` bisher nur über die freie Funktion `tabTitle(...)` geprüft, weil der Timer noch keinen **Break** erreichen konnte. Sobald der Übergang **Focus** → **Break** existiert, sollte `Break ready` über die öffentliche Schnittstelle des Timers getestet werden (nach **expired** eines **Focus**), wie es die Spec unter „Was ein guter Test ist“ verlangt.

**Aus dem Review von Ticket 02 (2026-11-27):** Bis dieses Ticket umgesetzt ist, bleibt eine **Phase** nach ihrer **End time** **running** und zeigt `00:00 · Focus` an. Das ist bis dahin gewollt („nie unter null“), der Übergang zu **expired** kommt erst hier.

**Aus dem Review von Ticket 02 (2026-11-27), Ergänzung zum Kommentar oben:** Auch der Tab-Titel eines **running** **Break** (`mm:ss · Break`) wird bisher nur über die freie Funktion `tabTitle(...)` geprüft. Sobald ein **Break** erreichbar ist, sollte er ebenfalls über die öffentliche Schnittstelle des Timers getestet werden (nach **expired** eines **Focus** und **Start** des **Break**).
