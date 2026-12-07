# CodeForge-Handoff für den Universal Code Agent

**Auftraggeber FRAGGELPOWER666 · 666SOUNDsDESIGn · R01 · 14.11.2026**

Lies zuerst **HANDOFF.md**. Kopiere dann **AGENT_PROMPT.md** als Arbeitsauftrag in deinen Coding-Agenten. **checkpoint.schema.json** und **checkpoint.example.json** definieren einen portablen Rückkehranker. **QUELLEN.md** enthält die geprüften Originale mit festen Commit-Links.

## Welche CodeForge-Rolle steckt wo?

| Ursprung | Im Repository belegt | Für den Agenten übernehmen |
|---|---|---|
| LYVRA CodeForge | Native Engineering-Facette für Codebau, Reparatur, Abhängigkeiten, Git, Validierung und Recovery. | Den geschützten Änderungsablauf und die dreifache Prüfung von Struktur, Verhalten und Wiederaufnahme. |
| LYVRA SuperCodeForge | Quellseitige Vermittlung ausdrücklich autorisierter Fähigkeiten. Der belegte Adapter liest aus dem eigenen Repository anhand einer Commit-SHA und prüft die erwartete Blob-SHA. | Typisierte Provider-Schnittstellen, Herkunftsprüfung, enge Rechte und getrennte Laufzeitevidenz. |
| 666MAIN BRAIN / PSYLLO | Verträge für unabhängige Arbeitsstränge, gezieltes Pausieren und liniengebundene Wiederaufnahme. | Abhängigkeitsgraph, Schreibkoordination und Checkpoints pro Strang. |

Der Handoff ist eine Implementierungsvorlage für den Universal Code Agent. Der aktuelle UCA-Checkout und der Plugin-Host wurden in diesem Auftrag nicht getestet. Fremde Systemidentitäten, Trigger und Schreibrechte bleiben bei ihrem jeweiligen Eigentümer.
