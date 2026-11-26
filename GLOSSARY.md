# Pomodoro-Timer

Eine persönliche Web-App, die konzentriertes Arbeiten nach der Pomodoro-Methode in abwechselnde Zeitabschnitte gliedert.

Die Begriffe sind englisch und werden genau so in Code und Oberfläche verwendet; die Erklärungen sind deutsch.

## Language

### Zeitabschnitte

**Phase**:
Ein zeitlich begrenzter Abschnitt mit fester Dauer; entweder ein **Focus** oder ein **Break**.
_Avoid_: Session, Interval, Block

**Focus**:
Eine **Phase** konzentrierter Arbeit von 25 Minuten.
_Avoid_: Pomodoro, Work, Work session, Fokusphase

**Break**:
Eine **Phase** der Erholung von 5 Minuten, die auf einen **Focus** folgt.
_Avoid_: Pause (das ist die Aktion **Pause**), Rest

### Zeit

**Remaining time**:
Die Zeit, die einer **Phase** noch bleibt; bei **running** ergibt sie sich aus der **End time**, bei **paused** ist sie eingefroren.
_Avoid_: Restzeit, time left, countdown

**End time**:
Der Uhrzeitpunkt, an dem eine **running** **Phase** **expired** wird; nur eine **running** **Phase** hat eine.
_Avoid_: Endzeit, deadline, target time

### Zustände einer Phase

**Ready**:
Eine **Phase** mit voller Dauer, die noch nicht gestartet wurde und auf **Start** wartet.
_Avoid_: idle, waiting

**Running**:
Eine gestartete **Phase**, deren **Remaining time** abnimmt.
_Avoid_: active, ticking

**Paused**:
Eine gestartete **Phase**, deren **Remaining time** eingefroren ist, bis sie mit **Resume** weiterläuft.
_Avoid_: stopped, on hold

### Übergang

**Expired**:
Der Übergang einer **running** **Phase**, deren **Remaining time** null erreicht; die **Chime** erklingt, und sofort ist die nächste **Phase** **ready**. Kein Zustand, in dem eine **Phase** verweilt.
_Avoid_: finished, done, completed

### Aktionen

**Start**:
Macht eine **ready** **Phase** **running**.
_Avoid_: Begin, Play

**Pause**:
Friert eine **running** **Phase** ein, sodass sie **paused** ist.
_Avoid_: Stop, Hold

**Resume**:
Lässt eine **paused** **Phase** mit ihrer eingefrorenen **Remaining time** weiterlaufen.
_Avoid_: Continue, Unpause

**Reset**:
Setzt die aktuelle **Phase** auf ihre volle Dauer zurück und macht sie **ready**, ohne die Art der **Phase** zu wechseln.
_Avoid_: Restart, Clear

### Signal

**Chime**:
Der kurze Ton, der erklingt, wenn eine **Phase** **expired** wird.
_Avoid_: Ton, Alarm, Beep, Sound, Signal
