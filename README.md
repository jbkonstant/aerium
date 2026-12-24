# Aerium

Interaktywna nauka teorii lotniczej po polsku. Zbudowane w Astro, model 3D w Three.js.

## Uruchomienie na komputerze

```
npm install
npm run dev
```

## Publikacja na GitHub Pages

1. Utwórz repozytorium `aerium` i wyślij do niego te pliki (gałąź `main`).
2. Settings, Pages, Source: wybierz **GitHub Actions**.
3. Po kilku minutach strona działa pod adresem `https://jbkonstant.github.io/aerium/`.

## Własna domena

1. Settings, Pages, Custom domain: wpisz domenę i zapisz. Zrób to przed zmianą DNS.
2. U sprzedawcy domeny dodaj rekordy:

| Typ | Nazwa | Wartość |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | jbkonstant.github.io |

3. Gdy domena się potwierdzi (do 24 godzin), włącz Enforce HTTPS i uruchom ponownie zadanie Strona w zakładce Actions.

Plik CNAME nie jest potrzebny, bo stronę buduje GitHub Actions.

## Sprzedaż

Ustawienia są w `public/sklep.js`. Pusty `link` oznacza, że cały kurs jest bezpłatny.
Regulamin GitHub Pages nie pozwala prowadzić tam sklepu ani płatnej usługi, więc przed włączeniem płatności przenieś stronę, na przykład do Cloudflare Pages lub Netlify. Buduje się tym samym poleceniem: `npm run build`, katalog `dist`.

Skrót kodu dostępu: `printf 'KOD' | sha256sum` (kod wielkimi literami).
