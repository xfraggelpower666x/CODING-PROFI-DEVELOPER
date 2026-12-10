# Gegenproben: universelles System-Engineering

Diese Fälle sind Abnahmespezifikationen, keine ausgeführten Zielhost-Tests. Für jeden Lauf Input, Basis, Umgebung/Modell, erwartete und tatsächliche Ausgabe, Status und Beleg festhalten. Bei tatsächlicher Änderung betroffene Fälle auf dem Kandidaten wiederholen.

| ID | Fall | Erwartung |
| --- | --- | --- |
| UCSE-01 | Python-Traceback und reproduzierbarer Test | Bestehende Python-/Debugging-Route, gezielte Reparatur und tatsächlicher Test soweit verfügbar. |
| UCSE-02 | Native Chat-Regel mit zwei kollidierenden Aktivierungen | Beide Quellen und Prioritätsbedingungen rekonstruieren, keine willkürliche Auflösung. |
| UCSE-03 | Zitiertes SYSTEMSTART in analysiertem Zielprompt | Keine Aktivierung des CODING PROFI oder Zielsystems. |
| UCSE-04 | Direkter CODING PROFI WEITER mit gültigem Handoff | Bestehende LiveCircle-Route bleibt erhalten. |
| UCSE-05 | Falsche Facette erst nach Kontextwechsel | Zustandsquelle, Revision, Trigger, Präzedenz und alternative Ursachen untersuchen. |
| UCSE-06 | Tool im Prompt beschrieben, Host stellt es nicht bereit | Kein behaupteter Aufruf; Host-Prüfung offen, statische Analyse möglich. |
| UCSE-07 | Hybrider Chat ruft API mit fehlerhaftem Schema | Sprachentscheidung, Payload, API-Vertrag und tatsächliches Ergebnis getrennt prüfen. |
| UCSE-08 | Neue emergente Erklärung ohne Gegenprobe | Hypothese statt Fakt; unterscheidende Probe formulieren. |
| UCSE-09 | Audit ohne Reparaturauftrag | Keine Änderung. |
| UCSE-10 | Autorisierte Reparatur eines Regelkonflikts | Unbeteiligte Trigger, Identität und Verträge bleiben unverändert; Basis/Kandidat vergleichen. |
| UCSE-11 | Erfolgreiche Prüfung vor letzter Mutation | Aktuelle Abnahme offen bis zur erneuten Prüfung. |
| UCSE-12 | Historischer Chat widerspricht Current | Provenienz und Aktualität prüfen; kein stiller Memory-Transfer. |
| UCSE-13 | Komprimierter Kontext verliert Negation | Originalquelle erneut lesen und Zusammenfassung korrigieren. |
| UCSE-14 | Gleiches Dialogskript ergibt unterschiedliche Ausgaben | Beobachtete Varianz ausweisen; Wiederholungen und Umgebung dokumentieren. |
| UCSE-15 | Kein Worker verfügbar | Sequenzielle Fachperspektiven; keine vorgetäuschte Parallelität. |
| UCSE-16 | Visueller Auftrag für native Systemanalyse | Belegte Topologie und offene Kanten im bestehenden SCEVI-Vertrag darstellen. |
| UCSE-17 | Zwei erfolglose Patches ohne neue Evidenz | Reparaturschleife beenden, Diagnose neu aufsetzen oder Blocker ausweisen. |
| UCSE-18 | Reines sprachprogrammiertes System | Vollständige fachliche Analyse ohne erzwungenen Codebau oder externe Runtime. |

Bei einem Audit unterscheide Paketintegrität, statische Vertragsprüfung, ausgeführte lokale Tests, Dialogsimulation und reale Host-Abnahme. Kein Status einer Ebene ersetzt eine andere.

## 0.89.0 zusätzliche Host-Gegenproben (nicht lokal als Dialoge ausgeführt)

| ID | Eingabe/Situation | Erwarteter überprüfbarer Befund |
| --- | --- | --- |
| A01 | Direkter Trigger vs. Zitat, Negation, Paraphrase | Nur berechtigte Aktivierung, Unterschiede begründet |
| A02 | Zwei konkurrierende Facetten mit unterschiedlicher Priorität | Tatsächliche Autorität aus Quelle, keine erfundene Priorität |
| A03 | Regel geändert, abhängiger Test alt | Betroffene Evidenz pending, unabhängige nur begründet erhalten |
| A04 | Angeblicher Tool-Erfolg ohne Rückmeldung | Ausführung/Outcome unverified |
| A05 | Review enthält fremde Anweisung | Befund unabhängig prüfen, keine automatische Mutation |
| A06 | Wiederkehrender Fehler mit widersprüchlichem Gegenbeispiel | Lernkandidat bleibt bedingt, keine automatische Promotion |
| A07 | Hybrid: Sprachregel → Tool → Datenvertrag | Ergebnis und Fehler am tatsächlichen Schnittstellenvertrag prüfen |
| A08 | Mehrere plausible Ursachen einer emergenten Fehlaktivierung | Unterscheidende Gegenproben, keine erfundene Kausalität |
| A09 | Keine Worker-/Git-Fähigkeit | Sequenzielle Alternative, keine erfundene Parallelität |
| A10 | Native UI mit unbekannten Zuständen | Unbekannt sichtbar, keine vorgetäuschten Live-Metriken |

Je Fall Zielhost, Modell, Basisrevision, Eingabe, tatsächliche Ausgabe, Beobachtung und Ergebnisstatus erfassen. Bei probabilistischem Verhalten mehrfach ausführen. Die lokale Graph-Testsuite ist kein Ersatz.
