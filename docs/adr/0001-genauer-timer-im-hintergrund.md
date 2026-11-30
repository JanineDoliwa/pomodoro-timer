# Genauer Timer im Hintergrund-Tab

Der Tab liegt meist im Hintergrund, die **Chime** am Ende einer **Phase** darf aber höchstens 1 Sekunde zu spät kommen. Browser drosseln Timer in Hintergrund-Tabs: Chromium prüft verkettete Timer nach 5 Minuten im Hintergrund nur noch einmal pro Minute. Deshalb zählt die App nicht im Sekundentakt herunter. Stattdessen merkt sie sich bei **Start** und **Resume** die **End time**, berechnet die **Remaining time** immer als „**End time** minus jetzt“ und plant die **Chime** im Voraus auf der Audio-Uhr des Browsers (Web Audio) ein, die auch im Hintergrund genau läuft.

## Consequences

- Ein einzelner, nicht verketteter Ersatz-Timer prüft zur **End time**, ob die **Chime** gespielt hat. Im Ruhezustand des Mac steht die Audio-Uhr still, die Wanduhr läuft aber weiter. Ist die **End time** beim Aufwachen schon vorbei, gilt die **Phase** als **expired** und die **Chime** spielt sofort einmal. Feuert der Ersatz-Timer einen Moment vor der **End time** (Timer sind nicht exakt), wird er einmal für den Rest neu gesetzt. Sonst ginge die Prüfung im gedrosselten Hintergrund-Tab bis zum nächsten Anzeige-Takt verloren, also bis zu einer Minute. Ein regelmäßiger Takt entsteht dadurch nicht.
- Bei **Pause** wird die eingeplante **Chime** gestrichen, bei **Resume** mit der neuen **End time** neu eingeplant.
- Die **Chime** darf erst nach einer Aktion des Nutzers erklingen (Autoplay-Regel). Die Audio-Uhr wird deshalb im Klick auf **Start** gestartet oder fortgesetzt.
- Der Chime-Adapter (`src/chime.ts`) trifft genau eine eigene Entscheidung: Meldet der Kern „**Chime** fällig“, prüft er, ob die eingeplante **Chime** auf der Audio-Uhr schon begonnen hat. Hat sie begonnen, spielt er keine zweite, sonst spielt er sie sofort. Weil der Adapter am Browser hängt, hat diese Prüfung keine automatischen Tests.
- Audio-Uhr und Wanduhr können um einige Millisekunden auseinanderliegen. Klickt man genau zur **End time** auf **Pause** oder **Reset**, kann das eine gerade beginnende **Chime** abschneiden. Das bleibt bewusst so, weil das Zeitfenster nur Millisekunden groß ist.
- Zielbrowser ist **Brave** (Chromium), dort gilt die 1-Sekunden-Garantie. **Safari** ist Best Effort: Es gibt Fehlerberichte, dass Safari Audio in Hintergrund-Tabs unterbricht, und kein dokumentiertes Verhalten, auf das man sich verlassen könnte.

## Considered Options

- **Sekundentakt mit `setInterval`**: verworfen, weil er im Hintergrund auf einen Takt pro Minute gedrosselt wird.
- **Timer in einem Web Worker**: verworfen; dass Worker die Drosselung umgehen, ist nicht dokumentiert, und Safari drosselt sie trotzdem.
- **System-Benachrichtigungen schon im MVP**: auf ein späteres Feature verschoben, um das MVP klein zu halten.
