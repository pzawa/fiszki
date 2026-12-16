// Tłumaczenia przykładowych zdań z examples/ai.ts. Format: angielski | polskie tłumaczenie zdania
export const TRANSLATIONS_AI = `
## AI (sztuczna inteligencja)
artificial intelligence | Sztuczna inteligencja zmienia to, jak piszemy, szukamy informacji, a nawet uczymy się języków.
machine learning | Uczenie maszynowe pozwala komputerom znajdować wzorce w danych bez programowania krok po kroku.
deep learning | Głębokie uczenie umożliwiło ogromny postęp w rozpoznawaniu obrazów i mowy.
neural network | Sieć neuronowa uczy się, dostosowując miliony połączeń między swoimi sztucznymi neuronami.
neuron | Każdy sztuczny neuron bierze kilka liczb, łączy je i przekazuje wynik do następnej warstwy.
layer | Nowoczesne modele mają dziesiątki warstw, a każda uczy się coraz bardziej abstrakcyjnych wzorców.
hidden layer | Warstwa ukryta leży między wejściem a wyjściem i nie da się łatwo zobaczyć, czego się uczy.
weights | Podczas trenowania wagi modelu są dostosowywane miliardy razy.
bias | Jeśli dane treningowe zawierają uprzedzenia, model prawdopodobnie je powtórzy.
parameter | Nowy model ma miliardy parametrów, a mimo to działa zaskakująco szybko.
model | Przeszliśmy na mniejszy model, bo był tańszy i wystarczająco szybki dla naszej aplikacji.
large language model | Duży model językowy jest trenowany na ogromnych ilościach tekstu, żeby przewidywać następne słowo.
LLM | Nasz dział obsługi klienta używa LLM do pisania wersji roboczych odpowiedzi, ale zawsze sprawdza je człowiek.
language model | Model językowy niczego nie sprawdza, tylko generuje tekst na podstawie tego, czego się nauczył.
foundation model | Wiele firm buduje swoje produkty na modelu bazowym, zamiast trenować własny.
frontier model | Każdy nowy model z czołówki potrafi rozwiązać problemy, które rok wcześniej wydawały się niemożliwe.
generative AI | Generatywna AI potrafi tworzyć tekst, obrazy i muzykę na podstawie krótkiego opisu.
chatbot | Stary chatbot banku rozumiał tylko kilka pytań i był naprawdę frustrujący.
assistant | Korzystam z asystenta AI, który pomaga mi planować tydzień i pisać trudne maile.
AI agent | Agent AI potrafi zarezerwować lot, wypełnić formularze i wysłać ci podsumowanie, kiedy skończy.
agentic | Narzędzia agentowe nie tylko odpowiadają na pytania, ale też wykonują działania na twoim komputerze.
autonomous | Agent pracował samodzielnie przez godzinę i naprawił wszystkie niedziałające testy.
transformer | Architektura transformera, przedstawiona w 2017 roku, stoi za prawie każdym współczesnym modelem językowym.
attention | Mechanizm uwagi pomaga modelowi zdecydować, które słowa w zdaniu są najważniejsze.
self-attention | Dzięki samouwadze model potrafi powiązać zaimek z rzeczownikiem, do którego się odnosi.
architecture | Architektura modelu określa, jak informacje przepływają przez jego warstwy.
token | Token to często tylko część słowa, więc „unbelievable” może zostać podzielone na trzy tokeny.
tokenization | Przez sposób tokenizacji polskie słowa często potrzebują więcej tokenów niż angielskie.
tokenizer | Tokenizer dzieli tekst na małe kawałki, zanim model będzie mógł go przetworzyć.
context window | Okno kontekstu jest na tyle duże, że w jednej rozmowie zmieści się cała książka.
context length | Dłuższy kontekst oznacza, że model może jednocześnie pamiętać więcej z rozmowy.
embedding | Embedding zamienia zdanie w listę liczb, która reprezentuje jego znaczenie.
vector | Podobne zdania stają się wektorami, które leżą blisko siebie w przestrzeni.
vector database | Wszystkie nasze artykuły pomocy przechowujemy w wektorowej bazie danych, żeby móc je wyszukiwać po znaczeniu.
semantic search | Dzięki wyszukiwaniu semantycznemu hasło „tanie loty” znajduje też artykuły o „tanich liniach lotniczych”.
similarity | System mierzy podobieństwo między twoim pytaniem a każdym dokumentem.
RAG | Używamy RAG, więc chatbot odpowiada na pytania na podstawie naszej własnej dokumentacji.
retrieval | Etap wyszukiwania znajduje pięć najtrafniejszych dokumentów, zanim model napisze odpowiedź.
retrieval-augmented generation | Generowanie wspomagane wyszukiwaniem pomaga ograniczyć halucynacje, bo daje modelowi prawdziwe źródła.
knowledge base | Asystent może odpowiadać na pytania o nasze produkty, korzystając z firmowej bazy wiedzy.
knowledge cutoff | Z powodu daty granicznej wiedzy model nie wiedział o wyborach z zeszłego miesiąca.
training | Trenowanie dużego modelu może trwać miesiące i kosztować miliony dolarów.
training data | Jakość danych treningowych ma większe znaczenie niż ich ilość.
dataset | Zbudowaliśmy mały zbiór danych z maili od klientów, żeby przetestować nowy model.
pretraining | Podczas pretreningu model czyta ogromną ilość tekstu z książek i stron internetowych.
fine-tuning | Dostrajanie nauczyło model pisać w przyjaznym stylu naszej firmy.
fine-tune | Postanowiliśmy nie dostrajać modelu, bo dobre prompty działały wystarczająco dobrze.
RLHF | RLHF wykorzystuje oceny ludzi, żeby nauczyć model, które odpowiedzi ludzie wolą.
reinforcement learning | W uczeniu ze wzmocnieniem model doskonali się, dostając nagrody za dobre wyniki.
reward | Model dostaje nagrodę, kiedy jego kod przechodzi wszystkie testy.
supervised learning | W uczeniu nadzorowanym model uczy się na przykładach z poprawnymi odpowiedziami.
unsupervised learning | Uczenie nienadzorowane znajduje grupy i wzorce w danych bez żadnych etykiet.
label | Każde zdjęcie w zbiorze danych ma etykietę, na przykład „kot”, „pies” albo „samochód”.
labeled data | Zdobycie wystarczającej ilości oznaczonych danych to często najdroższa część projektu.
annotation | Nad adnotacją obrazów medycznych pracowały setki osób.
inference | Wnioskowanie jest dużo tańsze niż trenowanie, ale koszty rosną, kiedy z modelu korzystają miliony ludzi.
prediction | Przewidywanie modelu było trafne w dziewięciu przypadkach na dziesięć.
predict | Aplikacja próbuje przewidzieć, jakie słowo wpiszesz jako następne.
next token prediction | U podstaw model językowy robi tylko jedno: w kółko przewiduje następny token.
probability | Model wybiera każde słowo na podstawie jego prawdopodobieństwa w danym kontekście.
output | Zawsze dokładnie sprawdź wynik, zanim wyślesz go klientowi.
input | Danymi wejściowymi może być tekst, obraz, a nawet cały dokument PDF.
prompt | Jasny prompt z przykładami zwykle daje dużo lepsze wyniki.
prompt engineering | Inżynieria promptów to umiejętność jasnego wyjaśniania, czego oczekujesz od modelu.
system prompt | Prompt systemowy każe asystentowi zawsze odpowiadać uprzejmie i po polsku.
user prompt | Prompt użytkownika miał tylko trzy słowa, więc odpowiedź była bardzo ogólna.
instruction | Model wykonał polecenie, żeby odpowiedź miała mniej niż sto słów.
few-shot | W prompcie few-shot najpierw pokazujesz modelowi kilka przykładów zadania.
zero-shot | Model przetłumaczył tekst w trybie zero-shot, nie widząc żadnych przykładów.
example | Dodanie do promptu jednego dobrego przykładu poprawiło format odpowiedzi.
chain of thought | Prośba o łańcuch rozumowania pomaga modelowi dokładniej rozwiązywać zadania matematyczne.
reasoning | Rozumowanie nowego modelu jest dużo lepsze przy złożonych, wieloetapowych problemach.
reasoning model | Model rozumujący myśli dłużej, zanim odpowie, więc jest wolniejszy, ale dokładniejszy.
extended thinking | Z włączonym rozszerzonym myśleniem Claude analizuje trudne problemy, zanim odpowie.
step by step | Jeśli poprosisz model, żeby myślał krok po kroku, popełnia mniej błędów.
response | Odpowiedź była pomocna, ale dużo dłuższa, niż potrzebowałam.
completion | API zwraca uzupełnienie, które kontynuuje wysłany przez ciebie tekst.
generate | Narzędzie potrafi w kilka sekund wygenerować dziesięć wersji nagłówka.
temperature | Ustaw niską temperaturę, jeśli chcesz spójnych, przewidywalnych odpowiedzi.
deterministic | Nawet przy temperaturze zero model nie zawsze jest w pełni deterministyczny.
randomness | Odrobina losowości sprawia, że kreatywne pisanie jest ciekawsze.
hallucination | Odpowiedź modelu zawierała halucynację: książkę, która nie istnieje.
hallucinate | Modele językowe mogą zmyślać fakty, więc zawsze sprawdzaj ważne informacje.
accuracy | Dokładność nowego modelu w pytaniach medycznych robi wrażenie.
ground truth | Porównaliśmy odpowiedzi modelu z wzorcowymi odpowiedziami napisanymi przez ekspertów.
benchmark | Firma opublikowała wyniki benchmarków pokazujące, że nowy model jest lepszy od starego.
evaluation | Staranna ewaluacja pokazała, że model często miał problemy z polską gramatyką.
evals | Zanim zmienimy prompt, uruchamiamy nasze ewaluacje, żeby upewnić się, że nic się nie pogorszy.
metric | Dokładność to nie jedyna ważna metryka, szybkość i koszt też się liczą.
overfitting | Przeuczenie występuje, kiedy model zapamiętuje dane treningowe, zamiast uczyć się ogólnych wzorców.
underfitting | Prosty model był niedouczony, więc słabo radził sobie nawet na danych treningowych.
generalization | Dobra generalizacja oznacza, że model dobrze działa na danych, których nigdy wcześniej nie widział.
algorithm | Algorytm decyduje, jakie filmy zobaczysz w aplikacji jako następne.
gradient descent | Spadek gradientu powoli dostosowuje wagi, żeby zmniejszyć błędy modelu.
backpropagation | Propagacja wsteczna oblicza, w jakim stopniu każda waga przyczyniła się do błędu.
loss function | Funkcja straty mierzy, jak daleko przewidywania modelu są od poprawnych odpowiedzi.
epoch | Po dziesiątej epoce model przestał się poprawiać, więc zakończyliśmy trenowanie.
batch | Dane treningowe są dzielone na małe partie, które GPU przetwarza jedna po drugiej.
GPU | Trenowanie takiego modelu wymaga tysięcy GPU pracujących razem przez wiele tygodni.
compute | Firmy AI wydają miliardy dolarów na moc obliczeniową dla następnej generacji modeli.
scaling | Skalowanie modelu i danych doprowadziło do zaskakujących nowych umiejętności.
scaling laws | Prawa skalowania przewidują, o ile lepszy staje się model, kiedy dodasz więcej danych i mocy obliczeniowej.
open source | Istnieje wiele narzędzi open source do uruchamiania modeli językowych na własnym laptopie.
open-weight model | Model z otwartymi wagami można pobrać i uruchomić na własnych serwerach.
API | Podłączyliśmy naszą aplikację do API, więc użytkownicy mogą zadawać pytania o swoje dokumenty.
API key | Nigdy nie umieszczaj klucza API w publicznym kodzie, bo ktoś może go użyć i zostawić cię z ogromnym rachunkiem.
endpoint | Aplikacja wysyła każde zapytanie do tego samego endpointu i dostaje odpowiedź w JSON-ie.
rate limit | Podczas demo przekroczyliśmy limit zapytań, więc aplikacja przestała odpowiadać na minutę.
latency | Niskie opóźnienie jest ważne w asystentach głosowych, nikt nie lubi czekać na odpowiedź.
streaming | Dzięki strumieniowaniu użytkownicy widzą, jak odpowiedź pojawia się słowo po słowie, zamiast czekać.
pricing | Cennik zależy od liczby tokenów, które wysyłasz i odbierasz.
input tokens | Długie dokumenty zużywają dużo tokenów wejściowych, więc wysyłamy tylko istotne fragmenty.
output tokens | Tokeny wyjściowe zwykle kosztują więcej niż wejściowe.
prompt caching | Cache'owanie promptów sprawiło, że nasza aplikacja jest dużo tańsza, bo długie instrukcje są używane ponownie.
tool use | Dzięki używaniu narzędzi model może przed odpowiedzią sprawdzić pogodę albo przeszukać bazę danych.
function calling | Wywoływanie funkcji pozwala modelowi poprosić twoją aplikację o uruchomienie kodu, na przykład wysłanie maila.
MCP | Dzięki MCP asystent może połączyć się z naszym kalendarzem i narzędziem do zarządzania projektami.
multimodal | Model multimodalny potrafi opisać zdjęcie, odczytać wykres i odpowiedzieć na pytania o niego.
computer vision | Widzenie komputerowe pomaga autonomicznym samochodom rozpoznawać pieszych i znaki drogowe.
image recognition | Rozpoznawanie obrazów w moim telefonie potrafi znaleźć wszystkie moje zdjęcia kotów.
image generation | Narzędzia do generowania obrazów potrafią w kilka sekund stworzyć obrazek prawie wszystkiego.
text-to-image | Użyła modelu zamieniającego tekst na obraz, żeby stworzyć ilustracje do swojej książki dla dzieci.
diffusion model | Model dyfuzyjny tworzy obraz, powoli usuwając szum z losowych pikseli.
speech recognition | Rozpoznawanie mowy tak się poprawiło, że doskonale rozumie mój polski akcent.
speech-to-text | Używam zamiany mowy na tekst, żeby pisać wiadomości w czasie spaceru.
text-to-speech | Nowoczesna synteza mowy brzmi tak naturalnie, że trudno poznać, że to nie prawdziwy człowiek.
natural language processing | Przetwarzanie języka naturalnego pozwala komputerom rozumieć i generować ludzki język.
sentiment analysis | Firma używa analizy sentymentu, żeby sprawdzić, czy opinie klientów są pozytywne, czy negatywne.
classification | Model zajmuje się klasyfikacją maili do kategorii, takich jak pilne i spam.
summarization | Streszczanie oszczędza mi godziny, bo mogę przeczytać najważniejsze punkty długich raportów.
summarize | Możesz streścić ten artykuł w trzech zdaniach?
translation | Tłumaczenie maszynowe sprawdza się przy codziennych tekstach, ale dokumenty prawne wciąż wymagają człowieka.
chain | Zbudowaliśmy łańcuch promptów, w którym każdy krok korzysta z wyniku poprzedniego.
pipeline | Nasz pipeline wyciąga tekst z PDF-ów, czyści go, a potem wysyła do modelu.
workflow | AI zmieniła mój codzienny sposób pracy, zwłaszcza jeśli chodzi o pisanie i research.
orchestration | Warstwa orkiestracji decyduje, który agent zajmie się każdą częścią zadania.
subagent | Główny agent wysłał subagenta, żeby przeszukał kod, a sam dalej planował.
multi-agent system | W systemie wieloagentowym jeden agent pisze kod, a drugi go przegląda.
memory | Z włączoną pamięcią asystent pamięta moje preferencje między rozmowami.
guardrails | Firma dodała zabezpieczenia, więc chatbot nie będzie udzielał porad medycznych ani prawnych.
safety | Testy bezpieczeństwa trwały kilka miesięcy, zanim nowy model został udostępniony.
alignment | Badania nad dopasowaniem próbują zapewnić, żeby systemy AI robiły to, czego ludzie naprawdę chcą.
AI safety | Wielu badaczy uważa, że bezpieczeństwo AI to jeden z najważniejszych problemów naszych czasów.
responsible AI | Odpowiedzialna AI oznacza myślenie o wpływie na ludzi, zanim wypuści się produkt.
ethics | Kurs obejmuje etykę stosowania AI w rekrutacji i opiece zdrowotnej.
fairness | Przetestowaliśmy model pod kątem sprawiedliwości, żeby upewnić się, że traktuje wszystkie grupy jednakowo.
transparency | Użytkownicy chcą większej przejrzystości co do tego, jak ich dane są wykorzystywane do trenowania modeli AI.
explainability | W bankowości wyjaśnialność jest niezbędna, bo klienci mają prawo wiedzieć, dlaczego odmówiono im kredytu.
black box | Krytycy mówią, że AI to czarna skrzynka, bo nawet jej twórcy nie potrafią w pełni wyjaśnić jej decyzji.
interpretability | Badania nad interpretowalnością próbują zrozumieć, co dzieje się wewnątrz sieci neuronowej.
jailbreak | Ktoś znalazł jailbreak, który podstępem skłonił chatbota do ignorowania jego zasad.
prompt injection | Ukryte wstrzyknięcie promptu na stronie internetowej próbowało zmusić agenta AI do wysłania prywatnych danych.
red teaming | Red teaming polega na tym, że eksperci przed premierą próbują nakłonić model do szkodliwych działań.
misuse | Firma monitoruje nadużycia, takie jak tworzenie spamu czy oszustw.
deepfake | Deepfake z politykiem wyglądał zupełnie prawdziwie, ale był fałszywy.
misinformation | AI może szybko szerzyć dezinformację, jeśli ludzie udostępniają jej odpowiedzi bez sprawdzania.
privacy | Przeczytaj politykę prywatności, żeby dowiedzieć się, czy twoje czaty są używane do trenowania.
personal data | Nie wklejaj danych osobowych, takich jak adresy klientów, do publicznych narzędzi AI.
copyright | Artyści martwią się o prawa autorskie, bo ich prace posłużyły do trenowania modeli generujących obrazy.
AI Act | AI Act to unijne rozporządzenie, które ustala zasady dla systemów AI wysokiego ryzyka.
regulation | Niektórzy uważają, że regulacje spowolnią innowacje, inni, że są absolutnie konieczne.
human in the loop | Przy ważnych decyzjach w procesie zawsze uczestniczy człowiek, który sprawdza każdą rekomendację.
oversight | Systemy AI używane w szpitalach wymagają starannego nadzoru ze strony ludzi.
automation | Automatyzacja przejęła wiele nudnych zadań, takich jak kopiowanie danych między arkuszami.
automate | Użyliśmy AI, żeby zautomatyzować pierwszą wersję naszych cotygodniowych raportów.
productivity | Wielu programistów mówi, że narzędzia AI podwoiły ich produktywność.
use case | Naszym pierwszym zastosowaniem było odpowiadanie nocą na proste pytania klientów.
copilot | Asystent do programowania podpowiada całe funkcje, kiedy piszę.
AGI | Eksperci nie zgadzają się co do tego, kiedy, a nawet czy w ogóle, pojawi się AGI.
artificial general intelligence | Ogólna sztuczna inteligencja byłaby w stanie nauczyć się każdego zadania, które potrafi wykonać człowiek.
superintelligence | Niektórzy filozofowie piszą o zagrożeniach związanych z superinteligencją, która byłaby dużo mądrzejsza od ludzi.
narrow AI | Program do gry w szachy to przykład wąskiej AI, jest genialny tylko w jednej rzeczy.
Turing test | Współczesne chatboty prawdopodobnie zdałyby test Turinga w krótkiej rozmowie.
emergent abilities | Badaczy zaskoczyły umiejętności emergentne, takie jak rozwiązywanie zagadek, do których nikt nie trenował modelu.
capability | Umiejętności programistyczne modelu ogromnie się poprawiły w ostatnim roku.
limitation | Jednym z ograniczeń modelu jest to, że bez specjalnych narzędzi nie ma dostępu do internetu.
model card | Karta modelu wyjaśnia, w czym model jest dobry i gdzie może zawodzić.
system card | Karta systemu opisuje testy bezpieczeństwa przeprowadzone przed premierą.
release | Premierę nowego modelu ogłoszono krótkim filmem i wpisem na blogu.
version | Upewnij się, że w aplikacji używasz najnowszej wersji modelu.
upgrade | Przejście na nowy model sprawiło, że nasze odpowiedzi są szybsze i dokładniejsze.
Anthropic | Anthropic założyli badacze, którzy chcieli skupić się na bezpieczeństwie AI.
Claude | Poprosiłam Claude'a, żeby na przykładach wyjaśnił różnicę między „make” a „do”.
Opus, Sonnet, Haiku | Opus, Sonnet i Haiku to rodziny modeli o różnych rozmiarach, szybkościach i cenach.
conversation | Rozmowa zrobiła się tak długa, że zaczęłam nową z krótkim podsumowaniem.
chat history | Swoje stare odpowiedzi znajdziesz w historii czatu po lewej.
regenerate | Jeśli odpowiedź ci się nie podoba, kliknij „wygeneruj ponownie” i dostaniesz inną wersję.
feedback | Twoja opinia pomaga firmie ulepszać przyszłe odpowiedzi modelu.
thumbs up | Dałam odpowiedzi kciuk w górę, bo od razu rozwiązała mój problem.
upload a file | Możesz przesłać plik, na przykład PDF, i zadawać pytania o jego treść.
attachment | Asystent przeczytał załącznik i wyciągnął z niego wszystkie ważne daty.
artifact | Claude stworzył artefakt z interaktywnym wykresem, którym mogłam się podzielić z zespołem.
knowledge worker | Każdy pracownik umysłowy w ciągu najbliższych kilku lat prawdopodobnie będzie w jakiś sposób korzystał z narzędzi AI.
data science | Po roku kursów wieczorowych przeszła z marketingu do data science.
data scientist | Analityk danych oczyścił zbiór danych przed trenowaniem modelu.
synthetic data | Użyliśmy danych syntetycznych, żeby przetestować system bez prawdziwych informacji o klientach.
cutting-edge | Laboratorium prowadzi najnowocześniejsze badania w dziedzinie robotyki i AI.
state of the art | Nowy model jest najlepszy w programowaniu, przynajmniej do przyszłego miesiąca.
breakthrough | Odkrycie struktur białek za pomocą AI było wielkim przełomem naukowym.
hype | Wokół AI jest dużo szumu, więc ważne jest, żeby samemu testować narzędzia.
`;
