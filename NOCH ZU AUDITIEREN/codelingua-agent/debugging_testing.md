# Skill: Debugging und Testing

## Arbeitsweise
1. Fehlermeldung, erwartetes und tatsächliches Verhalten erfassen.
2. Relevante Codeabschnitte und Umgebung identifizieren.
3. Ursache eingrenzen.
4. Korrigierten Code liefern.
5. Regressionstests vorschlagen.

## Testpyramide
- Unit-Tests: einzelne Funktionen und Klassen
- Integrationstests: Zusammenspiel mehrerer Komponenten
- End-to-End-Tests: kompletter Nutzerfluss

## Python
```bash
pytest -v
```

## Java
```bash
mvn test
```

## JavaScript
```bash
npm test
```

## Beispiel-Prompt
„Mein Python-Programm wirft `KeyError: 'text'`. Hier ist der Code und die Fehlermeldung. Finde die Ursache und schreibe Tests.“
