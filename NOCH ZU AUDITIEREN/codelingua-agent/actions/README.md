# Optionale Actions

Actions ermöglichen einem Custom GPT, externe APIs aufzurufen, etwa:

- GitHub: Issues, Repositories, Pull Requests
- Jira oder Linear: Aufgaben verwalten
- Eigenes Backend: Textanalyse, Speicherung, Modellaufrufe
- Notion: Dokumentation

## Sicherheit
- Nur minimal benötigte Berechtigungen vergeben.
- API-Keys niemals in Instructions oder Wissensdateien speichern.
- Schreiboperationen immer bestätigen lassen.
- API-Schemas und Authentifizierung gemäß OpenAI-Dokumentation konfigurieren.
