# Spec: MVP-Timer

Status: ready-for-agent

## Problem Statement

Ich arbeite am Mac meist in anderen Fenstern und möchte mich in festen Abschnitten konzentrieren, mit regelmäßigen Erholungszeiten dazwischen. Ohne Hilfsmittel verliere ich das Zeitgefühl: Ich arbeite zu lange am Stück oder vergesse, nach einer Erholung wieder anzufangen. Ein Timer, der nur funktioniert, solange sein Tab sichtbar ist, nützt mir nichts, weil der Tab fast immer im Hintergrund liegt.

## Solution

Eine kleine Web-App, die lokal im Browser läuft und zwischen einem **Focus** von 25 Minuten und einem **Break** von 5 Minuten wechselt. Ich steuere sie mit **Start**, **Pause**, **Resume** und **Reset**. Wenn eine **Phase** **expired** ist, erklingt eine **Chime**, auch wenn der Tab im Hintergrund liegt, und die nächste **Phase** ist **ready**, startet aber erst, wenn ich **Start** klicke. Die **Remaining time** steht groß auf der Seite und im Tab-Titel, sodass ich sie auch sehe, ohne den Tab zu öffnen.

In Brave kommt die **Chime** höchstens 1 Sekunde nach der **End time**. In Safari funktioniert die App ebenfalls, aber ohne diese Garantie (siehe ADR 0001).

## User Stories

1. Als Nutzer:in möchte ich, dass beim Öffnen der App ein **Focus** **ready** mit 25:00 bereitsteht, damit ich mit einem Klick loslegen kann.
2. Als Nutzer:in möchte ich eine **ready** **Phase** mit **Start** beginnen, damit ihre **Remaining time** abnimmt.
3. Als Nutzer:in möchte ich die **Remaining time** groß als `mm:ss` sehen, damit ich sie mit einem Blick ablesen kann.
4. Als Nutzer:in möchte ich sehen, ob die aktuelle **Phase** ein **Focus** oder ein **Break** ist, damit ich weiß, ob ich arbeiten oder mich erholen soll.
5. Als Nutzer:in möchte ich eine **running** **Phase** mit **Pause** einfrieren, damit eine Unterbrechung nicht von meinem **Focus** oder **Break** abgeht.
6. Als Nutzer:in möchte ich, dass die **Remaining time** einer **paused** **Phase** eingefroren bleibt, solange sie **paused** ist, damit ich genau dort weitermache, wo ich aufgehört habe.
7. Als Nutzer:in möchte ich eine **paused** **Phase** mit **Resume** fortsetzen, damit sie mit der eingefrorenen **Remaining time** weiterläuft.
8. Als Nutzer:in möchte ich die aktuelle **Phase** mit **Reset** zurücksetzen, damit sie wieder ihre volle Dauer hat und **ready** ist.
9. Als Nutzer:in möchte ich, dass **Reset** die Art der **Phase** beibehält (ein **Break** bleibt ein **Break**), damit ein Zurücksetzen nie vor- oder zurückspringt.
10. Als Nutzer:in möchte ich **Reset** nutzen können, egal ob die **Phase** **running**, **paused** oder **ready** ist, damit ich nicht erst **Pause** drücken muss.
11. Als Nutzer:in möchte ich nur die Knöpfe angeboten bekommen, die im aktuellen Zustand sinnvoll sind, damit ich keine sinnlosen Aktionen auslösen kann (zum Beispiel **Resume** bei einer **ready** **Phase**).
12. Als Nutzer:in möchte ich eine **Chime** hören, wenn eine **Phase** **expired** ist, damit ich es merke, während ich in anderen Fenstern arbeite.
13. Als Nutzer:in möchte ich, dass die **Chime** in Brave höchstens 1 Sekunde nach der **End time** erklingt, auch wenn der Tab die ganze Zeit im Hintergrund lag, damit ich mich darauf verlassen kann.
14. Als Nutzer:in möchte ich, dass nach einem **expired** **Focus** ein **Break** **ready** ist, damit der Ablauf weitergeht.
15. Als Nutzer:in möchte ich, dass nach einem **expired** **Break** ein **Focus** **ready** ist, damit der Ablauf weitergeht.
16. Als Nutzer:in möchte ich, dass die nächste **Phase** nicht von selbst startet, damit kein **Break** unbemerkt verstreicht und kein **Focus** beginnt, während ich nicht da bin.
17. Als Nutzer:in möchte ich, dass der Tab-Titel bei einer **running** **Phase** `12:34 · Focus` (bzw. `· Break`) zeigt, damit ich die **Remaining time** in der Tab-Leiste sehe.
18. Als Nutzer:in möchte ich, dass der Tab-Titel bei einer **paused** **Phase** `⏸ 12:34 · Focus` (bzw. `· Break`) zeigt, damit ich einen eingefrorenen Timer von einem laufenden unterscheiden kann.
19. Als Nutzer:in möchte ich, dass der Tab-Titel bei einer **ready** **Phase** `Focus ready` bzw. `Break ready` zeigt, damit ich weiß, welche **Phase** auf meinen **Start** wartet.
20. Als Nutzer:in möchte ich, dass Anzeige und Tab-Titel sofort stimmen, wenn ich zum Tab zurückkehre, damit ich nie eine veraltete **Remaining time** sehe, die erst aufholen muss.
21. Als Nutzer:in möchte ich, dass die **Remaining time** genau bleibt, auch wenn der Browser den Tab im Hintergrund drosselt, damit ein **Focus** wirklich 25 Minuten dauert.
22. Als Nutzer:in möchte ich, dass eine **running** **Phase**, deren **End time** während des Ruhezustands meines Mac verstrichen ist, beim Aufwachen **expired** ist und die **Chime** sofort einmal erklingt, damit die echte Uhrzeit zählt.
23. Als Nutzer:in möchte ich, dass eine **Phase** weiterhin **running** ist und die richtige **Remaining time** zeigt, wenn mein Mac vor der **End time** aufwacht, damit der Ruhezustand den Timer nicht verfälscht.
24. Als Nutzer:in möchte ich, dass die **Chime** pro **expired** **Phase** genau einmal erklingt, damit ich nicht durch Wiederholungen erschrecke.
25. Als Nutzer:in möchte ich, dass bei einer **paused** **Phase** keine **Chime** erklingt, damit **Pause** den Timer wirklich still macht.
26. Als Nutzer:in möchte ich, dass nach einem **Reset** keine **Chime** erklingt, damit eine zurückgesetzte **Phase** nicht zu ihrer alten **End time** einen verirrten Ton erzeugt.
27. Als Nutzer:in möchte ich, dass die **Chime** ein kurzer, von der App selbst erzeugter Ton mit fester Lautstärke ist, damit weder Audiodatei noch Einstellungen nötig sind.
28. Als Nutzer:in möchte ich, dass nach dem Neuladen der Seite ein **Focus** **ready** ist, damit das Verhalten vorhersehbar bleibt (es wird nichts gespeichert).
29. Als Nutzer:in möchte ich die App auch in Safari nutzen können, damit ich sie in meinem anderen Hauptbrowser verwenden kann, wobei die **Chime** dort im Hintergrund zu spät kommen darf.
30. Als Nutzer:in möchte ich die App lokal mit einem einzigen Befehl starten und über ein Lesezeichen öffnen, damit kein Hosting nötig ist.
31. Als Nutzer:in möchte ich, dass die Beschriftungen der Oberfläche die Begriffe aus dem Glossar verwenden (**Focus**, **Break**, **Start**, **Pause**, **Resume**, **Reset**), damit App, Code und Dokumentation dieselbe Sprache sprechen.

## Implementation Decisions

- **Technik**: Vite, TypeScript, Vitest, ohne UI-Framework. Die App läuft lokal über den Vite-Entwicklungsserver, ohne Hosting.
- **Sprache**: Begriffe, Code und Oberfläche sind englisch und folgen `GLOSSARY.md`. Erklärungen, Spec, Tickets und ADRs sind deutsch.
- **Timer-Kern** (die einzige Test-Nahtstelle): ein Modul ohne Browser-Abhängigkeiten. Es kennt die aktuelle **Phase** (**Focus** oder **Break**) und ihren Zustand (**ready**, **running**, **paused**). **Expired** ist ein Übergang, kein dauerhafter Zustand: Wird eine **Phase** **expired**, ist sofort die nächste **Phase** **ready**, und der Kern meldet, dass eine **Chime** fällig ist.
  - Der Kern liest die Uhrzeit nie selbst. Jede Operation, die Zeit braucht, bekommt die aktuelle Wanduhrzeit übergeben.
  - Operationen: **Start**, **Pause**, **Resume**, **Reset** und eine Prüfung „ist die **End time** erreicht?“, die einen Übergang zu **expired** auslöst und ihn meldet.
  - Abfragen: Art der **Phase**, Zustand, **Remaining time**, **End time** (nur bei **running**), die **Remaining time** als `mm:ss` und der Tab-Titel.
  - Bei **Start** und **Resume** gilt **End time** = jetzt + **Remaining time**. Bei **running** gilt **Remaining time** = **End time** − jetzt, nie unter null. Bei **Pause** wird die **Remaining time** eingefroren und die **End time** verworfen.
  - Aktionen, die im aktuellen Zustand keinen Sinn ergeben, ändern nichts.
  - Die Anzeige rundet die **Remaining time** auf volle Sekunden auf, damit 0:00 erst bei **expired** erscheint.
- **Dauern**: **Focus** 25 Minuten, **Break** 5 Minuten, fest im Code, ohne Einstellungen.
- **Tab-Titel**: running `mm:ss · Focus` bzw. `mm:ss · Break`, paused `⏸ mm:ss · Focus` bzw. `⏸ mm:ss · Break`, ready `Focus ready` bzw. `Break ready`.
- **Chime-Adapter**: plant die **Chime** auf der Audio-Uhr des Browsers (Web Audio) zur **End time** im Voraus ein. Er erzeugt einen kurzen Ton selbst, ohne Audiodatei, mit fester Lautstärke. Die Audio-Uhr wird im Klick auf **Start** bzw. **Resume** erzeugt oder fortgesetzt (Autoplay-Regel). Bei **Pause** und **Reset** wird die eingeplante **Chime** gestrichen, bei **Resume** neu eingeplant. Siehe ADR 0001.
- **Ersatz-Timer**: ein einzelner, nicht verketteter Timer zur **End time**. Er stößt die Prüfung im Kern an. Meldet der Kern **expired** und hat die vorgeplante **Chime** nicht gespielt (zum Beispiel nach dem Ruhezustand, weil die Audio-Uhr stand), spielt der Adapter sie sofort. Die **Chime** darf pro **expired** **Phase** genau einmal erklingen.
- **Anzeige-Takt**: Ein Takt aktualisiert die Seite und den Tab-Titel nur zur Darstellung. Er liest immer aus dem Kern, darf also gedrosselt werden, ohne dass die Zeit falsch wird. Beim Zurückkehren zum Tab (Sichtbarkeitswechsel, Fokus, `pageshow`) wird sofort neu berechnet und die Prüfung angestoßen.
- **Oberfläche**: eine Seite mit Art der **Phase**, großer **Remaining time** und den Knöpfen **Start**, **Pause**/**Resume** und **Reset**. Es werden nur die Knöpfe angeboten, die im aktuellen Zustand sinnvoll sind.
- **Persistenz**: keine. Nach dem Neuladen ist ein **Focus** **ready**.

## Testing Decisions

- **Was ein guter Test ist**: Er prüft äußeres Verhalten über die öffentliche Schnittstelle des Timer-Kerns, also Aktionen und Abfragen mit übergebenen Uhrzeiten. Er prüft keine internen Felder und keine Bauweise. Tests arbeiten mit erfundenen Uhrzeiten („25 Minuten später“, „40 Minuten Ruhezustand“), nicht mit echtem Warten oder gefälschten Browser-Timern.
- **Getestetes Modul**: nur der Timer-Kern, mit Vitest. Abzudecken sind mindestens:
  - der Anfangszustand (**Focus** **ready**, 25:00)
  - **Start**, **Pause**, **Resume** und **Reset** in jedem Zustand, einschließlich der Aktionen, die nichts ändern dürfen
  - die **Remaining time** bei **running** und bei **paused** über eine lange Zeit
  - der Übergang **Focus** → **Break** → **Focus**, ohne automatischen **Start**
  - genau eine Meldung „**Chime** fällig“ pro **expired** **Phase**, auch wenn die Prüfung mehrfach angestoßen wird
  - eine Uhrzeit weit nach der **End time** (Ruhezustand)
  - **Reset** auf einem **Break**, der ein **Break** bleibt
  - das Format `mm:ss` mit Aufrunden und alle sechs Varianten des Tab-Titels
- **Ohne automatische Tests**: der Chime-Adapter, der Ersatz-Timer und die Oberfläche. Sie enthalten keine eigenen Entscheidungen. Echtes Audio und echte Hintergrund-Drosselung kommen in einer Testumgebung nicht vor.
- **Vorhandene Tests als Vorbild**: keine, das Repo enthält noch keinen Code. Die Tests des Timer-Kerns werden das Vorbild für spätere Features.
- **Prüfliste für den Handtest**:
  - **Brave** (Zielbrowser, 1-Sekunden-Garantie):
    1. Seite öffnen: **Focus** **ready**, 25:00, Tab-Titel `Focus ready`.
    2. **Start**, dann in ein anderes Fenster wechseln und den Tab die vollen 25 Minuten im Hintergrund lassen. Die **Chime** kommt höchstens 1 Sekunde nach der **End time** (mit einer Stoppuhr prüfen).
    3. Zum Tab zurückkehren: Es ist ein **Break** **ready**, der Tab-Titel lautet `Break ready`, und die Anzeige stimmt sofort.
    4. **Start** des **Break**, nach 2 Minuten **Pause**, 3 Minuten warten: Die **Remaining time** hat sich nicht verändert, der Tab-Titel beginnt mit `⏸`, und es erklingt keine **Chime**. Danach **Resume**: Die **Chime** kommt zur neuen **End time**.
    5. **Reset** während **running**: Die **Phase** ist wieder **ready** mit voller Dauer, und zur alten **End time** erklingt keine **Chime**.
    6. **Start**, dann den Mac über die **End time** hinaus schlafen lassen: Beim Aufwachen erklingt die **Chime** einmal sofort, und die nächste **Phase** ist **ready**.
    7. Die Seite neu laden: Ein **Focus** ist **ready** mit 25:00.
  - **Safari** (Best Effort): Schritte 1, 3, 4, 5 und 7 wie in Brave; sie müssen funktionieren. Schritt 2 mit einer kurzen Wartezeit im Vordergrund: Die **Chime** erklingt. Im Hintergrund darf die **Chime** zu spät kommen, die Anzeige muss beim Zurückkehren trotzdem sofort stimmen.

## Out of Scope

- die lange **Break** nach mehreren **Focus**-Phasen
- einstellbare Dauern und überhaupt eine Einstellungsseite
- Überspringen einer **Phase**
- automatischer **Start** der nächsten **Phase**
- System-Benachrichtigungen (Notification API)
- ein Zähler erledigter **Focus**-Phasen sowie Statistiken
- Aufgaben, die mit einem **Focus** verknüpft werden
- Persistenz jeder Art (auch `localStorage`)
- Auswahl oder Lautstärke der **Chime**, Audiodateien
- die 1-Sekunden-Garantie in Safari, Unterstützung anderer Browser und Mobilgeräte
- Hosting und Veröffentlichung im Internet

## Further Notes

- Die Gründe für die End-time-Berechnung, die vorgeplante **Chime** und Brave als Zielbrowser stehen in `docs/adr/0001-genauer-timer-im-hintergrund.md`.
- Die Begriffe stehen in `GLOSSARY.md`. Neue Begriffe aus der Umsetzung gehören dort hinein, bevor sie im Code auftauchen.
- Die Erweiterungen unter „Out of Scope“ sind Kandidaten für spätere, eigene Features.
