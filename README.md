# TV Dart (tvdart.vercel.app)

Ekran pod telewizor: mecze na żywo z jednego turnieju w Nakka (n01darts) z wyróżnieniem 180, 171, high finishy 100+ i legów do 18 lotka.

- `/` – ekran TV (1920×1080, skaluje się do każdego ekranu). Gdy mecze się nie mieszczą, strony zmieniają się co 15 s. Karty stoją wg numeru tarczy. Na dole przewija się pasek: „Za chwilę” (następne mecze i kto liczy, wolne tarcze najpierw) i wyniki.
- Po turnieju godzinę widać podium, potem najbliższy turniej z terminarza LSDD (`/api/terminy`).
- `/admin` – panel: wklejasz link do turnieju z Nakka, ekran przełącza się w ok. 20 s (bez przebudowy strony).
- Turniej drużynowy (w Nakka `team_games` = 1): na karcie nazwa drużyny i pod nią grający zawodnik (z `match/live`), wyróżnienia przypisane do zawodników. Singiel działa jak dotąd.
- Do testów: `/?t=t_XXXX_1234` pokazuje dany turniej bez zmiany ustawień; dopisz `&test=1`, żeby pokazać też mecze sprzed daty turnieju w Nakka (np. test kilka dni przed turniejem).

## Vercel – zmienne środowiskowe
- `ADMIN_HASLO` – hasło do panelu
- `GITHUB_TOKEN` – token GitHub (Contents: Read and write) do tego repozytorium
- `GITHUB_REPO` – np. `erowery/DartDebicaTV`

Zapis turnieju zmienia tylko `ustawienia.json`; `vercel.json` (ignoreCommand) pomija wtedy przebudowę.

## Wygląd „Tarcza” (grudzień 2026)
Kolory i czcionki są w `tarcza.css` (ładowany po `tv.css`), logo w plikach `img/*-tarcza.png`. Pełny kolor połowy karty = rzuca. Powrót do granatu i turkusu: cofnąć commit z tą zmianą (stan sprzed: 66892e6).
