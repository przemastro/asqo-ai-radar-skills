---
name: market-brief
version: 0.1.0
description: Porównanie zamknięć w odstępie siedmiu dni
---
# market-brief

## Wejście

Datowane odczyty indeksów i źródła.

## Zadanie

Porównaj zamknięcia tygodniowe bez przypisywania przyczyn.

## Wynik

Zmiany procentowe i informacja o brakach.

## Ograniczenia

Tylko przekazane dane. Bez działań zewnętrznych. Oznacz braki i nie uzupełniaj ich domysłami.

## Pilot lokalny 0.1.0

Porównanie zamknięć w odstępie siedmiu dni. Wejściem jest obiekt JSON według przykładu. Wynikiem jest tekst do przeglądu. Brak połączeń z siecią, zapisu i dostępu do urządzeń. Podawaj wyłącznie zanonimizowane dane. Daty w formacie RRRR-MM-DD.

```json
{
  "from": "2026-01-05",
  "to": "2026-01-12",
  "indices": [
    {
      "name": "Demo",
      "previous": 100,
      "current": 102,
      "source": "Seria A"
    }
  ]
}
```

Test z katalogu skilla — `node --test skill.test.mjs`.

Z katalogu repozytorium uruchom przykład poleceniem `node pilot.mjs market-brief`. Własne dane przekaż jako ostatni argument, np. `node pilot.mjs market-brief dane.json`. Uruchamiaj wyłącznie sprawdzony kod z tej gałęzi.
