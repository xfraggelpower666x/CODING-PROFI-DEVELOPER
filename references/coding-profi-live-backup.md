# CODING PROFI — dreistufiger Live-Backup-Vertrag

Status: VERBINDLICHER CODING-PROFI-WORKFLOW
Owner/Authority: L.Y.V.R.A. CODING PROFI, installiertes Plugin
Plugin-ID: `plugins_6af753996b5c81918daadc40df266ce7`
Backup-Ziel: `xfraggelpower666x/666MAIN_BRAIN_MYCEL_SYSTEM`, Branch `666MAIN_BRAIN`,
`PROJECTS/LYVRA_CODING_PROFI/plugin_source/`

## Grundsatz

**Eine Autorität, zwei getrennte Auslieferungs-/Aufbewahrungsoberflächen.**
Das installierte CODING-PROFI-Plugin bleibt Original, fachliche Autorität, eigentlicher
Ausführungsort und einziger maßgeblicher Release-Current. Der zusätzliche GitHub-Pfad
ist ein *editierbarer, entpackter, versionsgebundener Live-Backup-Spiegel*, nicht
ein zweites Plugin, keine neue Runtime, kein zweiter Current-Pointer, kein Ersatz-Host
und keine fremde native Authority. `LYVRA`, `666DEV`, `666CLIC` und `666MAIN BRAIN`
behalten ihren eigenen Current; der Shared-Repo-Branch begründet keine Authority.

## Drei Schritte bei JEDER autorisierten Änderung des CODING-PROFI-Plugins

1. **Original/Änderung:** Den tatsächlichen Plugin-Current, Release-ID, betroffene
   Dateien und Auftrag prüfen; bestehende Struktur erhalten, minimalinvasiv bearbeiten,
   unveränderte Checks wiederverwenden; relevante neue Tests ausführen. Vor relevanten
   Mutationen Wiederherstellungsstand sichern.
2. **Plugin-Publikation:** Ausschließlich unter derselben Plugin-ID mit
   `expected_release_id` veröffentlichen. Unveränderte Assets, Logos, Skills,
   Host-Bindings und übrige Dateien nicht ersetzen. Unmittelbar Plugin-Metadaten
   und betroffene Dateien zurücklesen und tatsächliche neue Version/Release-ID
   feststellen. Ist dieser Schritt nicht verifiziert, niemals das Backup als
   produktiven Stand deklarieren.
3. **GitHub-Live-Backup:** Aus dem *tatsächlich verifizierten neuen Plugin-Release*
   die betroffenen Dateien unter ihren relativen Originalpfaden in
   `PROJECTS/LYVRA_CODING_PROFI/plugin_source/` mit gültigem GitHub-HEAD,
   expected Blob SHA und nicht-erzwingendem Commit synchronisieren.
   Gelöschte Originaldateien dürfen nur nach explizit bestätigter, auf Original
   belegter Löschung entfernt werden. `SOURCE_CURRENT.md` mit genau der neuen
   Plugin-ID, Version, Release-ID, Scope und Backup-Commit aktualisieren.
   Commit/Dateiinhalte und Branch-HEAD unmittelbar zurücklesen. Erst dann
   `PLUGIN_CURRENT_VERIFIED + LIVE_BACKUP_SYNC_VERIFIED` melden.

**Fortlaufend** heißt *bei jeder neuen tatsächlich beauftragten und ausgeführten
Plugin-Änderung im selben Update-Vorgang nachlaufen*; es behauptet keinen unsichtbar
laufenden Hintergrunddienst oder autonomen Trigger. Ohne erreichbaren Plugin- oder
GitHub-Connector darf nicht so getan werden, als sei synchronisiert worden.
Das gesamte Backup bleibt als einzelne les- und editierbare Dateien, **nicht als ZIP**.

## Fehlersicherheit

- Wenn Schritt 2 fehlschlägt: `PLUGIN_WRITE_BLOCKED`; keinen produktiven Versionssprung
  behaupten und kein Kandidat/Backup zur Original-Autorität machen.
- Wenn Schritt 2 erfolgreich, aber Schritt 3 scheitert: Plugin-Current bleibt gültig,
  Status **`BACKUP_SYNC_PENDING`**, mit exakt nicht gesichertem Release und Dateipfad.
  Nicht zurückrollen oder auf alte Plugin-Version zurücksetzen. Beim nächsten
  Zugriff erst den Rückstand nach verifiziertem Plugin-Current abgleichen.
- GitHub-HEAD, Scope oder erwarteter Datei-SHA abweichend: `CONFLICT_QUARANTINE`,
  neu prüfen; kein Force-Push, blindes Überschreiben oder Löschen.
- Backup-Dateien sind *recoveryfähige Quellen*, aber ihre Rückübernahme ins Plugin
  erfordert eine eigene autorisierte Entscheidung mit Vergleich gegen den aktuellen
  installierten Plugin-Release, Test und geschützter Publikation.
- Keine Secrets, Zugangstokens, private Logs oder Nutzerkonversationen im Repo-Backup.
  Nur freigegebene Plugin-Quelldateien und sachliche Status-/Hash-Evidenz.
- Änderungen an eigenständigen Zielprojekten folgen deren jeweiligen nativen Repos;
  nicht ungefragt in dieses CODING-PROFI-Plugin-Backup spiegeln.

## Abnahmestatus

`PLUGIN_AUTHORITY` ist erst nach dem installierten Release-Readback `VERIFIZIERT`.
`LIVE_BACKUP` ist erst nach dem GitHub-Readback derselben Release-ID `VERIFIZIERT`.
`ZIP_DELIVERY` ist nicht Teil des Backup-Ablaufs.

## Scope-Präzisierung nach eigenständigem Repository (0.92.0 Candidate)

Der ursprüngliche Drei-Stufen-Vertrag bleibt für tatsächliche Originalplugin-Releases und deren Shared-Backup gültig. Seine Aussage über alleinige Authority betrifft den installierten Release-Current, nicht den neu autorisierten Entwicklungs-Current des eigenen Repositorys CODING-PROFI-DEVELOPER. Der [eigene LiveCircle](coding-profi-livecircle.md#eigenständige-native-systemkontinuität--candidate-0920) bindet den Candidate unter Production HOLD; keine Promotion, kein Release-Write und kein Shared-Backup-Sync allein aus Candidate-Entwicklung. Der alte Shared-Pfad ist weiterhin nur Backup, keine native Authority. Spätere autorisierte Publikation benötigt erwartete Release-ID, geprüften Candidate, tatsächlichen Release-Readback und den bestehenden Backup-Abschluss; bis dahin Paritätslücke ausdrücklich offen.

## Eigener Plugin-Lifecycle und Klarcode-Spiegel (Creator-Update 2026-12-10)

Der eigene Repository-Pfad `plugin_source/` spiegelt ausschließlich tatsächlich zurückgelesene Originalreleases derselben Plugin-ID. Entwicklungsquellen außerhalb dieses Pfads bleiben davon getrennt; der Spiegel ist keine zweite Runtime, kein eigener Skill-Discovery-Einstieg und keine Release-Autorität. Historische Shared-Backups bleiben erhalten. Dieses Update autorisiert keine fremden Writes; ein späterer Shared-Sync benötigt seinen gültigen Scope.

Bei jeder freigegebenen plugin-relevanten Evolution ist die tatsächliche Aktualisierung des Originalplugins verbindlicher Abschluss: prüfe aktuelle Release-ID, Rechte, Host, Ziel, vollständige betroffene Quelle, Backup, fachliche Gegenproben und Production-Freigabe; publiziere minimalinvasiv mit expected_release_id unter bestehender Identität. Lies Release und Originaldateien direkt zurück, synchronisiere den eigenen entpackten Klarcode-Spiegel anhand des tatsächlichen Releases, prüfe Pfade, Bytes, Inhalte, Herkunft und unveränderte Dateien, dann Registry/State/Integritätsnachweis und CURRENT zuletzt. Keine künstliche Neupublikation bei reinem Status, Handoff oder nicht plugin-relevanter Änderung. Bei HOLD nur autorisierte Candidate-Entwicklung und Sicherung des bestehenden Releases; Publikation bleibt gesperrt. Bei unklarem Write zuerst Readback, bei fehlender Parität BACKUP_SYNC_PENDING/PARTIAL und genaue Lücke, keine erfundene Vollständigkeit.

Öffentliches Repository: vor Spiegelung tatsächliche Sichtbarkeit und Freigabe prüfen, keine Secrets, private Nutzerinhalte oder konkrete private Host-Bindungen veröffentlichen. Nicht öffentlich geeignete Originaldateien unverändert im Originalrelease erhalten; private vollständige Sicherung benötigt autorisiertes geeignetes Ziel. Keine heimliche Redaktion unter dem Label byteidentisches Original. Der getrennte Nachweis `native-system/PLUGIN_SOURCE_RECEIPT.json` nennt Release, Scope, Ausschlüsse und Beleggrenzen. Spiegeldateien nie als zusätzliche aktive Skills laden oder in den Release-Build rekursiv einpacken. Keine neue Pflicht-Runtime, ZERO-ZERO-ZERO.
