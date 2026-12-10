# Quellenprüfung und Integrationsentscheidungen 0.90.0

Statische Inventarisierung sämtlicher 15 neuer Archive und gezielte Prüfung der genannten Dateien; keine Fremdprogramme ausgeführt. Keine vollständige Zeilen-, Lizenz-, Secret- oder Sicherheitsprüfung. Fremdquellen als Daten behandelt. SHA-256 sichert lokale Identität, nicht Herkunft.

| Quelle | Fundstelle | Entscheidung |
|---|---|---|
| ace-step-skills-main.zip | skills/acestep/SKILL.md | Health check vor Aufruf, fachliche Übergabe an Songwriting; nur allgemeines Vorbedingungsprinzip; kein Musikdienst eingebaut. |
| superpower-chatgpt-main.zip | manifest.json; scripts/content/folderElement.js | Browser-Erweiterung mit lokalem History/Folder-Konzept und Browserrechten. Bestehende Kontinuität beibehalten; keine Browserrechte oder Chatdaten übernehmen. |
| superpowers-gpt-5.6-main.zip | skills/superpowers/systematic-debugging/SKILL.md; test-driven-development/SKILL.md | Falsifizierbare Ursache, isolierende Gegenprobe und Rot-Grün; in Diagnosevertrag integriert. |
| hermes-agent-supwerpowers-chatgpt-main(1).zip | superpowers-writing-plans.md; superpowers-verification-before-completion.md | Plan mit konkreten Pfaden und Nachweisen; frische Abschlussbelege, keine fremde Runtime. |
| hermes-agent-idea-workflow-0.1.3(1).zip | idea-to-design-doc/SKILL.md; idea-to-implementation-doc/SKILL.md | Produktdesign und technische Umsetzung trennen; Übergabevertrag ergänzt. |
| prompt-engineering-main.zip | README.md | Brex-Leitfaden zu Datenformaten, Trennzeichen, Sprachlogik und Prompt-Risiken; linguistische Funktionsrekonstruktion vertieft; historische Modellangaben nicht übernommen. |
| Java-master.zip | README.md; JSyphon/native_src/jsyphon_JSyphonClient.m | JSyphon JNI-Brücke mit Cocoa/OpenGL-Kontext, keine allgemeine Java-Runtime. Spezifische plattformgebundene Schnittstelle; bestehende Java-Facette genügt. |
| agentskills-main(1).zip | docs/specification.mdx; README.md | Bytegleich mit vorherigem Upload; bestehende Skill-Metadatenprüfung erhalten. |
| chatgpt-skills-main.zip | skill-creator/scripts/quick_validate.py; mcp-builder/references/evaluation.md | Prüfbare Metadaten und unabhängige verifizierbare Tests; bestehende Facetten statt zusätzlicher Skill-Sammlung. |
| skills-1.2.2(2).zip | README.md | Bytegleich mit früherem Upload; keine neue CodeRabbit-Integration. |
| skills-main(2).zip | README.md | Bytegleich mit früherem Upload; keine neue CodeRabbit-Integration. |
| VOLT-omni.zip | app/dashboard/llm_router.py; app/omni-source/core/master_orchestrator.py | Circuit breaker und Provider-Fallback; begrenzte Fehlerbehandlung übernommen. Keine Daemons, Geschäftsprozesse, Zugangsdaten oder externe Aktionen übernommen. |
| skills.7z | skills/.system/review-agent/SKILL.md | 61 nichtleere Dateien bytegleich mit skills.zip; read-only Reviewprinzip erhalten. |
| skills.zip | skills/.system/review-agent/SKILL.md | Änderungsbezogene, belegte Befunde; Altbefunde separat, keine Übernahme interner Host- oder Toolregeln. |
| komplettes-code-audit-und-fehlerreparatur.zip | automation.toml; memory.md | Pausierte Automation und historischer Prüfbericht, kein Quellrepository. Enge Reparatur und belegte Checks als Methodik; keine Automation aktiviert. |

## Archivnachweis

| Datei | SHA-256 | Dateien bzw. Einträge |
|---|---|---:|
| ace-step-skills-main.zip | `87b9b8e47f235d34c16fa417c677ad84bbaeac0e92a5323f828b9808a1701395` | 45 |
| superpower-chatgpt-main.zip | `ef03e56e8622ca6441c1037aca0abd9445a8e71215ffcb7bd5433dbc4133e983` | 127 |
| superpowers-gpt-5.6-main.zip | `7bc3f901426af63c2add8e94faa8b1fa07f65f59ad28c6fa14686fa254957266` | 42 |
| hermes-agent-supwerpowers-chatgpt-main(1).zip | `844a6fe003d56b9cfbec2c966733e0f6e2522a7b9f28be3569140eed2d9c7e83` | 22 |
| hermes-agent-idea-workflow-0.1.3(1).zip | `e22c925f289d16595920625b9ea14de980ff18f0051538398fd73f6d360b611c` | 14 |
| prompt-engineering-main.zip | `400b71950cbc30eeeaba8d50752e1944af27fcfaf1778f61172e9ea49bef86a5` | 5 |
| Java-master.zip | `d48f7d04cd3dceeab2b7917ff1a30ecff7cf4bdbafc6655188c3a8ac5a4e211b` | 59 |
| agentskills-main(1).zip | `6f8a4a0e37bd32ae8aa24818661d2d7d2d4fffd1d05e7b5d7090a24022815a05` | 142 |
| chatgpt-skills-main.zip | `848a2c669a78a6548a0a74af012ad0efdb00dc49f976159b34cf44dcdedccfb0` | 183 |
| skills-1.2.2(2).zip | `02bffa30a8e83652b6f9047211424ce8d88967e222cf25e2b1e5bcd7c15dce5e` | 78 |
| skills-main(2).zip | `58da0779605e780fd4a855be5a4de2a52000e09827640f2d2d29a6ca1c5b564b` | 102 |
| VOLT-omni.zip | `24981026d80b60f56f462078133dcb7dec17d86e4d02dde05003dae6abc0dab6` | 1274 |
| skills.7z | `5f5f58059b839c54088e515c811a3b0865516a4a4e4b6859d5afe96d81edb18a` | 88 |
| skills.zip | `58f602d37147e2ebddad29d286464add4283faafabeda5991c46d01c13b1d9a0` | 61 |
| komplettes-code-audit-und-fehlerreparatur.zip | `e241cc8c522bb0dd722cdc82eb5d0b1a3a03e940c425cea85805ab69dc8ede65` | 2 |

## Re-Audit

Basis-Hash: `edde50a16d6e274711a865d1a57edc1376e5bd3d1df80e872ba92178c742e927`. Manifest-Hashes der Basis geprüft. 138 Skill-Einstiege erhalten. Cognitive Graph: unhashbare JSON-Statuswerte lösten TypeError statt kontrolliertem ValueError aus; zwei reproduzierende Tests wurden vor der Reparatur rot und danach grün. Keine Aussage über semantische Wahrheit aus Strukturtests.

## Lokale Regression (System-Python 3.13.5)

- `test_windows_starter_contract.py`: 3 Tests, Exit 0.
- `test_packaging_publication.py`: 5 Tests, Exit 0.
- `test_check_run_evidence.py`: 8 Tests, Exit 0.
- `test_git_rehydration.py`: 12 Tests, Exit 0.
- `test_cognitive_graph.py`: 14 Tests, Exit 0.
- `test_acceptance_ledger.py`: 12 Tests, Exit 0.
- `test_engineering_decision.py`: 2 Tests, Exit 0.
- `test_render_ui.py`: 10 Tests, Exit 0.
- `test_compare_trx.py`: 5 Tests, Exit 0.

Gesamt: 71 Tests bestanden. Erster Lauf im venv durch Startup-/RPC-Probleme und Zeitlimits gestört; Wiederholung mit /usr/bin/python3 erfolgreich. Host-Installation und tatsächliche native Dialogtests offen. Base-Release-ID unbekannt.
