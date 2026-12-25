# Zrozum test. Nie kuj odpowiedzi.

Lokalnie uruchom `python3 -m http.server 3000 --directory public`. W Netlify połącz repozytorium lub przeciągnij katalog public. Bez kompilacji.

## Uruchomienie sprzedaży
1. W Naffy utwórz produkt cyfrowy, ustaw cenę w PLN i skonfiguruj automatyczne udostępnianie PDF po opłaceniu. Pełny plik wgraj tylko na platformę sprzedażową.
2. Cena i adresy odnośników oznaczonych data-buy znajdują się w public/index.html. Przy zmianie oferty zaktualizuj wszystkie trzy linki i cenę zgodnie z Naffy.
3. W public/oferta.js uzupełnij sposób dostawy, sprzedawcę, kontakt i adresy HTTPS dokumentów. Linki zakupowe są aktywne niezależnie od tych pól. Sprawdź dostarczenie PDF w Naffy.
