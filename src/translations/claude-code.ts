// Tłumaczenia przykładowych zdań z examples/claude-code.ts. Format: angielski | polskie tłumaczenie zdania
export const TRANSLATIONS_CLAUDE_CODE = `
## Claude Code
terminal | Otwieram terminal w folderze projektu i wpisuję „claude”, żeby zacząć sesję.
command line | Wielu programistów woli wiersz poleceń, bo jest szybszy niż klikanie po menu.
command | Wpisz polecenie „npm test”, żeby sprawdzić, czy po zmianie wszystko nadal działa.
prompt | Napisałam krótki prompt z opisem błędu, a Claude znalazł problem w minutę.
shell | Na Windowsie domyślną powłoką jest PowerShell, ale można też używać Git Bash.
working directory | Claude może czytać i edytować pliki w katalogu roboczym bez pytania za każdym razem.
directory | Utwórz nowy katalog na przykłady, żeby nie pomieszały się z głównym kodem.
path | Błąd mówi, że ścieżka jest niepoprawna, bo w nazwie folderu jest literówka.
file | Claude otworzył plik, znalazł zepsutą funkcję i zaproponował poprawkę.
codebase | Zanim cokolwiek zmienił, Claude przejrzał kod projektu, żeby zrozumieć, jak działa.
project | Każdy projekt może mieć własny plik CLAUDE.md z zasadami dla tego konkretnego kodu.
session | Rano zaczęłam nową sesję, żeby stara rozmowa nie przeszkadzała.
conversation | Rozmowa zrobiła się naprawdę długa, więc użyłam /compact, żeby ją streścić.
Thinking… | Napis „Thinking…” („Myślę…”) był na ekranie przez kilka sekund, zanim Claude odpowiedział.
Working… | Terminal pokazywał „Working…” („Pracuję…”), kiedy Claude uruchamiał testy w tle.
Reading | Było napisane „Reading src/db.ts” („Czytam src/db.ts”), więc wiedziałam, że Claude przegląda kod bazy danych.
Searching | Claude przeszukiwał cały projekt, żeby znaleźć każde miejsce, w którym używano tej funkcji.
Writing | Kiedy zobaczyłam na ekranie „Writing” („Zapisuję”), wiedziałam, że Claude tworzy nowy plik.
Running | „Running npm run build” („Uruchamiam npm run build”) oznacza, że Claude sprawdza, czy projekt nadal się buduje.
Read file | Narzędzie do czytania plików pozwala Claude'owi oglądać kod bez zmieniania czegokolwiek.
Write file | Claude użył narzędzia do zapisu plików, żeby utworzyć nowy test migracji.
Edit file | Narzędziem do edycji plików Claude zmienia tylko te linie, które trzeba poprawić.
Create file | Poprosiłam Claude'a, żeby utworzył plik z pięćdziesięcioma nowymi słówkami do kategorii o podróżach.
Update | Claude wyświetlił komunikat „Update” („Aktualizacja”) ze zmianami, które wprowadził w pliku konfiguracyjnym.
Search | Użyj wyszukiwania, żeby znaleźć każdy plik, w którym pojawia się stara nazwa kategorii.
Run | Uruchom serwer deweloperski i otwórz stronę w przeglądarce, żeby zobaczyć zmianę.
tool | Claude wybiera odpowiednie narzędzie do każdego kroku, na przykład czytanie, wyszukiwanie albo uruchamianie polecenia.
tool call | Każde wywołanie narzędzia jest widoczne w terminalu, więc dokładnie widzisz, co robi Claude.
tool use | Korzystanie z narzędzi pozwala Claude'owi wykonywać prawdziwą pracę, a nie tylko podpowiadać kod w oknie czatu.
permission | Claude prosi o pozwolenie, zanim uruchomi polecenia, które mogłyby zmienić coś ważnego.
Do you want to proceed? | Przed usunięciem starych plików Claude zapytał: „Do you want to proceed?” („Czy chcesz kontynuować?”).
Do you want to make this edit? | Claude pokazał zmianę na czerwono i zielono i zapytał: „Do you want to make this edit?” („Czy chcesz wprowadzić tę zmianę?”).
Yes | Wybrałam „Yes” („Tak”), bo zmiana wyglądała dokładnie tak, jak chciałam.
No | Wybrałam „No” („Nie”), bo nie chciałam jeszcze, żeby Claude ruszał plik bazy danych.
Yes, and don't ask again | Dla npm test wybrałam „Yes, and don't ask again” („Tak i nie pytaj więcej”), bo jego uruchamianie jest zawsze bezpieczne.
No, and tell Claude what to do differently | Wybrałam „No, and tell Claude what to do differently” („Nie, i powiedz Claude'owi, co zrobić inaczej”) i wyjaśniłam, że chcę krótszych zdań.
allow | W ustawieniach możesz zezwolić na niektóre polecenia, żeby Claude nie pytał o nie za każdym razem.
deny | Dodałam polecenie wdrożenia do listy zabronionych, więc Claude nigdy nie uruchomi go przez przypadek.
approve | Przeczytaj plan uważnie, zanim go zatwierdzisz.
reject | Odrzuciłam pierwszą propozycję, bo zmieniała za dużo plików naraz.
accept edits | Kiedy jestem pewna zadania, przełączam na akceptowanie zmian, żeby nie zatwierdzać każdej z osobna.
auto-accept | Z włączonym automatycznym akceptowaniem Claude może edytować pliki, nie zatrzymując się, żeby zapytać.
plan mode | W trybie planowania Claude tylko czyta kod i przygotowuje plan, niczego nie zmieniając.
auto mode | W trybie automatycznym Claude sam pracuje nad zadaniem i pyta tylko o ryzykowne działania.
Here is Claude's plan | Pojawił się napis „Here is Claude's plan” („Oto plan Claude'a”), a pod nim lista pięciu kroków.
Would you like to proceed? | Po pokazaniu planu Claude zapytał: „Would you like to proceed?” („Czy chcesz kontynuować?”).
interrupt | W każdej chwili możesz przerwać Claude'owi, jeśli widzisz, że idzie w złym kierunku.
Interrupted by user | Po naciśnięciu Escape pojawił się komunikat „Interrupted by user” („Przerwane przez użytkownika”).
press Esc to interrupt | Kiedy Claude pracuje, na dole widnieje podpowiedź „press Esc to interrupt” („naciśnij Esc, aby przerwać”).
press Enter to continue | Kiedy pojawiło się podsumowanie, musiałam nacisnąć Enter, żeby kontynuować.
shortcut | Skrót klawiszowy Shift i Tab przełącza między różnymi trybami.
slash command | Polecenie z ukośnikiem zaczyna się od ukośnika, na przykład /help albo /clear.
/help | Wpisz /help, żeby zobaczyć listę wszystkich dostępnych poleceń.
/clear | Użyłam /clear, żeby zacząć od nowa, bo stara rozmowa dotyczyła innej funkcji.
/compact | Kiedy kontekst jest prawie pełny, /compact robi krótkie podsumowanie i zwalnia miejsce.
/init | Uruchom /init w nowym projekcie, a Claude napisze plik CLAUDE.md z opisem kodu.
/model | Użyłam /model, żeby przy prostych zadaniach przełączyć się na szybszy model.
/resume | Dzięki /resume możesz wrócić do wczorajszej rozmowy i kontynuować tam, gdzie skończyłaś.
/config | Otwórz /config, żeby zmienić motyw albo inne ustawienia.
/cost | Wpisz /cost, żeby zobaczyć, ile do tej pory kosztowała bieżąca sesja.
/memory | Użyj /memory, żeby otworzyć plik, w którym Claude zapisuje notatki o twoich preferencjach.
/review | Przed scaleniem uruchomiłam /review i znalazło błąd w migracji.
context | Claude czyta tylko potrzebne pliki, więc kontekst nie zapełnia się zbyt szybko.
context window | Duże okno kontekstu oznacza, że Claude może naraz mieć w pamięci dużo kodu.
context left | Pasek stanu pokazuje, ile kontekstu zostało, zanim Claude będzie musiał go skompaktować.
compacting conversation | „Compacting conversation” („Kompaktowanie rozmowy”) oznacza, że Claude streszcza wcześniejsze wiadomości, żeby zaoszczędzić miejsce.
summary | Po skończonej pracy Claude napisał krótkie podsumowanie wszystkiego, co zmienił.
memory | Dzięki pamięci Claude pamięta, że wolę odpowiedzi po polsku.
CLAUDE.md | Zasady ochrony zapisanych słówek zapisałyśmy w CLAUDE.md, żeby Claude nigdy o nich nie zapomniał.
instructions | Jasne instrukcje w CLAUDE.md oszczędzają powtarzania tych samych rzeczy w każdej sesji.
settings | W pliku ustawień projektu możesz zmienić, które polecenia są dozwolone.
configuration | Konfiguracja jest zapisana w pliku JSON w folderze .claude.
hook | Dodaliśmy hook, który po każdej edycji automatycznie uruchamia formater.
skill | Skill to pakiet instrukcji, który uczy Claude'a, jak wykonać konkretne zadanie.
plugin | Zainstalowałam wtyczkę, która dodaje nowe polecenie do pisania informacji o wydaniu.
MCP server | Serwer MCP pozwala Claude'owi czytać zgłoszenia z naszego narzędzia do zarządzania projektami.
agent | Agent sam przeczytał kod, napisał poprawkę i uruchomił testy.
subagent | Claude uruchomił subagenta, żeby przeszukał setki plików, a sam w tym czasie planował zmianę.
background task | Build działa jako zadanie w tle, więc w międzyczasie możemy dalej rozmawiać.
run in background | Poprosiłam Claude'a, żeby uruchamiał w tle wszystko, co trwa dłużej niż minutę, na przykład pełny zestaw testów.
todo list | Claude zrobił listę zadań z sześcioma krokami i odhaczał każdy, kiedy go skończył.
task | Zadanie okazało się większe, niż się spodziewaliśmy, więc Claude podzielił je na mniejsze kroki.
in progress | Drugi krok jest oznaczony jako „w trakcie”, kiedy Claude pisze testy.
completed | Wszystkie kroki z listy zostały ukończone w mniej więcej dwadzieścia minut.
pending | Dwa zadania wciąż czekają, bo zależą od zmiany w bazie danych.
done | Kiedy wszystko było gotowe, Claude jeszcze raz uruchomił build, żeby się upewnić.
failed | Polecenie się nie powiodło, bo pakiet nie był zainstalowany.
error | Claude uważnie przeczytał błąd i odkrył, że brakuje nawiasu.
warning | Ostrzeżenie nie było poważne, ale Claude i tak je naprawił.
Error: file not found | Pojawił się komunikat „Error: file not found” („Błąd: nie znaleziono pliku”), bo podałam złą nazwę pliku.
No such file or directory | Terminal napisał „No such file or directory” („Nie ma takiego pliku ani katalogu”), bo byliśmy w złym folderze.
Permission denied | „Permission denied” („Brak uprawnień”) oznacza, że twój użytkownik nie może zmieniać tego pliku.
command not found | Dostałam komunikat „command not found” („nie znaleziono polecenia”), bo na nowym laptopie nie było zainstalowanego Node'a.
exit code | Kod wyjścia równy zero oznacza, że polecenie zakończyło się bez błędów.
timeout | Test przekroczył limit czasu, bo za długo czekał na serwer.
timed out | Zapytanie przekroczyło limit czasu, więc Claude spróbował ponownie kilka sekund później.
retry | Jeśli połączenie się zerwie, po prostu ponów ostatnie polecenie.
retrying | Kilka razy pojawił się komunikat „retrying” („ponawiam”), a potem zapytanie w końcu się udało.
rate limit | Przekroczyliśmy limit zapytań, więc Claude musiał poczekać minutę, zanim mógł kontynuować.
usage limit | Wyczerpałam dzienny limit użycia, więc będę kontynuować jutro rano.
overloaded | Usługa była przez kilka minut przeciążona, więc odpowiedzi przychodziły powoli.
connection | Jeśli Claude przestanie odpowiadać, sprawdź połączenie z internetem.
API error | Pojawił się błąd API, ale po krótkiej chwili wszystko znowu działało.
log in | Za pierwszym razem, kiedy używasz Claude Code, musisz zalogować się na swoje konto.
log out | Wyloguj się na wspólnym komputerze, żeby nikt inny nie mógł korzystać z twojego konta.
authenticate | Otworzyła się przeglądarka, żebym mogła się uwierzytelnić i połączyć terminal z moim kontem.
token usage | Długie pliki zwiększają zużycie tokenów, więc lepiej wskazać Claude'owi dokładne miejsce.
cost | Koszt sesji był dużo niższy, niż się spodziewałam.
output | Wynik polecenia testowego był bardzo długi, ale nie przechodził tylko jeden test.
truncated | Wynik został obcięty, więc Claude uruchomił polecenie jeszcze raz z filtrem.
diff | Claude pokazał mi różnice, z usuniętymi liniami na czerwono i dodanymi na zielono.
added lines | Dodane linie zawierają nową wersję bazy danych i test do niej.
removed lines | Nie ma usuniętych linii, bo Claude tylko dodał nowy kod.
line | Błąd jest w linii czterdziestej drugiej, w funkcji, która zapisuje słówko.
changes | Przed commitem Claude wymienił wszystkie zmiany i wyjaśnił każdą z nich.
unchanged | Stare wersje bazy danych pozostają niezmienione, dokładnie tak, jak mówią instrukcje.
overwrite | Uważaj, zapisanie tego pliku nadpisze twoją starą wersję.
undo | Jeśli zmiana ci się nie podoba, możesz ją cofnąć i spróbować innego podejścia.
rewind | Użyłam przewijania wstecz, żeby wrócić do momentu, zanim Claude zmienił układ.
checkpoint | Claude Code zapisuje punkt kontrolny przed każdą edycją, więc zawsze możesz wrócić.
restore | Przywróciliśmy poprzednią wersję pliku z punktu kontrolnego.
git | Dzięki gitowi zawsze widzimy, kto zmienił kod i dlaczego.
repository | Cały projekt jest zapisany w repozytorium git na moim laptopie.
commit | Poprosiłam Claude'a, żeby zrobił commit zmian, kiedy wszystkie testy przejdą.
commit message | Claude napisał jasny opis commita, wyjaśniający, co się zmieniło i dlaczego.
branch | Utwórz nową gałąź na ten eksperyment, żeby główny kod był bezpieczny.
main branch | Nigdy nie wypychaj nieprzetestowanego kodu bezpośrednio do głównej gałęzi.
push | Po commicie wypchnęłam zmiany, żeby nowa wersja mogła zostać opublikowana.
pull | Zanim zaczniesz pracę, pobierz najnowsze zmiany, żeby uniknąć konfliktów.
pull request | Claude otworzył pull request z opisem wszystkich zmian.
merge | Możemy scalić gałąź, kiedy przegląd się skończy.
merge conflict | Claude rozwiązał konflikt scalania, zachowując oba zestawy zmian.
staged changes | git status pokazuje zmiany w poczekalni, które trafią do następnego commita.
untracked files | Nowe pliki z przykładami są nieśledzone, dopóki nie dodasz ich do gita.
working tree | Czyste drzewo robocze oznacza, że nie ma zmian, które nie zostały zatwierdzone.
clean | Drzewo robocze jest czyste, więc to dobry moment, żeby zacząć nową funkcję.
worktree | Claude użył osobnego worktree, więc jego eksperymenty nie dotknęły moich plików.
install | Zainstaluj zależności, zanim pierwszy raz uruchomisz projekt.
dependencies | Projekt ma bardzo mało zależności, dzięki czemu łatwo go utrzymać.
build | Uruchom build, żeby utworzyć pliki, które zostaną opublikowane.
build succeeded | „Build succeeded” („Build zakończony sukcesem”) oznacza, że projekt jest gotowy do wdrożenia.
build failed | Build się nie powiódł, bo jeden z importów wskazywał na plik, który nie istniał.
test | Claude napisał test, który sprawdza, czy każde przykładowe zdanie pasuje do prawdziwego słówka.
tests passed | Wszystkie testy przeszły, więc czułam się bezpiecznie, publikując nową wersję.
tests failed | Po zmianie dwa testy nie przeszły, więc Claude wrócił, żeby to zbadać.
run the tests | Zawsze uruchamiaj testy, zanim opublikujesz nową wersję aplikacji.
lint | Uruchom lint, żeby znaleźć nieużywane zmienne i drobne problemy ze stylem.
type check | Sprawdzanie typów wykryło miejsce, w którym liczba była użyta jako ciąg znaków.
dev server | Serwer deweloperski automatycznie przeładowuje stronę, kiedy zapisujesz plik.
deploy | Wdrażamy aplikację po sprawdzeniu, że stare dane przetrwały migrację.
fix | Poprawka to była tylko jedna linijka, ale znalezienie problemu zajęło godzinę.
bug | Claude znalazł błąd, przez który fiszki pokazywały złe tłumaczenie.
refactor | Poprosiłam Claude'a, żeby zrefaktoryzował długą funkcję na trzy mniejsze.
implement | Claude potrafi zaimplementować całą funkcję, od bazy danych po interfejs użytkownika.
feature | Nowa funkcja dodaje przykładowe zdania do każdej fiszki.
investigate | Zanim cokolwiek naprawił, Claude postanowił zbadać, dlaczego test nie przechodzi.
root cause | Główną przyczyną problemu była stara wersja biblioteki.
let me check | „Najpierw sprawdzę plik bazy danych” – powiedział Claude, zanim zaproponował jakiekolwiek zmiany.
let me look at | „Zobaczę, jak zapisywane są słówka” – napisał Claude i otworzył plik.
I'll start by | „Zacznę od przeczytania testów, żeby zrozumieć oczekiwane zachowanie” – wyjaśnił Claude.
I found the issue | „Znalazłem problem” – powiedział Claude – „nazwa kategorii miała dodatkową spację”.
the issue is | Problem polega na tym, że funkcja uruchamia się, zanim dane skończą się ładować.
issue | Założyłam na GitHubie zgłoszenie opisujące problem z trybem ciemnym.
now let me | „Teraz uruchomię testy, żeby upewnić się, że nic się nie zepsuło” – napisał Claude.
I've updated | „Zaktualizowałem migrację i dodałem do niej test” – zameldował Claude na koniec.
verify | Zawsze sprawdzaj, czy po aktualizacji stare dane wciąż są na miejscu.
works as expected | Po poprawce aplikacja działa zgodnie z oczekiwaniami i na telefonie, i na laptopie.
edge case | Claude obsłużył też przypadek brzegowy, w którym użytkowniczka usunęła kategorię.
approach | Claude zaproponował prostsze podejście, które wymagało mniej zmian w bazie danych.
trade-off | Kompromis polega na tym, że aplikacja jest trochę większa, ale działa offline.
recommend | Zalecam uruchomienie testu migracji przed publikacją, tak dla bezpieczeństwa.
suggestion | Claude zasugerował podzielenie długiej listy na kilka mniejszych plików.
optional | Nowe pole jest opcjonalne, więc stare słówka bez niego wciąż działają idealnie.
required | Tytuł jest wymagany, więc formularz nie pozwoli zapisać pustej kategorii.
deprecated | To polecenie jest przestarzałe i zostanie usunięte w następnej wersji.
experimental | Ta funkcja jest wciąż eksperymentalna, więc może się zmienić albo zniknąć.
default | Domyślnie Claude prosi o pozwolenie przed edycją jakiegokolwiek pliku.
enable | Włącz tryb ciemny w ustawieniach, jeśli pracujesz późno w nocy.
disable | Możesz wyłączyć powiadomienia, jeśli rozpraszają cię w pracy.
toggle | Naciśnij skrót, żeby przełączać się między trybem planowania a zwykłym trybem.
expand | Kliknij strzałkę, żeby rozwinąć szczegóły wywołania narzędzia.
collapse | Zwiń długi wynik, żeby rozmowę łatwiej się czytało.
scroll up | Przewiń w górę, żeby zobaczyć plan, który Claude napisał na początku.
copy to clipboard | Kliknij małą ikonę obok proponowanego polecenia, żeby skopiować je do schowka.
paste | Możesz wkleić zrzut ekranu bezpośrednio do terminala, żeby pokazać Claude'owi problem.
screenshot | Wysłałam Claude'owi zrzut ekranu zepsutego układu na moim iPhonie.
attach | Możesz załączyć obrazek do wiadomości, żeby dokładnie pokazać, co jest nie tak.
upgrade | Regularnie aktualizuj Claude Code, żeby mieć najnowsze funkcje i poprawki.
version | Sprawdź, jaką wersję masz zainstalowaną, uruchamiając „claude --version”.
Welcome back! | Następnego ranka, kiedy uruchomiłam Claude Code, na ekranie pojawiło się „Welcome back!” („Witaj ponownie!”).
Tips for getting started | Sekcja „Tips for getting started” („Wskazówki na początek”) proponuje uruchomienie /init w nowym projekcie.
What's new | Lista „What's new” („Co nowego”) pokazuje funkcje dodane w ostatniej aktualizacji.
`;
