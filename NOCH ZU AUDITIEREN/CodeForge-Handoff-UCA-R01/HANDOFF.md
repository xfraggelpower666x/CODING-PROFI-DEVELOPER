# Technisches Handoff · Universal Code Agent

## 1. Funktionsweise von CodeForge

CodeForge liest zuerst den aktuellen Repository-Stand. Zu einer betroffenen Datei bestimmt es Zweck, Herkunft, Aufrufer, Abhängigkeiten und das Verhalten, das erhalten werden muss. Daraus entsteht eine Impact-Map. Die Änderung wird klein gehalten und auf drei Ebenen geprüft: **Struktur** (Build, Schema und Referenzen), **Verhalten** (Aufrufer, Daten und Seiteneffekte) sowie **Wiederaufnahme** (frischer Start, Rückkehranker und Recovery). Bei veröffentlichter Arbeit schließt ein direkter Readback am Ziel-Commit den Vorgang ab.

SuperCodeForge ergänzt das Muster um eine autorisierte Provider-Grenze. Der sichtbare Originalpfad ist Host-Einstieg → Executor → GitHub-Binding → Read-only-Adapter. Der Aufrufer liefert ein erlaubtes GitHub-Handle. Vor dem Aufruf prüft der Adapter Operation, Herkunft, Aufrufer, Repository, Pfad und unveränderlichen Commit. Nach dem Aufruf prüft er die erwartete Blob-SHA. Der Originaladapter liefert weiterhin `host_verified=false`. Der gelesene Source-State weist echte Native-/ALIVE-Host-Ausführung weiterhin als offen aus. Der Transfer in UCA ist eine eigene Implementierung unter UCA-Authority.

## 2. Codebau im Agenten

| Fähigkeit | Konkrete Übernahme | Abnahme |
|---|---|---|
| Bestandsaufnahme | Projektwurzel, Git-Stand, AGENTS.md, Manifest, Lockfiles, Einstiegspunkte, Testbefehle und bestehende Änderungen erfassen. UCA R01–R04 aus echten Quellen bestimmen und erhalten. | Bericht nennt Basis-Commit, Arbeitsbereich, betroffene Pfade und offene Annahmen. |
| Source- und Architekturgraph | Knoten für Module, Symbole, Tests, Routen, Events und Konfiguration. Typisierte Kanten für Import, Aufruf, HTTP, Publish/Subscribe, Bridge und Konfiguration. Beleg je Kante mit Pfad, Fundstelle und Auflösungsstatus. | Mehrdeutige, dynamische und unaufgelöste Referenzen bleiben sichtbar. |
| Sprachadapter | Python mit AST und Paketauflösung, HTML mit DOM-Parser und Asset-/Form-Bezügen, JS/TS mit Projektkonfiguration und Compiler-Symbolauflösung, Java mit vorhandener Build-/Parser-Integration und Klassensymbolen. | Normale Entry Points, Aliase, Modulgrenzen, Altbestände und Fehlereingaben mit Fixtures abdecken. Bestehende Parser wiederverwenden. |
| Linguistische Programmierung | Nutzertext in strukturierte Anforderungen übersetzen. Ziel, Akteur, Eingaben, Ausgaben, Grenzen und Akzeptanzfälle extrahieren. Jede Annahme mit Herkunft und Status versehen. | Anforderungen sind bis zu Patch und Tests rückverfolgbar. Korrektur einer Anforderung invalidiert nur abhängige Ergebnisse. |
| Kausale Impact-Analyse | Vom geänderten Symbol aus Aufrufer, Schnittstellen, Datenformate, Konfiguration und Tests verfolgen. Bei plausiblen Alternativen gezielt Gegenbeispiele prüfen. | Jede wesentliche Folgewirkung hat einen Quellbeleg, einen Test oder eine offene Hypothese. |
| Patch und Recovery | Fehler am normalen Einstieg erfassen, kleinsten konsistenten Patch erstellen und mit einem Regressionstest belegen. Basis-Commit und betroffene Blobs sichern. Bei größeren Migrationen eine dem Risiko angemessene Recovery-Referenz dokumentieren. | Diff enthält nur den vereinbarten Scope. Ursprüngliches Verhalten ist am Recovery-Punkt rekonstruierbar. |
| Verifikation | Relevante Tests, Build und Review ausführen. Berichte halten Befehl, Exitcode, Umgebung, Commit und Ergebnis fest. CI-Evidenz am selben Commit prüfen. | Jeder PASS gehört zu einem beobachteten Ergebnis. Lokale Tests, CI, Remote-Readback und echter Host-Aufruf haben eigene Status. |
| Provider | Eigene Capability-ID, expliziter Aufrufer, erlaubte Operation, Zielscope, erwarteter Commit und Blob. Freigegebene Handles vom Host injizieren. Deny-/Pending-Pfade prüfen. | Ablehnung vor Provider-Aufruf bei falschem Scope. Ein fehlendes Handle führt zu PENDING. |
| Ausgabe | Diff, Tests, Änderungsnotizen, Recovery-Referenz und Rückkehranker. ZIP nur wenn verlangt, dann Archivinhalt gegen Manifest prüfen und Testentpackung ausführen. | Ein zweiter Lauf kann den Stand anhand von SHA, Pfaden und offenen Fällen reproduzieren. |

## 3. Parallel Deployment und Unterbrechung

Der Aufgabenplan ist ein DAG. Jeder Strang hat **Scope, Abhängigkeiten, Schreibziele, Nachweis und Rückkehranker**. Bis zu sechs Arbeitsbereiche sind ein sinnvoller Start: Bestandsaufnahme, Graph, Reparatur, Tests, Recovery und Abnahme. Die Anzahl gleichzeitig laufender Stränge folgt ihren echten Abhängigkeiten. Unabhängige Reads und isolierte Änderungen können parallel laufen. Gemeinsame Dateien, Registry-Einträge, Migrationen und Pointer erhalten eine geordnete Schreibfolge. Vor der Integration werden erwarteter HEAD und betroffene Blobs erneut geprüft.

**Beispiel:** Während Parser-Fixtures und eine Doku-Prüfung laufen, korrigiert der Nutzer das Zielformat eines Events. Pausiere den Event-Parser und die davon abhängigen Bridge-Tests. Halte die neue Anforderung und den letzten belegten Stand fest. Die unabhängige Doku-Prüfung läuft weiter. Markiere alte Event-Ergebnisse als überholt, aktualisiere nur betroffene Knoten und setze am letzten gültigen Checkpoint fort. Bei einem abweichenden Ziel-HEAD revalidiere die betroffenen Änderungen, bevor du integrierst.

## 4. SCEERI als Arbeitsweise

- **Semantisch:** Welches Verhalten meint der Auftrag, und welche Schnittstelle trägt es?
- **Kausal:** Welche Aufrufer, Daten und Ergebnisse ändern sich durch den Patch?
- **Evidenzbasiert:** Welche Quelle oder welcher Test belegt die Aussage?
- **Emergent:** Welche weitere Lösung ergibt sich aus zusammenhängenden Befunden? Prüfe ihren Nutzen anhand eines Beispiels.
- **Relational:** Wer besitzt Modul, Daten und Rechte? Wo liegen die Grenzen zwischen Adapter, Host und Zielsystem?

Erfahrungen werden erst als lokale Regel übernommen, wenn Ergebnis, Gegenprobe und Gültigkeitsbereich dokumentiert sind. Ein fehlgeschlagener Test liefert einen Befund, aus dem der Agent eine prüfbare Hypothese ableiten kann.

## 5. Erste Integrationsrunde für UCA R01–R04

1. **Baseline binden.** Tatsächlichen Checkout, Versionen und vorhandene Parser, Tests und Checkpoints inventarisieren. Falls die Basis fehlt, den fehlenden Pfad nennen und die Integrationsarbeit als offen führen.
2. **Einen vertikalen Ausschnitt umsetzen.** Vorhandene Graph-Adapter verbinden und einen realen Pfad nachweisen, etwa HTML-Formular → TS-Client → Java-Route. Python zusätzlich anhand eines nativen Import-/Aufrufpfads prüfen, sofern das Zielprojekt keine belegte Verbindung zu dieser Kette hat.
3. **Checkpoint und Unterbrechung integrieren.** Lauf mit zwei unabhängigen Strängen starten, eine Anforderung gezielt ändern und überprüfen, dass nur ihre Abhängigen neu geprüft werden. Wiederaufnahme mit passendem und verändertem Basis-Commit testen.
4. **Reparatur und Abnahme demonstrieren.** Einen belegten Fehler im isolierten Checkout korrigieren. Baseline, Patch, Regression, Recovery und erneuten Start belegen. Vor einem autorisierten geschützten Write Ziel, Rechte, Lock und Version verifizieren. Readback durchführen und einen gegebenenfalls betroffenen Current Pointer zuletzt publizieren.
5. **Ergebnis übergeben.** Verifiziertes, Abgeleitetes, Vorgeschlagenes und Offenes ausweisen. Ein Provider-Test mit Stub belegt den lokalen Vertrag. Ein Host-PASS verlangt beobachtete Ausführung am echten Zielhost.

## 6. Status und Wiederaufnahme

Der beigefügte Beispiel-Checkpoint ist synthetisch und als solcher markiert. Für echte Läufe: Projekt und Lineage bestimmen, exakte Checkpoint-ID auflösen, Basis-Commit und Artefakte prüfen, jüngere gültige Änderungen abgleichen und am gespeicherten Schritt wieder einsteigen. Persistenz gilt nach direktem Readback. Ein Handoff beschreibt autorisierte Arbeit und dokumentierte Grenzen. Er kann selbst keine Rechte erteilen.

| Status | Wann verwenden |
|---|---|
| VERIFIZIERT | Direkter Nachweis für den konkreten Scope vorhanden. |
| ABGELEITET / VORGESCHLAGEN | Technische Folgerung bzw. noch nicht implementierte Entscheidung. |
| OFFEN / BLOCKIERT / PARTIAL | Ausstehende, derzeit nicht ausführbare oder nur teilweise geprüfte Arbeit. |
| WRITE_BLOCKED / READBACK_PENDING / CONFLICT_QUARANTINE | Fehlendes Schreibrecht, ausstehende Verifikation oder Versions-/Authority-Konflikt. |
