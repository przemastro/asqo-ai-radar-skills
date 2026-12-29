---
name: ai-research-radar
version: 0.2.0
---
# AI Radar · szkic raportu

Podaj od 1 do 20 publikacji. Każdy wpis wymaga daty RRRR-MM-DD, adresu HTTPS, rodzaju źródła i fragmentu lub notatki do 2000 znaków.

Raport grupuje wpisy według Twoich oznaczeń i sortuje od najnowszego. Rodzaje to komunikat dostawcy, badanie, próba niezależnego powtórzenia i inne. Powtórzenie może być nieudane. Sprawdź metodę i wynik w oryginale.

Skill działa na przekazanym tekście. Nie otwiera linków, nie potwierdza twierdzeń, nie wywołuje modelu ani nie zmienia punktów Horyzontu. Aplikacja zapisuje na urządzeniu historię wykonań bez treści publikacji.

Kontrakt JSON: tablica obiektów {date, url, kind, text}. Pole kind przyjmuje vendor, study, replication lub other. Wynik to tekst.
