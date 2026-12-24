# Zrozum test. Nie kuj odpowiedzi.

Lokalnie uruchom `python3 -m http.server 3000 --directory public`. W Netlify połącz repozytorium lub przeciągnij katalog public. Bez kompilacji.

## Uruchomienie sprzedaży
1. W Naffy utwórz produkt cyfrowy, ustaw cenę w PLN i skonfiguruj automatyczne udostępnianie PDF po opłaceniu. Pełny plik wgraj tylko na platformę sprzedażową.
2. W public/oferta.js wklej adres koszyka w pole koszyk. Wpisz cenę liczbowo z kropką dziesiętną, sposób dostawy zgodny z ustawieniami platformy, dane sprzedawcy, kontakt oraz trzy pełne linki HTTPS do dokumentów. Wszystkie pola są publiczne. Nie wpisuj kluczy ani haseł.
3. Po uzupełnieniu wszystkich pól przyciski Kup teraz kierują do koszyka. Sprawdź cenę, dokumenty, poprawność adresu i dostarczenie pliku w trybie testowym platformy przed rozpoczęciem sprzedaży. Strona sama nie sprawdza działania usług zewnętrznych.
