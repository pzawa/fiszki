// Tłumaczenia przykładowych zdań z examples/wcag.ts. Format: angielski | polskie tłumaczenie zdania
export const TRANSLATIONS_WCAG = `
## WCAG i dostępność cyfrowa
accessibility | Dostępność powinna być częścią procesu projektowania od pierwszego dnia, a nie poprawką na końcu.
accessible | Przebudowaliśmy formularz rezerwacji, żeby był dostępny dla osób korzystających tylko z klawiatury.
inaccessible | Stara strona logowania była zupełnie niedostępna dla użytkowników czytników ekranu.
digital accessibility | Dostępność cyfrowa oznacza, że każdy może korzystać ze stron i aplikacji, niezależnie od niepełnosprawności.
a11y | Nasz zespół co tydzień robi przegląd a11y, podczas którego razem testujemy nowe komponenty.
WCAG | Większość publicznych stron internetowych w UE musi spełniać wymagania WCAG na poziomie AA.
guideline | Każda wytyczna WCAG dzieli się na kilka testowalnych kryteriów sukcesu.
success criterion | Ten przycisk nie spełnia kryterium sukcesu dotyczącego minimalnego rozmiaru celu.
success criteria | Raport z audytu wymienia wszystkie kryteria sukcesu, których strona nie spełnia.
conformance | Pełna zgodność z WCAG jest trudna do osiągnięcia na dużej, starej stronie.
conformance level | Klient zapytał, jaki poziom zgodności osiągnie nowa aplikacja.
Level A | Poziom A obejmuje najbardziej podstawowe wymagania, takie jak alternatywy tekstowe dla obrazków.
Level AA | Poziom AA to standard wymagany przez większość przepisów, więc to nasz cel w każdym projekcie.
Level AAA | Poziom AAA jest bardzo rygorystyczny i rzadko wymaga się go dla całej strony.
compliance | Zgodność z przepisami jest ważna, ale prawdziwa użyteczność dla ludzi liczy się jeszcze bardziej.
compliant | Firma twierdziła, że strona jest zgodna z wymaganiami, ale nie przeszła połowy naszych testów.
European Accessibility Act | Europejski akt o dostępności wymaga, by od 2025 roku wiele sklepów internetowych było dostępnych.
accessibility statement | Każda instytucja publiczna w Polsce musi opublikować na swojej stronie deklarację dostępności.
accessibility audit | Audyt dostępności wykazał ponad dwieście problemów, głównie z formularzami i kontrastem.
assistive technology | Technologie wspomagające to między innymi czytniki ekranu, lupy ekranowe i specjalne klawiatury.
screen reader | Czytnik ekranu czyta na głos zawartość strony, w tym przyciski i linki.
screen magnifier | Używa lupy ekranowej, żeby powiększać tekst nawet czterokrotnie.
braille display | Czyta maile na monitorze brajlowskim, który zmienia punkty pod jego palcami.
voice control | Dzięki sterowaniu głosowemu zamiast myszki można powiedzieć „kliknij Wyślij”.
switch access | Osoby z ograniczoną możliwością ruchu mogą sterować telefonem jednym przyciskiem dzięki obsłudze przełącznikami.
eye tracking | Śledzenie wzroku pozwala niektórym użytkownikom poruszać kursorem samym spojrzeniem na ekran.
VoiceOver | Włącz VoiceOver na iPhonie i spróbuj zamówić pizzę, nie patrząc na ekran.
TalkBack | Przetestowaliśmy aplikację z TalkBackiem na telefonie z Androidem i znaleźliśmy kilka przycisków bez etykiet.
NVDA | NVDA to darmowy czytnik ekranu, więc świetnie nadaje się do testów na Windowsie.
JAWS | Wielu niewidomych pracowników biurowych używa JAWS-a, więc zawsze testujemy w nim ważne formularze.
rotor | Za pomocą pokrętła VoiceOver można przeskakiwać między nagłówkami, linkami albo polami formularza.
swipe | Przesuń jednym palcem w prawo, żeby przejść do następnego elementu na ekranie.
double tap | Przy włączonym VoiceOver stukasz dwukrotnie w dowolnym miejscu ekranu, żeby aktywować zaznaczony przycisk.
disability | Mniej więcej co czwarta dorosła osoba żyje z jakąś niepełnosprawnością.
person with a disability | Osoba z niepełnosprawnością powinna móc zarezerwować bilet online tak jak każdy inny.
visual impairment | Użytkownicy z niepełnosprawnością wzroku często polegają na wysokim kontraście i dużym tekście.
blind | Mój niewidomy kolega z pracy najszybciej z całego zespołu porusza się po stronach.
low vision | Osoby słabowidzące często powiększają stronę do dwustu procent albo więcej.
color blindness | Z powodu daltonizmu niektórzy użytkownicy nie odróżniają czerwonych i zielonych ikon statusu.
hearing impairment | Filmy bez napisów wykluczają osoby z niepełnosprawnością słuchu.
deaf | Wiele osób głuchych woli treści w języku migowym niż napisy.
hard of hearing | Mój dziadek niedosłyszy, więc zawsze ogląda telewizję z włączonymi napisami.
motor impairment | Użytkownikom z niepełnosprawnością ruchową wciśnięcie małych przycisków może sprawiać ogromną trudność.
cognitive disability | Prosty język i przejrzysty układ pomagają osobom z niepełnosprawnością poznawczą.
dyslexia | Krótkie akapity i czytelne fonty ułatwiają czytanie osobom z dysleksją.
neurodivergent | Wielu neuroatypowych użytkowników rozpraszają automatycznie odtwarzane filmy i animacje.
temporary disability | Złamana ręka to tymczasowa niepełnosprawność, która zmienia sposób korzystania z telefonu.
situational disability | Trzymanie dziecka na jednej ręce to niepełnosprawność sytuacyjna, kiedy używasz telefonu.
inclusive design | Projektowanie włączające zaczyna się od pytania, kogo nasze decyzje mogą wykluczyć.
universal design | Projektowanie uniwersalne dąży do tworzenia produktów, które działają dla jak największej liczby osób.
barrier | CAPTCHA bez wersji dźwiękowej to poważna bariera dla niewidomych użytkowników.
POUR principles | Zasady POUR pomagają wyjaśnić WCAG czterema prostymi słowami.
perceivable | Treść musi być postrzegalna, więc film potrzebuje napisów dla osób, które go nie słyszą.
operable | Każda funkcja musi być obsługiwana z klawiatury, a nie tylko myszką.
understandable | Komunikaty o błędach powinny być zrozumiałe, a nie być tylko czerwoną ramką wokół pola.
robust | Solidny kod dobrze współpracuje z obecnymi i przyszłymi technologiami wspomagającymi.
text alternative | Każdy znaczący obrazek potrzebuje alternatywy tekstowej, która opisuje jego cel.
alt text | Dobry tekst alternatywny opisuje to, co ważne na obrazku, a nie każdy drobny szczegół.
decorative image | Obrazek dekoracyjny, na przykład wzór w tle, powinien być pomijany przez czytniki ekranu.
informative image | Obrazek informacyjny, na przykład wykres, potrzebuje opisu danych, które przedstawia.
empty alt | Dla obrazków dekoracyjnych użyj pustego alta, żeby czytniki ekranu je pomijały.
caption | Podpis pod zdjęciem wyjaśnia, kto jest na zdjęciu i gdzie zostało zrobione.
captions | Napisy pomagają osobom głuchym, ale też ludziom oglądającym filmy w hałaśliwym autobusie.
closed captions | Napisy możesz włączyć, klikając przycisk CC w odtwarzaczu.
subtitles | Napisy z tłumaczeniem przekładają dialogi, ale nie opisują dźwięków, takich jak muzyka czy śmiech.
transcript | Pod podcastem dodaliśmy pełną transkrypcję, żeby ludzie mogli go zamiast tego przeczytać.
audio description | Audiodeskrypcja mówi niewidomym widzom, co dzieje się na ekranie między dialogami.
sign language | Przemówienie prezydenta transmitowano z tłumaczem języka migowego w rogu ekranu.
autoplay | Automatycznie odtwarzane filmy z dźwiękiem mogą sprawić, że użytkownicy czytników ekranu nic nie słyszą.
pause, stop, hide | Ruchome karuzele muszą mieć przyciski pauzy, zatrzymania i ukrycia, żeby można było wyłączyć ruch.
flashing content | Treści migające częściej niż trzy razy na sekundę mogą wywołać napad padaczki.
seizure | Film z szybko migającymi światłami może wywołać napad u osób z padaczką fotogenną.
motion sensitivity | Osoby wrażliwe na ruch mogą odczuwać mdłości, kiedy strona ma duże efekty paralaksy.
reduced motion | Wyłączamy większość animacji, kiedy użytkownik włączył w systemie ograniczenie ruchu.
color contrast | Jasnoszary tekst na białym tle często nie spełnia wymagań dotyczących kontrastu kolorów.
contrast ratio | Współczynnik kontrastu między tekstem przycisku a jego tłem wynosi tylko dwa do jednego.
4.5:1 | Zwykły tekst musi mieć współczynnik kontrastu z tłem co najmniej 4,5:1.
3:1 | Duże nagłówki i ikony muszą mieć współczynnik kontrastu co najmniej 3:1.
foreground | Kolor pierwszego planu linków jest zbyt jasny, żeby dało się je przeczytać na beżowym tle.
background | Unikaj umieszczania tekstu na pstrokatym zdjęciu w tle, bardzo trudno go przeczytać.
large text | Według WCAG duży tekst ma co najmniej osiemnaście punktów albo czternaście, jeśli jest pogrubiony.
use of color | Nie polegaj wyłącznie na kolorze, dodaj ikonę albo tekst, żeby pokazać błędy.
legibility | Cienkie, ozdobne fonty wyglądają elegancko, ale ich czytelność jest często słaba.
readability | Poprawiliśmy przystępność tekstu, używając krótszych zdań i większej liczby nagłówków.
plain language | Pisanie prostym językiem pomaga wszystkim, nie tylko osobom z niepełnosprawnościami.
easy-to-read | Miasto opublikowało wersję swojego przewodnika w tekście łatwym do czytania dla osób z niepełnosprawnością intelektualną.
reading level | Poziom trudności artykułu był o wiele za wysoki dla szerokiego grona odbiorców.
abbreviation | Kiedy pierwszy raz używasz skrótu, napisz, co oznacza.
jargon | Nasze strony pomocy były pełne technicznego żargonu, którego klienci nie rozumieli.
resize text | Użytkownicy muszą móc powiększyć tekst do dwustu procent bez utraty treści.
zoom | Kiedy powiększam tę stronę, menu zasłania pół ekranu.
reflow | Dzięki dopasowaniu treści strona mieści się na wąskim ekranie bez przewijania w poziomie.
horizontal scrolling | Przewijanie w poziomie jest bardzo męczące dla osób, które mocno powiększają stronę.
text spacing | Układ się rozsypał, kiedy na potrzeby testów zwiększyliśmy odstępy w tekście.
line height | Większa interlinia sprawia, że długie akapity czyta się dużo łatwiej.
orientation | Aplikacja nie powinna wymuszać orientacji pionowej, niektórzy użytkownicy mają tablet przymocowany do wózka.
keyboard accessible | Każde menu, przycisk i pole formularza musi być dostępne z klawiatury.
keyboard navigation | Wypróbuj nawigację klawiaturą na własnej stronie, używając tylko klawiszy Tab i Enter.
keyboard trap | Odtwarzacz wideo był pułapką klawiaturową, kiedy weszło się do niego Tabem, nie dało się z niego wyjść.
focus | Kiedy otwiera się okno dialogowe, fokus powinien przejść na jego pierwszy interaktywny element.
focus visible | Widoczny fokus oznacza, że osoby korzystające z klawiatury zawsze widzą, gdzie są na stronie.
focus indicator | Projektanci często usuwają wskaźnik fokusu, bo uważają, że brzydko wygląda.
focus order | Kolejność fokusu przeskakiwała z nagłówka prosto do stopki, co bardzo dezorientowało.
focus trap | Okno modalne potrzebuje pułapki fokusu, żeby fokus klawiatury nie uciekał za nie.
focus management | Dobre zarządzanie fokusem jest niezbędne w aplikacjach jednostronicowych.
focus not obscured | Niezasłonięty fokus oznacza, że przyklejona stopka nigdy nie może zakrywać elementu z fokusem.
tab order | Kolejność tabulacji powinna odpowiadać wizualnej kolejności na stronie.
tabindex | Unikaj dodatniego tabindexu, bo psuje naturalną kolejność na stronie.
skip link | Link pomijający pojawia się, kiedy pierwszy raz naciśniesz Tab na stronie.
skip to main content | Link „przejdź do treści głównej” oszczędza użytkownikom klawiatury przechodzenia Tabem przez całe menu.
bypass blocks | Punkty orientacyjne i linki pomijające pomagają użytkownikom ominąć powtarzające się bloki treści.
shortcut | Aplikacja ma skrót klawiszowy do wyszukiwania, ale nigdzie nie jest opisany.
character key shortcuts | Skróty jednoznakowe mogą się przypadkowo uruchomić, kiedy mówią użytkownicy sterowania głosowego.
timing adjustable | Regulowany czas oznacza, że użytkownicy mogą poprosić o więcej czasu, zanim formularz wygaśnie.
time limit | Rezerwacja biletów miała pięciominutowy limit czasu, co dla wielu użytkowników było za krótko.
session timeout | Ostrzegaj użytkowników przed wygaśnięciem sesji i pozwól im przedłużyć ją jednym kliknięciem.
pointer gestures | Złożone gesty wskaźnikiem, takie jak szczypanie, potrzebują prostej alternatywy, na przykład przycisków.
pointer cancellation | Dzięki możliwości anulowania akcji wskaźnikiem akcja następuje po puszczeniu, więc wciąż można odsunąć palec.
target size | Rozmiar celu tych ikon jest za mały dla osób z drżeniem rąk.
touch target | Każdy cel dotykowy powinien mieć co najmniej dwadzieścia cztery na dwadzieścia cztery piksele.
dragging movements | Sortowanie listy wymagało przeciągania, więc dodaliśmy też przyciski w górę i w dół.
motion actuation | Potrząśnięcie telefonem, żeby cofnąć, to uruchamianie ruchem i potrzebuje alternatywy.
semantic HTML | Semantyczny HTML daje ci mnóstwo dostępności za darmo.
heading | Każda sekcja artykułu zaczyna się od jasnego nagłówka, który opisuje jej treść.
heading structure | Użytkownicy czytników ekranu często przeglądają strukturę nagłówków, żeby zrozumieć stronę.
heading level | Nie pomijaj poziomu nagłówka tylko dlatego, że podoba ci się rozmiar mniejszego nagłówka.
landmark | Element nav tworzy punkt orientacyjny, do którego użytkownicy czytników ekranu mogą przeskoczyć.
region | Każdy ważny obszar strony powinien mieć jasną etykietę.
main content | Główna treść strony powinna znajdować się w elemencie main.
navigation | Menu nawigacyjne było schowane za ikoną bez żadnej etykiety tekstowej.
page title | Dobry tytuł strony mówi użytkownikowi, gdzie jest, zanim przeczyta cokolwiek innego.
link purpose | Cel linku powinien być jasny z samego tekstu linku albo z jego kontekstu.
descriptive link text | Opisowy tekst linku, na przykład „Pobierz raport za 2025 rok”, jest dużo lepszy niż „więcej”.
click here | Lista dziesięciu linków o treści „kliknij tutaj” jest bezużyteczna dla użytkownika czytnika ekranu.
language of page | Ustaw poprawnie język strony, bo inaczej czytnik ekranu użyje złej wymowy.
lang attribute | Bez atrybutu lang VoiceOver czytał nasz polski tekst z angielskim akcentem.
consistent navigation | Spójna nawigacja oznacza, że menu jest w tym samym miejscu na każdej stronie.
consistent identification | Spójna identyfikacja oznacza, że ta sama ikona zawsze ma tę samą nazwę.
consistent help | Spójna pomoc oznacza, że link do kontaktu jest zawsze w tym samym miejscu na każdej stronie.
on focus | Przy otrzymaniu fokusu nie powinno dziać się nic nieoczekiwanego, na przykład nagłe otwarcie nowego okna.
on input | Zmiana ustawienia przy wprowadzaniu danych nie powinna bez ostrzeżenia wysyłać całego formularza.
form label | Każde pole formularza potrzebuje widocznej etykiety, a nie tylko szarego placeholdera.
label in name | Ze względu na zasadę etykiety w nazwie przycisk z napisem „Wyślij” musi też w kodzie nazywać się „Wyślij”.
placeholder | Placeholder znika, kiedy zaczynasz pisać, więc nie może zastąpić etykiety.
required field | Wyraźnie oznacz każde pole wymagane, nie tylko czerwoną gwiazdką.
instructions | Podaj jasne instrukcje przed formularzem, na przykład dotyczące formatu hasła.
input purpose | Określenie celu pola pomaga przeglądarkom automatycznie uzupełniać imię i adres.
autocomplete | Dodanie właściwych wartości autocomplete oszczędza użytkownikom z niepełnosprawnością ruchową mnóstwo pisania.
error identification | Identyfikacja błędów oznacza informowanie użytkowników, w którym polu jest problem i dlaczego.
error message | Komunikat o błędzie mówił tylko „Nieprawidłowe dane”, co nikomu nie pomogło.
error suggestion | Dobra sugestia przy błędzie mówi, co zrobić, na przykład „Wpisz datę w formacie DD-MM-RRRR”.
error prevention | Przy płatnościach zapobieganie błędom oznacza, że użytkownicy mogą najpierw sprawdzić i poprawić dane.
redundant entry | Żeby uniknąć ponownego wpisywania danych, formularz kopiuje adres dostawy do adresu rozliczeniowego.
accessible authentication | Dostępne uwierzytelnianie oznacza, że przy logowaniu użytkownicy nie muszą rozwiązywać zagadek ani zapamiętywać kodów.
CAPTCHA | Obrazkowa CAPTCHA zatrzymała boty, ale zatrzymała też każdego niewidomego klienta.
status message | Komunikat o stanie, taki jak „Dodano do koszyka”, musi zostać odczytany przez czytniki ekranu.
live region | Licznik wyników wyszukiwania umieściliśmy w regionie na żywo, żeby był odczytywany, kiedy się zmienia.
announce | Czytnik ekranu powinien ogłosić błąd od razu po wysłaniu formularza.
accessible name | Przycisk z ikoną nie miał dostępnej nazwy, więc czytnik ekranu mówił tylko „przycisk”.
name, role, value | Każda niestandardowa kontrolka musi udostępniać technologiom wspomagającym swoją nazwę, rolę i wartość.
accessibility tree | Narzędzia deweloperskie przeglądarki pozwalają obejrzeć drzewo dostępności strony.
ARIA | ARIA może naprawić niektóre problemy, ale źle użyta ARIA może sprawić, że strona będzie jeszcze mniej dostępna.
role | Dodanie role="button" do diva nie sprawi, że zadziała z klawiatury.
state | Czytnik ekranu ogłasza stan pola wyboru: zaznaczone albo niezaznaczone.
property | aria-required to właściwość, która informuje technologie wspomagające, że pole jest obowiązkowe.
aria-label | Dodaliśmy aria-label do ikony wyszukiwania, więc jest odczytywana jako „Szukaj”.
aria-labelledby | Okno dialogowe używa aria-labelledby, żeby wskazać swój widoczny nagłówek.
aria-describedby | Pole hasła używa aria-describedby, żeby odczytać zasady tworzenia hasła.
aria-hidden | Nigdy nie dodawaj aria-hidden do elementu, który wciąż może otrzymać fokus klawiatury.
aria-live | Użyj aria-live="polite" dla komunikatów, które nie powinny przerywać użytkownikowi.
aria-expanded | Przycisk menu używa aria-expanded, żeby informować użytkowników, czy menu jest otwarte.
first rule of ARIA | Pierwsza zasada ARIA mówi, że natywny element HTML jest prawie zawsze lepszym wyborem.
visually hidden | Wizualnie ukryty tekst „otwiera się w nowej karcie” jest odczytywany tylko przez czytniki ekranu.
data table | Tabela danych potrzebuje porządnych nagłówków, żeby użytkownicy wiedzieli, co oznacza każda liczba.
table header | Dla każdego nagłówka tabeli używaj elementu th, a nie tylko pogrubionego tekstu.
reading order | Kolejność odczytu w kodzie nie zgadzała się z tym, co widzący użytkownicy widzieli na ekranie.
meaningful sequence | Treść powinna mieć sensowną kolejność nawet po wyłączeniu CSS.
sensory characteristics | Instrukcje typu „kliknij okrągły zielony przycisk” opierają się wyłącznie na cechach zmysłowych.
non-text content | Wszystkie treści nietekstowe, takie jak ikony i wykresy, potrzebują alternatywy tekstowej.
images of text | Unikaj obrazów tekstu, bo rozmywają się, kiedy użytkownicy powiększają stronę.
content on hover or focus | Treść pojawiająca się po najechaniu lub fokusie musi dać się zamknąć bez odsuwania myszki.
tooltip | Podpowiedź zniknęła, zanim zdążyłam ją przeczytać, to klasyczny problem z dostępnością.
modal dialog | Kiedy okno modalne się zamyka, przywróć fokus na przycisk, który je otworzył.
dark mode | Tryb ciemny pomaga niektórym osobom wrażliwym na światło, ale też potrzebuje dobrego kontrastu.
high contrast mode | Niektóre ikony całkowicie zniknęły, kiedy włączyliśmy tryb wysokiego kontrastu.
forced colors | W trybie wymuszonych kolorów twoje własne style fokusu mogą stać się niewidoczne.
accessibility checker | Narzędzie do sprawdzania dostępności znajduje oczywiste błędy, ale nie oceni, czy tekst alternatywny ma sens.
automated testing | Testy automatyczne znajdują tylko mniej więcej jedną trzecią wszystkich problemów z dostępnością.
manual testing | Testy manualne z klawiaturą i czytnikiem ekranu wykryły większość prawdziwych problemów.
user testing | Testy z udziałem osób z niepełnosprawnościami pokazały nam problemy, których nigdy byśmy sobie nie wyobrazili.
axe | Uruchamiamy axe w naszym pipelinie testowym, więc nowe błędy dostępności są wyłapywane wcześnie.
Lighthouse | Lighthouse dał stronie sto punktów, a mimo to trudno było z niej korzystać za pomocą klawiatury.
WAVE | Rozszerzenie WAVE pokazuje błędy dostępności bezpośrednio na stronie za pomocą małych ikonek.
false positive | Narzędzie zgłosiło błąd kontrastu, ale był to fałszywy alarm spowodowany obrazkiem w tle.
remediation | Naprawa starej strony potrwa kilka miesięcy.
EN 301 549 | Przetargi publiczne w UE często wymagają, żeby produkty spełniały normę EN 301 549.
W3C | W3C opracowuje standardy, z których korzystają przeglądarki, w tym HTML i WCAG.
WAI | Na stronie WAI są świetne poradniki o dostępnych formularzach, tabelach i obrazkach.
lived experience | Testerzy z własnym doświadczeniem niepełnosprawności zauważają problemy, które eksperci często przeoczają.
nothing about us without us | „Nic o nas bez nas” oznacza, że osoby z niepełnosprawnościami muszą uczestniczyć w decyzjach projektowych.
`;
