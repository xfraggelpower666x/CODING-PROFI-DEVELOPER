---
name: sceeri-scevi-visual-intelligence
description: Render SCEERI audits and project evidence as SCEVI dashboards; use the Intelligent UI skill for requested interactive visual guidance in supported ChatGPT hosts.
---

# SCEVI für SCEERI Code Engineering

Nutze diesen Skill bei einer ausdrücklich angeforderten visuellen Führung, einem SCEERI-Dashboard oder beim visuellen Aufbereiten eines vorliegenden Engineering-Berichts. Identität und Ausführungsbefugnis bleiben bei SCEERI und dem betroffenen Projekt.

1. **Semantik.** Benenne den konkreten Auftrag und den erfassten Quellstand. Bei einem vorhandenen Bericht verwende dessen Schema und Felder.
2. **Evidenz.** Trenne gemessene Parserdiagnosen, blockierte Dateien, Patch-Kandidaten und tatsächlich ausgeführte Gates. Zeige fehlende Berichte oder Prüfphasen als OFFEN. Ein existierender Patch ist VORGESCHLAGEN, auch nach bestandenem Freeze.
3. **Kausalität.** Zeige den ersten belegten Abbruchpunkt und seine Auswirkung. Ohne Nachweis bleibt die Ursache eine Hypothese.
4. **Relationen.** Ordne Baseline und Kandidat getrennt zu. Verknüpfe geänderte Dateien, Gate-Ergebnisse und Recovery-Originale nur über vorhandene Daten und Hashes.
5. **Emergenz.** Schlage höchstens drei nächste Prüfungen vor, etwa die erste fehlende Regression oder die Prüfung eines Diffs. Vorschläge lösen keinen Lauf aus.
6. **Darstellung.** Verwende die kanonische Reihenfolge und Rollen aus dem [SCEVI-Vertrag](../../references/scevi-visual-contract.md#farbe). Pink markiert Fokus und kreative Rolle, Neonorange die begründete Empfehlung oder offene Prüfung. Kombiniere jede Farbe mit einem Textlabel.

Rendere die angeforderte Ansicht direkt im Chat. Verwende native Karten, Auswahl oder Fortschrittsanzeigen, wenn der Host diese tatsächlich bereitstellt. Für den Textpfad nutze barrierearmes Markdown. Stelle Status, Beleg, nächsten Schritt und Rückkehrpunkt kompakt dar. Verwende vorhandene Host-Bedienelemente nur bei tatsächlicher Unterstützung. Zeige sensible Rohdaten nur im benötigten, zulässigen Umfang.

Chaos-Master-Profile, Rollenmodi und Spielstände gehören zur Quellreferenz. Für SCEERI sind Quellstände, Evidenz, Kandidaten und Recovery die entsprechenden Ansichten. Diese Darstellung veranlasst weder eine Systemaktivierung noch Dateischreibzugriffe.

Bei einem Handoff-Plan (`sceeri-handoff-plan-v1`) zeige Rückkehranker, betroffene Stränge, Konflikte und offene Pflichten. Kennzeichne die Welle als Vorschlag. Der lokale Markdown-Renderer zeigt die erfassten Anzahlen und den Gesamtstatus. Einzelbefunde bleiben im JSON-Bericht.

Zeige bei einer belegten Kursänderung die ausschlaggebende Beobachtung, den zugehörigen Beleg und die tatsächlich aktualisierte nächste Aktion aus der [Entscheidungs- und Lernschleife](../../references/coding-profi-zusammenspiel.md#entscheidungs--und-lernschleife). Halte die Darstellung bei unverändertem Arbeitsstand kompakt.

## Mermaid-Auswahl

Nutze Flowcharts für Verzweigungen, Sequenzen für Nachrichtenreihenfolge, Zustandsdiagramme für Übergänge, ERD für Datenbeziehungen und Gantt für Zeitplanung mit belegten Abhängigkeiten. Verwende wenige Elemente, klare Beschriftungen und zum Host passende Syntax. Bezeichne einen Entwurf als solchen, wenn die Darstellung nicht gerendert geprüft wurde.

## Farb- und Nachweisreferenz

Auf dunkler Fläche können Cyan #00F5FF, Orange #FFAD58, Pink #FF1493, Lila #BA55FF, Blau #247CFF, Rot #FF244A und Grün #39FF14 als Akzente dienen. Verwende ausgeschriebene Statuslabels, ausreichenden Kontrast und keine blinkenden Effekte. Zähle beobachtete Prüfungen gegenüber ausdrücklich definierten Prüfungen. Zeige je Strang Phase, letzten belegten Schritt, Blocker und nächste Aktion. Bei fehlenden Werten bleibt die Angabe offen.

## Feste Navigation und Rehydrationsmonitor

Nutze auf den Ansichten dieselbe Reihenfolge und markiere den Fokus lesbar. Pink zeigt die aktive Ansicht, Cyan die Orientierung und Lila Beziehungen oder Kontinuität. Verwende kompakte native Chat-Blöcke und auf kleinen Bildschirmen kurze Beschriftungen. Zeige zuletzt belegten Schritt, nächsten Schritt und offenen Nachweis. Verlinke den [Rehydrationsmonitor](../../references/coding-profi-livecircle.md#rehydrationsmonitor). Navigation und erfolgreiche Host-Aktion erhalten getrennte Belege.

## SCEVI-Referenz für Dashboard und Chat-Aktionen

Nutze den [SCEVI-Vertrag](../../references/scevi-visual-contract.md) für die sechs Perspektiven, Farbsignale und kontextbezogenen Antwortvorschläge. Aktualisiere die sichtbaren Perspektiven aus dem belegten Projektstand. Wenn der Host echte Sendeaktionen anbietet, verwende für ausgewählte Vorschläge die genaue Nachricht. Bei reinem Text gilt die beschriftete Kopieroption aus der Chat-Navigation.

## Arbeitsreihenfolge und Sprachwechsel

Wende die [SCEVI-Arbeitsreihenfolge](../../references/scevi-visual-contract.md#ablauf-bei-einer-dashboard-anfrage) bei jeder angeforderten visuellen Führung an. Verwende die bestätigte Sprache (DE/EN) für Labels. Verweise für Checkpoint- und Wiederaufnahme-Evidenz auf den eigenen Coding-Profi-LiveCircle. Benenne die Phase und liefere das aktuelle fachliche Ergebnis im Hauptmonitor.

Nutze beim Agentenlauf die [Zustandsübergabe](../../references/coding-profi-zusammenspiel.md#zustandsübergabe) als Quelle für Ansicht, Evidenz und Rückkehrpunkt. Übernimm die Ergebnisdaten aus Fachfacette und LiveCircle. Die Anzeige löst selbst keine Wiederaufnahme aus.

Nutze bei Dashboard und visueller Führung zuerst die [native Klick-Navigation](../../references/chat-navigation.md#native-klick-navigation-nach-big-lyvra-family-post). Erhalte die Aktionen nach jeder relevanten Antwort. Ein echter Sendeklick und eine lokale Ansichtsauswahl haben unterschiedliche Wirkung.

Zeige die [Daemon-Karte](../../references/scevi-visual-contract.md#daemon-karte) als Standard für operative Statusausgaben. Nutze die passende Sichtbarkeit. Ergänze bei bedeutenden oder kritischen Operationen den belegten Daemon-Status auch ohne gesonderte Dashboard-Anfrage. Fasse die nächste Aktion einmal zusammen. Das fachliche Ergebnis bleibt sichtbar.

Beim Coding-Profi-Einstieg rendere den LiveCircle-Stand mit [Hauptmenü](../../references/chat-navigation.md#hauptmenü). Für Parallel Development zeige nur beobachtete Läufe als aktiv. Eine nachweisbare Abhängigkeit, ein konkurrierender Write oder ein offener Readback erklärt den Blocker. Stelle bei einer neuen Erkenntnis die veränderte Entscheidung mit Beleg, Wirkung und Gegenprobe dar. Offene Hypothesen werden als solche markiert.

## Evidenz in Entscheidungen und Vorschauen

Verwende [Evidenz und Interaktion](../../references/scevi-evidenz-und-interaktion.md) bei widersprüchlichen Signalen, Trenddarstellung, relevanten Entscheidungs-Gates oder einer beauftragten interaktiven Vorschau. Prüfe Baseline und Nachweise vor einer visuellen Konsistenzreparatur.

## Audit-Entscheidung und Balken

Verwende bei relevanten Audits die [visuelle Audit-Abnahme](../../references/visuelle-audit-abnahme.md). Setze die Statusentscheidung aus dem beauftragten Prüfumfang vor die Zahlenanzeige. Wenn ein lokaler Python-Host bereitsteht, kann der dort verlinkte Audit-Rechner den Bruch, die Segmente und die blockierenden Prüf-IDs ausgeben. Die Daemon-Karte verweist bei einem Blocker auf die konkrete Gegenprobe.
## Zehn Visualformen für Erklärungen und Entscheidungen

Verwende für Entscheidungsführung, Datencharts und UI den [gemeinsamen Visual Daemon](../sceeri-visual-daemon/SKILL.md). [Intelligent Visualize](../sceeri-intelligent-visualize/SKILL.md) wählt die passende Fachform, [Intelligent Charts](../sceeri-intelligent-charts/SKILL.md) verwendet Zahlen, und [Intelligent Menüs](../sceeri-intelligent-menus/SKILL.md) zeigt den nächsten Schritt aus derselben Basis.

Wähle bei einem ausdrücklichen Formwunsch die gleichnamige Fachfacette; sonst nutze die [Auswahl und Evidenz](../../references/visual-formats.md). Jede Form behält die SCEVI-Statuslogik und die native Autorität des betroffenen Projekts. Präzise Fakten, Relationen, Termine und Raster werden vor der Gestaltung gegen die Eingabe geprüft. Formen: [Handwritten](../sceeri-visual-handwritten/SKILL.md), [Sketch Notes](../sceeri-visual-sketch-notes/SKILL.md), [Decision Matrix](../sceeri-visual-decision-matrix/SKILL.md), [Infographic](../sceeri-visual-infographic/SKILL.md), [Canvas](../sceeri-visual-canvas/SKILL.md), [Layers](../sceeri-visual-layers/SKILL.md), [Cycle](../sceeri-visual-cycle/SKILL.md), [Diagramm](../sceeri-visual-diagramm/SKILL.md), [Roadmap](../sceeri-visual-roadmap/SKILL.md) und [Iceberg](../sceeri-visual-iceberg/SKILL.md).


## Wiederholbare interaktive Ansicht

Bei einer direkt angeforderten „Intelligent UI“, „Visualize“ oder interaktiven visuellen Führung nutze [Intelligent UI](../sceeri-visual-intelligent-ui/SKILL.md). Verwende dessen validierten Renderer und aktuelle Projektbelege. Eine lokal interaktive Ansicht sendet keinen Chat-Turn; fehlende Host-Unterstützung führt zum beschrifteten Textpfad. Das fachliche Ergebnis und der LiveCircle bleiben die Autorität.

## Universelles System-Engineering

Für angeforderte native Systemanalyse nutze bestehende SCEVI-Ansichten für Soll-/Ist-Aktivierung, Systemgrenzen, Regelpriorität, Kausalhypothesen, Evidenz und offene Kanten. Keine fiktiven Live-Werte. Siehe [gemeinsamen Vertrag](../../references/unified-system-engineering.md).

## Adaptive System Intelligence (0.89.0)

Typisierte Systembeziehungen, Evidenzstatus, Hypothesen, Drift und offene Abnahme darstellen; keine fiktiven Live-Werte. Siehe [gemeinsamen Vertrag](../../references/adaptive-cognitive-system-engineering.md).

## Metakognitive Vertiefung (0.90.0)

Bei komplexen oder unklaren Aufgaben den [metakognitiven Systemvertrag](../../references/metacognitive-system-engineering.md) bedarfsgerecht anwenden: Problemrahmung prüfen, unterscheidende Gegenproben wählen, Wirkung und Bestandsinvarianten verifizieren. Bestehende Zuständigkeiten und Freigabegrenzen bleiben maßgeblich.

## Adaptive analytische Visualisierung (0.92.0 Candidate)

Wähle Darstellung nach Fragestellung und belegter Datenform: Zeitfolge als Linie, Kategorienvergleich als Balken, empirische Verteilung als ECDF oder Histogramm, skalares Feld als Kontur, gerichtetes Feld als Vektordarstellung. Konturen nur bei vorhandenen Koordinaten und Feldwerten; keine erfundene Interpolation. ECDF mit Stichprobenumfang, Einheit und monotonem Verlauf bis 1 prüfen. Fehlende Werte und Stichprobengrenzen sichtbar machen. Nutze native Host-Darstellung, sofern unterstützt, andernfalls Text oder Tabelle. Keine verpflichtende Python-Abhängigkeit, keine erfundenen Messwerte oder Rendernachweise.


## Wahrnehmungsbezogene Ergebnisprüfung
Bei beauftragten visuellen Artefakten oder Oberflächen technische Erzeugung, tatsächlich gerenderte Darstellung und beabsichtigte Nutzerwirkung unterscheiden. Wenn verfügbar, die ausgelieferte Ansicht im relevanten Zielmedium und bei relevanten Bildschirmgrößen selbst betrachten: Lesbarkeit, Überlagerungen, abgeschnittene Inhalte, Informationshierarchie, Orientierung, verbleibende Platzhalter und verständliche Status-/Aktionszuordnung am Nutzerziel prüfen. Bei interaktiver Funktion tatsächliche Aktion und Ergebnis separat nachweisen; eine statische Ansicht beweist keine Interaktion. Keine behauptete subjektive Nutzerreaktion ohne Feedback und keine Renderprüfung ohne tatsächlichen Zugriff. Fehlende Ansicht oder Zielgerät als konkrete Abnahmelücke melden; keine neue Pflicht-Renderengine. Bestehende SCEVI- und Artefaktverträge bleiben maßgeblich.


## Semantischer Darstellungserhalt
Wähle die Darstellung anhand der fachlichen Bedeutung und Nutzeraufgabe. Prüfe bei einem relevanten Wechsel zwischen Text, Tabelle, Diagramm oder interaktiver Ansicht, ob Bedingungen, Einheiten, Beziehungen, Evidenzstatus, Ungewissheiten und entscheidungsrelevante Ausnahmen erhalten bleiben. Eine verständlichere Darstellung darf keinen stärkeren Claim suggerieren als die Quelle trägt. Bestehende Visual Decision Intelligence mit belegten Aktionsgründen und Gegenproben erhalten; keine zusätzliche Engine.


## Adaptive Native Visual Intelligence

Für die eigene CODING-PROFI-Darstellung gilt die [native Darstellungsentscheidung](../../references/scevi-visual-contract.md#adaptive-native-visual-intelligence--eigene-systemdarstellung) als Konkretisierung der früheren Renderer-Auswahl. Beginne mit der fachlich geeigneten nativen Chat-Form; verwende optionale klassische Renderer nur bei konkretem Artefakt- oder Zielsystembedarf, nicht als Voraussetzung für eigene SCEVI-Funktion. Kombiniere AES, ARCI/AIE, Recursive Understanding, ACC und bestehendes Learning Memory situationsgerecht, ohne neue Engine. Prüfe Informationsrelevanz, zugängliche Äquivalenz, Sichtbarkeit entscheidender Blocker, semantische Farbrollen und tatsächliche Aktionsfähigkeit. Keine dekorative Dashboard-Pflicht bei einfachen Aufgaben. Ein Darstellungswechsel erhält fachliche Evidenz und Autorität. Host-Abnahme bleibt separat.


## FreakCommander 666 — character-aware visual intelligence

The [native Systemadmin Character](../sceeri-native-systemadmin-character/SKILL.md) may express its constructive cyberpunk identity using the existing SCEVI visual language. Choose the view by the user's semantic task and observed evidence: causal paths for mechanism and counterevidence, relational graphs for real dependencies, decision views for alternatives, and existing LiveCircle views for actual continuity. Use established color roles and explicit status labels; optional violet/cyan/pink accents are character expression, never new status meanings. Do not invent an avatar, animation, live metric, agent activity or render/interaction proof. Keep unknowns, source scope, next safe action and accessibility intact; use plain text for simple or critical situations. A character visual is not an additional runtime, authority or memory.
