# Archiwum prognoz Aerium

Codzienna prognoza dla Polski ze strony [aerium.com.pl](https://aerium.com.pl), zawsze z przebiegu modelu z godziny 00 UTC. Każdy dzień leży w osobnym katalogu `dni/RRRR-MM-DD`:

- `k*.gz`: 16 kafli nad Polską, te same pliki, z których korzysta strona,
- `spis.json`: opis siatki, pól i godzin,
- `opis.json`: przebieg modelu, czas zapisu, commit kodu, źródło i sumy kontrolne SHA-256.

Zapisanych dni nie zmieniamy, a brakujących nie uzupełniamy. Brak katalogu oznacza, że tego dnia zapis się nie udał.

**Źródło danych:** Deutscher Wetterdienst (DWD), model ICON-EU, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Aerium wybrało pola, uśredniło je do własnej siatki i zaokrągliło. Prognoza służy do nauki, nie do planowania lotów.

Program zapisujący i jego test leżą w gałęzi `main`: `narzedzia/archiwum.py`.
