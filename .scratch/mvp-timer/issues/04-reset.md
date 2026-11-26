# 04: Reset

**What to build:** Mit **Reset** setze ich die aktuelle **Phase** jederzeit auf ihre volle Dauer zurück. Sie ist danach **ready** und wartet auf **Start**. Die Art der **Phase** bleibt dabei gleich: Ein **Break** bleibt ein **Break**.

**Blocked by:** 03 (Pause und Resume)

**Status:** ready-for-agent

- [ ] **Reset** ist bei **running**, **paused** und **ready** verfügbar.
- [ ] Nach **Reset** ist die **Phase** **ready** mit voller Dauer (**Focus** 25:00, **Break** 5:00), und eine vorhandene **End time** ist verworfen.
- [ ] **Reset** wechselt nie die Art der **Phase**.
- [ ] Nach **Reset** lautet der Tab-Titel `Focus ready` bzw. `Break ready`.
- [ ] Tests prüfen **Reset** aus **running**, **paused** und **ready**, jeweils für **Focus** und **Break**.
