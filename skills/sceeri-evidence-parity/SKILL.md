---
name: sceeri-evidence-parity
description: Match source, test, delivery, adoption, and host evidence to the same revision and report verification gaps independently.
---

# Evidenz je Prüfebene

Führe Befunde zu Quelle, lokalem Test oder CI, Lieferung, Übernahme und Zielhost getrennt. Verknüpfe sie über denselben Commit, Dateihash oder Artefakthash. Ein übereinstimmender Commit belegt noch keine Übereinstimmung des ausgelieferten Pakets.

Erfasse bei einem Testlauf den Befehl, die Werkzeugversion, den Scope, Exitcode und das beobachtete Ergebnis. Bei CI prüfe Lauf und zugehörige Artefakte über den verfügbaren unabhängigen Leseweg. Bei Lieferungen prüfe die ausgelieferten Dateien. Bei Host-Abnahme prüfe den realen Einstieg, die Rückgabe und das erwartete Verhalten.

Behandle Archiv, Handoff und Selbstauskunft als Quellen mit begrenzter Aussagekraft. Fehlt ein Beleg, bleibt genau diese Ebene offen. Revalidiere betroffene Nachweise bei neuer Basis. Nutze für den Python Workbench [Host-Abnahme](../sceeri-workbench-host-acceptance/SKILL.md).

## Claim-Abnahme nach einer Änderung (0.91.1)

Nutze den [gemeinsamen Claim-Ablauf](../../references/adaptive-cognitive-system-engineering.md#2a-revisionsgebundene-claim-abnahme-0911), wenn ein Projekt nach einem Patch, einer neuen Quelle oder einem widersprechenden Review als fertig gelten soll. Vergleiche die letzte für den Claim relevante Mutation mit dem Zeitpunkt und der Revision seines Tests. Ein älterer PASS wird für betroffene Pfade `PENDING_RECHECK`; ein neuer Test an anderer Stelle heilt ihn nicht. Dokumentiere getrennt: Claim, betroffener Vertrag, Quellrevision, Testfall, beobachtetes Ergebnis und Readback.

Bei widersprechenden Claims halte beide Belege samt Kontext sichtbar und wähle eine unterscheidende Gegenprobe. Entscheide nicht nach Autorität des Dokumenttitels, Prozentwert oder bloßer Zahl bestandener Tests. Ein unveränderter unabhängiger Test bleibt mit seiner ursprünglichen Revision gültig, wenn seine Eingaben, Abhängigkeiten und Umgebung nachweislich unberührt sind. Der optionale Acceptance Ledger prüft Datensatzkonsistenz, nicht Wahrheit oder tatsächliche Testausführung. Übergib offene Fälle mit genauem nächsten Prüfschritt an den bestehenden LiveCircle.

## Drift in Release-Metadaten

Wenn ein Zielprojekt dieselbe Release-Identität in mehreren Trägern führt, vergleiche die maßgebliche Version mit den vorhandenen Manifesten, Registry-Einträgen, Checkpoints, Current-Verweisen und dem Rücklesebeleg. Prüfe je Träger Rolle, Zielpfad, Revision, Version und Hash, soweit dafür ein Vertrag und Belege vorliegen. Erhalte ältere Versionen, die ausdrücklich Vorgänger oder Recovery-Quellen bezeichnen. Benenne veraltete aktive Verweise als Metadatenbefund und prüfe die Auswirkung auf Auslieferung und Laufzeit separat. Bei fehlendem Träger oder Nachweis bleibt die betroffene Aussage offen. Die autorisierte Umschaltung folgt dem bestehenden Update-Ablauf nach dem Ziel-Readback.

Gegenprobe: Aktives Manifest und Kandidat tragen dieselbe neue Version, der als aktiv deklarierte Registry-Eintrag nennt die alte. Melde die Abweichung auch bei bestandenen Fachtests. Ein ausdrücklich als Vorgänger gekennzeichneter Checkpoint ist dabei zulässig.

## Adaptive System Intelligence (0.89.0)

Nach Mutation nur nachweislich unabhängige alte Tests weiterführen; alle betroffenen Nachweise pending bis zur passenden aktuellen Prüfung. Siehe [gemeinsamen Vertrag](../../references/adaptive-cognitive-system-engineering.md).


## Semantische Mess- und Evaluationsintegrität
Prüfe bei entscheidungsrelevanten Kennzahlen, ob Definition, Einheit, Nenner, Stichprobe und Messverfahren die behauptete Eigenschaft tatsächlich abbilden. Rechnerische Korrektheit ist kein Nachweis fachlicher Messgültigkeit. Trenne bekannte Testfälle von unabhängigen oder sinnvoll variierten Gegenproben; ein PASS kann auf bekannte Erwartungen überangepasst sein. Prüfe bei Bedarf eine funktional gleichwertige neue Eingabe oder veränderte Voraussetzung und den tatsächlichen Verbraucher. Verknüpfe Ausführungsprofil, Revision, Vorbedingungen, Beobachtungszeit und Wirkung; ein Exitcode allein beweist keine Zielwirkung. Keine künstliche Gesamtbewertung, keine erfundenen unabhängigen Testläufe.
