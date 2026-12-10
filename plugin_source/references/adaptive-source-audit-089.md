# Quellenentscheidungen 0.89.0

Statische Inventarisierung der 16 zuletzt gelieferten ZIPs: alle CRC-geprüft, keine doppelten Einträge; insgesamt 2688 Einträge. Inhaltliche Prüfung ausgewählter Dokumente und Implementierungen, keine vollständige Zeilenprüfung oder fremde Laufzeit-/Lizenzabnahme. Frühere Auditbefunde werden als historische Eingabe übernommen, nicht als neu ausgeführte Tests. Keine fremden Binärdateien, Hooks oder Prompt-Identitäten übernommen.

| Quelle | Beobachtung | Entscheidung |
| --- | --- | --- |
| RepoBrain ZIP | 276/276 Dateien identisch zum TAR | Keine zweite Engine; Graph-/Hash-Prinzip |
| Awesome CodeRabbit | configs/custom-recipes/.coderabbit-security.yaml; README.md | Domänenspezifische Reviewprofile; keine externe Übertragung |
| Worktree Runner 3.1.0 / Main | 125/125 Dateien identisch; lib/adapters.sh | Isolierte Branch-Arbeit; keine fremden Hooks |
| CodeRabbit Skills 1.2.2 ZIP | 78/78 identisch zum TAR | Review Trust und keine doppelte Integration |
| CodeRabbit Skills Main | 59 gemeinsame Dateien, 37 identisch; README beschreibt Kandidaten | Hostbereitschaft und Review getrennt, kein Release behauptet |
| Short Circuit | audit_repo.py; run_python.py vorhanden | Deterministische Strukturprüfung getrennt von Qualität und Laufzeit |
| OmniSkill | core/router.ts, core/compiler.ts, commands/eval.ts | Abhängigkeitsrouting, Pfadsicherheit, unverified ohne Antworten |
| AgentSkills | skills-ref/src/skills_ref/validator.py und parser.py | Frontmatter, Verzeichnisidentität und Index |
| Swarm | swarm/core.py, swarm/types.py; README experimentell | Explizite Übergaben; keine neue Runtime |
| ToolStarter Coding | 22/30 Dateien bytegleich zum Plugin; Starter und Python abweichend | Bestehende Code-/Starter-Reparaturen erhalten |
| ToolStarter | 3/8 identisch zum bestehenden Plugin | Keine Rückstufung |
| CodeLingua | instructions.md, skills/linguistics_nlp.md | NLP von sprachprogrammierter Steuerung unterscheiden |
| XcodeGen | Sources/ProjectSpec/SpecLoader.swift, Project.swift | Spezifikation, Auflösung und generiertes Produkt getrennt prüfen |
| Virtual Assistant Python | main.py, key/key.py | Klartext-Key und pauschales except als negative Designbeispiele |
| Python Analyse ChatGPT | Dados/dados_vendas.json; kein Python-Code | Datenanalysebeispiel, keine Agentenruntime |

## Konsolidierung früherer Quellen

Mindforge: Ontologie, Claims, typisierte Relationen und strukturelle Lücken in Semantic/Relational/Evidence. RepoBrain und Nevermore: revisionsbezogene Quellenbeobachtung und Invalidierung in Repository/Evidence. Agent Kernel: Baseline und Fehlerlernkandidaten in Quality Gates, Causal und Character Memory. Riqor: Nachweiszustand nach Mutation in Evidence Parity. Codync, Codor, MuseAI und Swarm: Capability-Verträge, Aufgabenübergabe und Verantwortungsrouting in Orchestrator/Agentenlauf. Uncle Bob, CodeRabbit und Short Circuit: risikobezogene unabhängige Gegenprüfung in Review/Quality Gates. Muse Skills, OmniSkill und AgentSkills: Index und Skill-Validierung in Facettenentwurf/Release. Reviewer Packet: reproduzierbare ZIPs und Host-Abnahmegrenzen. Laravel Skill: Hybrid/PHP; WinMD und Firmware: separate Metadaten-/Binäranalyse, keine Kernintegration. Fremde Systemprompts nur untrusted Vergleichsmaterial; keine Kopie. Frühere VSIX-Befunde: kontextbezogene Analyse, Diff/Review, Session-Historie und optionale Provider, keine externe Runtime.

## Abgrenzung

Neue Verhaltensregeln sind deklarative Skill-Logik. Der Graph-Helfer implementiert lediglich lokale Strukturprüfung und konservative Invalidierung. Keine Garantie semantischer oder kausaler Richtigkeit, keine neue persistente Runtime. Alle ursprünglichen Pfade und bisherigen Tests bleiben erhalten.
