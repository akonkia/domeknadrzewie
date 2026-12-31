(function () {
  const weeklyCardsData = {
    pl: [
      { id: 1, title: "Cichy korzeń", theme: "Bezruch", season: "Zima", month: "Styczeń", body: "Wejdź powoli w zieloną przestrzeń. Rób częste pauzy. Usiądź lub stań nieruchomo na pięć minut.", reflection: ["Jakie dźwięki trwają, gdy otoczenie cichnie?", "Gdzie w moim ciele odczuwam stan bezruchu?"], img: "miejskie-kapiele-lesne-zima-styczen-01-cichy-korzen-A.png", imgB: "miejskie-kapiele-lesne-zima-styczen-01-cichy-korzen-B.png", blog: "/pl/cichy-korzen-cwiczenie-uwaznosci-o-bezruchu/" },
      { id: 2, title: "Ukryta siła", theme: "Wytrwałość", season: "Zima", month: "Styczeń", body: "Szukaj oznak wytrwałości — igieł wiecznie zielonych, mchu, porostów, szczelnie zamkniętych pąków. Dotykaj ich delikatnie.", reflection: ["Co/kto pomógł mi przetrwać trudne pory roku?", "W jakich okolicznościach czuję w sobie spokój?"], img: "miejskie-kapiele-lesne-zima-styczen-02-ukryta-sila-A.png", imgB: "miejskie-kapiele-lesne-zima-styczen-02-ukryta-sila-B.png", blog: "/pl/ukryta-sila-cwiczenie-uwaznosci-o-wytrwalosci/" },
      { id: 3, title: "Niespieszna Ścieżka", theme: "Powolność", season: "Zima", month: "Styczeń", body: "Idź o połowę wolniej niż zwykle. Niech twój oddech wyznacza rytm. Przy każdym kroku poczuj ziemię w pełni.", reflection: ["Co zaczynam zauważać dopiero wtedy, gdy nigdzie się nie spieszę?", "Dokąd w moim życiu biegnę bez potrzeby?"], img: "miejskie-kapiele-lesne-zima-styczen-03-niespieszna-sciezka-A.png", imgB: "miejskie-kapiele-lesne-zima-styczen-03-niespieszna-sciezka-B.png", blog: "/pl/niespieszna-sciezka-cwiczenie-uwaznosci-o-powolnosci/" },
      { id: 4, title: "Światło, które sięga do nas", theme: "Przebudzenie", season: "Zima", month: "Styczeń", body: "Unieś dłoń w stronę światła. Pozwól, by ciepło spoczęło na twoich ubraniach, na skórze, i rozświetliło cichą przestrzeń w tobie.", reflection: ["Która część mnie jest gotowa sięgnąć po coś nowego?", "Co rozgrzewa mnie od środka?"], img: "miejskie-kapiele-lesne-zima-styczen-04-zimowe-swiatlo-A.png", imgB: "miejskie-kapiele-lesne-zima-styczen-04-zimowe-swiatlo-B.png", blog: "/pl/swiatlo-ktore-siega-do-nas-cwiczenie-uwaznosci-o-przebudzeniu/" },
      { id: 5, title: "Zimowy oddech", theme: "Odpoczynek", season: "Zima", month: "Luty", body: "Usiądź przy oknie lub na zewnątrz. Obserwuj miękkość każdego oddechu.", reflection: ["Co mogłoby znaczyć, odpoczywać bez poczucia winy?", "Które myśli wciąż krążą, a które mogę teraz wypuścić?"], img: "miejskie-kapiele-lesne-zima-luty-05-zimowy-oddech-A.png", imgB: "miejskie-kapiele-lesne-zima-luty-05-zimowy-oddech-B.png", blog: "/pl/zimowy-oddech-cwiczenie-uwaznosci-o-odpoczynku/" },
      { id: 6, title: "Ukryta iskra", theme: "Subtelna energia", season: "Zima", month: "Luty", body: "Szukaj małych miejsc, w których gromadzi się ciepło. Może to promień słońca na ścianie, albo szalik ogrzany Twoim oddechem.", reflection: ["Jakie ciepło noszę w sobie?", "Gdzie w moim życiu coś się zaczyna?"], img: "miejskie-kapiele-lesne-zima-luty-06-ukryta-iskra-A.png", imgB: "miejskie-kapiele-lesne-zima-luty-06-ukryta-iskra-B.png", blog: "/pl/ukryta-iskra-cwiczenie-uwaznosci-o-subtelnej-energii/" },
      { id: 7, title: "Oszroniony pąk", theme: "Potencjał", season: "Zima", month: "Luty", body: "Poszukaj krzewu albo drzewa i przyjrzyj się uważnie jego pąkom - małym obietnicom czekającym na odpowiednią chwilę.", reflection: ["Co dojrzewa we mnie po cichu?", "Jaki najmniejszy znak „już się zaczyna” potrafię dziś zauważyć?"], img: "miejskie-kapiele-lesne-zima-luty-07-oszroniony-pak-A.png", imgB: "miejskie-kapiele-lesne-zima-luty-07-oszroniony-pak-B.png", blog: "/pl/oszroniony-pak-cwiczenie-uwaznosci-o-potencjale/" },
      { id: 8, title: "Pierwszy Chór", theme: "Przebudzenie", season: "Zima", month: "Luty", body: "Wyjdź na 2–3 minuty i posłuchaj. Zauważ, że długo było cicho, a teraz ptasi śpiew wyraźnie się wybija. Najpierw uchwyć jeden głos, potem poszerz uwagę na cały chór.", reflection: ["Co czuję, gdy cisza pęka: ulgę, ciepło, napięcie, spokój?", "Jakie „pierwsze nuty” wracają do mojego życia po okresie milczenia?"], img: "miejskie-kapiele-lesne-zima-luty-08-pierwszy-chor-A.png", imgB: "miejskie-kapiele-lesne-zima-luty-08-pierwszy-chor-B.png", blog: "/pl/pierwszy-chor-cwiczenie-uwaznosci-o-przebudzeniu/" },
      { id: 9, title: "Zimozielony", theme: "Stałość", season: "Zima", month: "Marzec", body: "Spędź chwilę przy jednym zimozielonym drzewie. Oddychaj razem z nim w rytmie: 4s wdech, 6s wydech.", reflection: ["Jakie małe rzeczy regularnie mnie uspokajają i podtrzymują?"], img: "miejskie-kapiele-lesne-zima-marzec-09-zimozielony-A.png", imgB: "miejskie-kapiele-lesne-zima-marzec-09-zimozielony-B.png", blog: "/pl/zimozielony-cwiczenie-uwaznosci-o-stalosci/" },
      { id: 10, title: "Odwilż", theme: "Rozluźnianie", season: "Wiosna", month: "Marzec", body: "Wyjdź na zewnątrz i poszukaj oznak roztopu: małych kałuż, ciemniejącej kory, cichego połysku mokrej ziemi.", reflection: ["Gdzie w moim życiu mogę bezpiecznie trochę zmięknąć?", "Co się zmienia, gdy pozwalam tej chwili być dokładnie taką, jaka jest, bez trzymania się i oporu?"], img: "miejskie-kapiele-lesne-wiosna-marzec-10-odwilz-A.png", imgB: "miejskie-kapiele-lesne-wiosna-marzec-10-odwilz-B.png", blog: "/pl/odwilz-cwiczenie-uwaznosci-o-rozluznianiu/" },
      { id: 11, title: "Przebudzenie Ziemi", theme: "Odradzanie", season: "Wiosna", month: "Marzec", body: "Wyjdź na zewnątrz i zatrzymaj się na moment. Wsłuchaj się w ciche sygnały powracającego życia: śpiew ptaków, dalekie nawoływania, łagodny ruch w gałęziach. Dostrzeż to, co nieśmiało się pojawia.", reflection: ["Jakie dźwięki zwiastują dla mnie odnowę?", "Co zaczyna kiełkować w moim życiu, powoli, lecz pewnie?", "Czy potrafię pozwolić temu procesowi toczyć się we własnym rytmie?"], img: "miejskie-kapiele-lesne-wiosna-marzec-11-przebudzenie-ziemi-A.png", imgB: "miejskie-kapiele-lesne-wiosna-marzec-11-przebudzenie-ziemi-B.png", blog: "/pl/przebudzenie-ziemi-cwiczenie-uwaznosci-o-odradzaniu/" },
      { id: 12, title: "Poranne Szepty", theme: "Drobne zachwyty", season: "Wiosna", month: "Marzec", body: "Poświęć kilka minut każdego poranka, by usiąść przy oknie lub pod drzewem. Zamknij oczy, oddychaj spokojnie i pozwól swojej uwadze podążać za dźwiękami wczesnej wiosny — pierwszym śpiewem ptaków, szelestem gałęzi, cichym pulsem budzącego się życia. Zauważ, które z nich przywołują w Tobie spokój, ciekawość lub lekkość.", reflection: ["Które małe radości przemawiają do Ciebie teraz najgłośniej?", "Jak te subtelne momenty wpływają na Twój nastrój lub sposób patrzenia na dzień?", "Gdzie jeszcze w ciągu dnia możesz zatrzymać się, by usłyszeć tę cichą muzykę wokół siebie?"], img: "wiosna-marzec-tydzien-12-poranne-szepty-wiosenne-paki-niebo-12A.png", imgB: "wiosna-marzec-tydzien-12-poranne-szepty-wiosenne-paki-niebo-12B.png", blog: "/pl/poranne-szepty-cwiczenie-uwaznosci-o-drobnych-zachwytach/" },
      { id: 13, title: "Cichy powrót", theme: "Ciągłość", season: "Wiosna", month: "Marzec", body: "Odwiedź miejsce, do którego nie wracałeś/-aś od początku zimy. Zatrzymaj się przed wejściem. Zauważ swój oddech. Następnie wejdź powoli, pozwalając temu miejscu spotkać się z tobą takim/taką, jakim/jaką jesteś teraz.", reflection: ["Co się zmieniło?", "Co pozostało takie samo?", "Co w tobie także powraca?"], img: "marzec-wiosna-tydzien-13-cwiczenie-uwaznosci-powrot-do-miejsca-13A.png", imgB: "marzec-wiosna-tydzien-13-cwiczenie-uwaznosci-powrot-do-miejsca-13B.png", blog: "/pl/cichy-powrot-cwiczenie-uwaznosci-na-wiosne/" },
      { id: 14, title: "Pąk w rozkwicie", theme: "Otwartość", season: "Wiosna", month: "Kwiecień", body: "Znajdź kwiat lub liść, który się otwiera. Zauważ jego kształt, krawędzie i kolor. Zauważ, co się zmienia.", reflection: ["Znajdź jedną rzecz, na którą chcesz się bardziej otworzyć. Co to jest?", "Pomyśl o czymś, przed czym się powstrzymywałeś(-aś). Jak blisko tego jesteś?", "Gdzie może być właściwe, żeby pozostać zamkniętym(-ą)?"], img: "wiosna-kwiecien-tydzien-14-cwiczenie-uwaznosci-otwierajacy-sie-kwiat-14A.png", imgB: "wiosna-kwiecien-tydzien-14-cwiczenie-uwaznosci-otwierajacy-sie-kwiat-14AB.png", blog: "/pl/otwieranie-sie-krok-po-kroku-cwiczenie-uwaznosci-inspirowane-natura/" },
      { id: 15, title: "Jasna gałąź", theme: "Wzrastanie", season: "Wiosna", month: "Kwiecień", body: "Znajdź gałąź dotkniętą światłem. Przyjrzyj się, jak światło się po niej przesuwa: zatrzymuje na korze, drży na młodych liściach, prześlizguje się między cienkimi gałązkami. Zostań przez chwilę z tą grą światła i cienia. Zauważ, co migocze, co jaśnieje, co staje się widoczne tylko wtedy, gdy pada na to światło.", reflection: ["Co w moim życiu zaczyna wzrastać, nawet jeśli jeszcze jest delikatne?", "Co pomaga mi zauważyć drobne oznaki zmiany?", "Jaką małą jasność mogłem(-mogłam) do tej pory przeoczyć?"], img: "wiosna-kwiecien-tydzien-15-cwiczenie-uwaznosci-jasna-galaz-15A.png", imgB: "wiosna-kwiecien-tydzien-15-cwiczenie-uwaznosci-jasna-galaz-15AB.png", blog: "/pl/jasna-galaz-cwiczenie-uwaznosci-o-swietle-i-wzrastaniu/" },
      { id: 16, title: "Miękki deszcz", theme: "Ukojenie", season: "Wiosna", month: "Kwiecień", body: "Zatrzymaj się na chwilę przy deszczu albo wodzie. Zauważ, jak krople zbierają się i spadają: na szybie, liściach, łuku parasola albo brzegu wanny. Wsłuchaj się w ich rytm. Obserwuj, jak zmiękczają kontury, pogłębiają kolory i osiadają w świecie. Nie każde ukojenie przychodzi głośno. Niektóre rzeczy odnawiają nas po cichu: chwila pauzy, oddech, życzliwe słowo, odrobina cienia, trochę deszczu.", reflection: ["Co delikatnie mnie odżywia?", "Co pomaga mi zmięknąć i wrócić do siebie?", "Co pozwala mi zacząć od nowa bez pośpiechu?"], img: "wiosna-kwiecien-tydzien-16-miekki-deszcz-cwiczenie-uwaznosci-16A.png", imgB: "wiosna-kwiecien-tydzien-16-miekki-deszcz-cwiczenie-uwaznosci-16B.png", blog: "/pl/miekki-deszcz-cwiczenie-uwaznosci-o-lagodnym-ukojeniu/" },
      { id: 17, title: "Długi poranek", theme: "Przebudzenie", season: "Wiosna", month: "Kwiecień", body: "Spędź pięć minut w porannym świetle. Pozwól, żeby ogrzało Twoją twarz, dłonie albo ubranie. Zauważ jego ciepło, miękkość i cichą stałość. Zostań z nim przez chwilę, zanim dzień zacznie się wypełniać. Niech to światło będzie Twoim pierwszym spotkaniem z dniem.", reflection: ["Jak witam dzień?", "Co zmienia się we mnie, kiedy zaczynam powoli?", "Jakie światło chcę nieść ze sobą przez resztę dnia?"], img: "wiosna-kwiecien-tydzien-17-cwiczenie-uwaznosci-poranne-swiatlo-17A.png", imgB: "wiosna-kwiecien-tydzien-17-cwiczenie-uwaznosci-poranne-swiatlo-17B.png", blog: "/pl/dlugi-poranek-cwiczenie-uwaznosci-o-przebudzeniu/" },
      { 
  id: 18, 
  title: "Wędrująca pszczoła", 
  theme: "Celowy ruch", 
  season: "Wiosna", 
  month: "Maj", 
  body: "Przez pięć minut obserwuj coś, co porusza się z wyraźnym kierunkiem: pszczołę między kwiatami, rowerzystę na ścieżce, gałąź poruszaną wiatrem albo cień przesuwający się po chodniku. Nie śledź tego po to, by zgadnąć cel. Obserwuj sam ruch: zatrzymania, skręty, powroty, małe decyzje po drodze.", 
  reflection: [
    "Czy potrafię ruszać się powoli, a jednak z intencją?", 
    "Co pomaga mi wracać na swoją ścieżkę, gdy ją gubię?"
  ], 
  img: "wiosna-maj-tydzien-18-cwiczenie-uwaznosci-wedrujaca-pszczola-celowy-ruch-18A.png", 
  imgB: "wiosna-maj-tydzien-18-cwiczenie-uwaznosci-wedrujaca-pszczola-celowy-ruch-18B.png",
  blog: "/pl/wedrujaca-pszczola-cwiczenie-uwaznosci-o-celowym-ruchu/"
},
      { 
  id: 19, 
  title: "Splot zieleni", 
  theme: "Obfitość", 
  season: "Wiosna", 
  month: "Maj", 
  body: "Znajdź miejsce, w którym liście nachodzą na siebie: żywopłot, trawę albo rośliny przy ścieżce. Zauważ, ile odcieni zieleni jest wokół ciebie: jasnych, głębokich, chłodnych, żółtych. Spójrz, jak liście się stykają, jak powtarzają się kształty, jak światło przechodzi przez różne powierzchnie. Pozwól spojrzeniu poruszać się powoli. Nie musisz wszystkiego nazywać ani liczyć.", 
  reflection: [
    "Ile odcieni zieleni potrafię zauważyć?", 
    "Co przeoczam, bo wydaje się zwyczajne?"
  ], 
  img: "wiosna-maj-tydzien-19-cwiczenie-uwaznosci-splot-zieleni-obfitosc-19A.png", 
  imgB: "wiosna-maj-tydzien-19-cwiczenie-uwaznosci-splot-zieleni-obfitosc-19B.png",
  blog: "/pl/splot-zieleni-cwiczenie-uwaznosci-o-obfitosci/"
},
      {
  id: 20,
  title: "Przejrzyste niebo",
  theme: "Klarowność",
  season: "Wiosna",
  month: "Maj",
  body: "Spędź kilka minut, patrząc w otwarte niebo. Pozwól oczom odpocząć przy jego przestrzeni, kolorze i ruchu. Zauważ chmury, światło, ptaki, gałęzie albo ciche przerwy między nimi. Nie musisz niczego szukać. Po prostu spójrz w górę i pozwól swojej uwadze się rozszerzyć.",
  reflection: [
    "Co się rozjaśnia, kiedy patrzę w górę?",
    "Co wydaje się mniej pilne, kiedy daję temu więcej przestrzeni?",
    "Co widzę wyraźniej z odrobiny dystansu?"
  ],
  img: "wiosna-maj-tydzien-20-cwiczenie-uwaznosci-przejrzyste-niebo-klarownosc-20A.png",
  imgB: "wiosna-maj-tydzien-20-cwiczenie-uwaznosci-przejrzyste-niebo-klarownosc-20B.png",
  blog: "/pl/przejrzyste-niebo-cwiczenie-uwaznosci-o-klarownosci/"
},
      {
  id: 21,
  title: "Warstwy zapachu",
  theme: "Wrażliwość",
  season: "Wiosna",
  month: "Maj",
  body: "Zatrzymaj się na zewnątrz i zauważ zapachy wokół siebie: kwiatów, mokrych liści, ziemi, deszczu albo świeżo skoszonej trawy. Zostań chwilę dłużej, żeby pierwszy zapach zdążył się rozluźnić, a pod nim mogły pojawić się kolejne warstwy.",
  reflection: [
    "Jaki zapach dociera do mnie jako pierwszy?",
    "Jakie inne zapachy pojawiają się, kiedy zostaję chwilę dłużej?",
    "Jakie wspomnienie, nastrój albo miejsce przywołuje jeden z tych zapachów?"
  ],
  img: "wiosna-maj-tydzien-21-cwiczenie-uwaznosci-warstwy-zapachu-wrazliwosc-21A.png",
  imgB: "wiosna-maj-tydzien-21-cwiczenie-uwaznosci-warstwy-zapachu-wrazliwosc-21B.png",
  blog: "/pl/warstwy-zapachu-cwiczenie-uwaznosci-o-wrazliwosci/"
},
      {
  id: 22,
  title: "Światło, ku któremu rosnę",
  theme: "Wzrastanie",
  season: "Wiosna",
  month: "Maj",
  body: "Zatrzymaj się przy roślinie i zauważ, w którą stronę się kieruje. Może liście obracają się ku słońcu. Może łodyga wygina się lekko w stronę jaśniejszego miejsca. Przez chwilę obserwuj ten cichy ruch ku światłu.",
  reflection: [
    "W stronę czego ja naturalnie się pochylam?",
    "Co ostatnio przyciąga moją uwagę w dobry, żywy sposób?",
    "Gdzie czuję w sobie mały ruch wzrostu?"
  ],
  img: "wiosna-maj-tydzien-22-cwiczenie-uwaznosci-swiatlo-ku-ktoremu-rosne-wzrastanie-22A.png",
  imgB: "wiosna-maj-tydzien-22-cwiczenie-uwaznosci-swiatlo-ku-ktoremu-rosne-wzrastanie-22B.png",
  blog: "/pl/swiatlo-ku-ktoremu-rosne-cwiczenie-uwaznosci-o-wzrastaniu/"
},
      {
  id: 23,
  title: "Łagodny cień",
  theme: "Ochrona",
  season: "Wiosna",
  month: "Czerwiec",
  body: "Usiądź na chwilę pod drzewem, daszkiem albo w cieniu budynku. Zauważ, jak zmienia się powietrze, kiedy nie stoisz bezpośrednio w słońcu. Poczuj chłód na skórze. Niech to będzie chwila odpoczynku - nie chowania się przed światem, ale znalezienia miejsca, w którym możesz oddychać trochę swobodniej.",
  reflection: [
    "Co daje mi poczucie osłony?",
    "Gdzie mogę odpocząć, nie znikając?"
  ],
  img: "wiosna-czerwiec-tydzien-23-cwiczenie-uwaznosci-lagodny-cien-ochrona-23A.png",
  imgB: "wiosna-czerwiec-tydzien-23-cwiczenie-uwaznosci-lagodny-cien-ochrona-23B.png",
  blog: "/pl/lagodny-cien-cwiczenie-uwaznosci-o-ochronie/"
},
      {
  id: 24,
  title: "Powolna rzeka",
  theme: "Przepływ",
  season: "Wiosna",
  month: "Czerwiec",
  body: "Popatrz przez chwilę na coś, co płynie: rzekę, strumień, deszczówkę przy krawężniku, wiatr poruszający liśćmi, chmury przesuwające się po niebie albo nawet ruch uliczny. Zauważ, że ruch nie zawsze oznacza pośpiech. Niektóre rzeczy odnajdują drogę powoli, podążając za tym, co możliwe.",
  reflection: [
    "Gdzie mogę pozwolić sobie poruszać się bardziej naturalnie?",
    "Co staje się łatwiejsze, kiedy przestaję to wymuszać?"
  ],
  img: "wiosna-czerwiec-tydzien-24-cwiczenie-uwaznosci-powolna-rzeka-przeplyw-24A.png",
  imgB: "wiosna-czerwiec-tydzien-24-cwiczenie-uwaznosci-powolna-rzeka-przeplyw-24B.png",
  blog: "/pl/powolna-rzeka-cwiczenie-uwaznosci-o-przeplywie/"
},
      {
  id: 25,
  title: "Złota ścieżka",
  theme: "Blask",
  season: "Lato",
  month: "Czerwiec",
  body: "Podczas spaceru spójrz w górę i zobacz, jak słońce maluje miasto. Światło może zbierać się na dachach, rozjaśniać ramy okien albo na chwilę zamieniać jasne ściany w złoto. Podążaj wzrokiem za tymi małymi miejscami jasności. Spójrz na miasto trochę inaczej.",
  reflection: [
    "Który budynek albo detal przyciągnął dziś moją uwagę?",
    "Jak światło zmieniło odbiór tego miejsca?",
    "Co w moim dniu przyniosło trochę ciepła albo jasności?"
  ],
  img: "lato-czerwiec-tydzien-25-cwiczenie-uwaznosci-zlota-sciezka-blask-25A.png",
  imgB: "lato-czerwiec-tydzien-25-cwiczenie-uwaznosci-zlota-sciezka-blask-25B.png",
  blog: "/pl/zlota-sciezka-cwiczenie-uwaznosci-o-blasku/"
},
      {
  id: 26,
  title: "Szeroki plac",
  theme: "Otwartość",
  season: "Lato",
  month: "Czerwiec",
  body: "Znajdź w mieście miejsce, gdzie robi się trochę więcej przestrzeni: plac, most, bulwar, szeroki chodnik albo widok między budynkami. Zatrzymaj się na chwilę i rozejrzyj się powoli. Zobacz, gdzie kończą się ściany, gdzie zaczyna się niebo i którędy może przejść powietrze.",
  reflection: [
    "Które miejskie miejsce dało mi dziś poczucie przestrzeni?",
    "Co zauważyłam, kiedy spojrzałam dalej niż zwykle?"
  ],
  img: "lato-czerwiec-tydzien-26-cwiczenie-uwaznosci-szeroki-plac-otwartosc-26A.png",
  imgB: "lato-czerwiec-tydzien-26-cwiczenie-uwaznosci-szeroki-plac-otwartosc-26B.png",
  blog: "/pl/szeroki-plac-cwiczenie-uwaznosci-o-otwartosci/"
},
      {
  id: 27,
  title: "Tańcząca trawa",
  theme: "Zabawa",
  season: "Lato",
  month: "Lipiec",
  body: "Znajdź trawę, drzewo albo kilka liści poruszających się na wietrze. Obserwuj, jak kołyszą się, pochylają i znów unoszą. Pozwól swojemu ciału odpowiedzieć na ich rytm: rozluźnij ramiona, poruszaj ramionami lub dłońmi, zakołysz się albo zrób kilka lekkich kroków. Niech przez chwilę ruch nie ma żadnego celu poza przyjemnością.",
  reflection: [
    "Co dziś obudziło we mnie lekkość?",
    "Co mogę zrobić bez celu, tylko dla przyjemności?"
  ],
  img: "lato-lipiec-tydzien-27-cwiczenie-uwaznosci-tanczaca-trawa-zabawa-27A.png",
  imgB: "lato-lipiec-tydzien-27-cwiczenie-uwaznosci-tanczaca-trawa-zabawa-27B.png",
  blog: "/pl/tanczaca-trawa-cwiczenie-uwaznosci-o-zabawie/"
},
      {
  id: 28,
  title: "Miejski przypływ",
  theme: "Rytm",
  season: "Lato",
  month: "Lipiec",
  body: "Znajdź miejsce, w którym możesz usłyszeć powtarzający się dźwięk: fontannę, fale, wiatr wśród liści, kroki albo szum miasta. Zauważ, jak dźwięk powraca, zmienia się i znów cichnie. Pozwól, by twój oddech stopniowo odnalazł jego tempo. Po prostu podążaj za rytmem, który już płynie wokół ciebie.",
  reflection: [
    "Jakie rytmy wspierają mnie w codziennym życiu?",
    "Gdzie potrzebuję więcej regularności, a gdzie więcej swobody?"
  ],
  img: "lato-lipiec-tydzien-28-cwiczenie-uwaznosci-miejski-przyplyw-rytm-28A.png",
  imgB: "lato-lipiec-tydzien-28-cwiczenie-uwaznosci-miejski-przyplyw-rytm-28B.png",
  blog: "/pl/miejski-przyplyw-cwiczenie-uwaznosci-o-rytmie/"
},
      {
  id: 29,
  title: "Ciepły wiatr",
  theme: "Ukojenie",
  season: "Lato",
  month: "Lipiec",
  body: "Wyjdź na chwilę na zewnątrz i poczuj powietrze przesuwające się po skórze. Zauważ wiatr na dłoniach, twarzy lub we włosach. Pozwól ramionom opaść, a oddechowi zwolnić. Nie musisz za nim podążać ani go zatrzymywać. Po prostu pozwól mu przepływać wokół ciebie i zabrać ze sobą odrobinę napięcia.",
  reflection: [
    "Co pomaga mojemu ciału rozluźnić się i odpocząć?",
    "Co mogę choć na chwilę odpuścić?"
  ],
  img: "lato-lipiec-tydzien-29-cwiczenie-uwaznosci-cieply-wiatr-ukojenie-29A.png",
  imgB: "lato-lipiec-tydzien-29-cwiczenie-uwaznosci-cieply-wiatr-ukojenie-29B.png",
  blog: "/pl/cieply-wiatr-cwiczenie-uwaznosci-o-ukojeniu/"
},
      {
  id: 30,
  title: "Szeroki horyzont",
  theme: "Przestrzeń",
  season: "Lato",
  month: "Lipiec",
  body: "Znajdź miejsce, z którego możesz spojrzeć daleko: przez pole, ze wzgórza, wzdłuż szerokiej ulicy albo w stronę horyzontu. Pozwól oczom odpocząć na tym, co odległe, zamiast skupiać się na tym, co znajduje się tuż przed tobą. Pozwól swojej uwadze wykroczyć poza granice dzisiejszego dnia.",
  reflection: [
    "Co wygląda inaczej, gdy robię krok wstecz i widzę szerszy obraz?",
    "Która troska staje się mniejsza, gdy daję jej więcej przestrzeni?"
  ],
  img: "lato-lipiec-tydzien-30-cwiczenie-uwaznosci-szeroki-horyzont-przestrzen-30A.png",
  imgB: "lato-lipiec-tydzien-30-cwiczenie-uwaznosci-szeroki-horyzont-przestrzen-30B.png",
  blog: "/pl/szeroki-horyzont-cwiczenie-uwaznosci-o-przestrzeni/"
},
      {
  id: 31,
  title: "Światło, które zostaje",
  theme: "Obecność",
  season: "Lato",
  month: "Lipiec",
  body: "Wieczorem zwróć uwagę na światło. Zobacz, jak powoli znika z okien, ścian, drzew i ulicy, jak zmienia kolory i sprawia, że znajome miejsca wyglądają przez chwilę inaczej. Nie spiesz się, żeby odejść. Zostań jeszcze moment i po prostu obserwuj, jak dzień cichnie.",
  reflection: [
    "W jakich chwilach chciałbym/chciałabym zostać trochę dłużej?",
    "Co staje się widoczne, kiedy zwalniam?"
  ],
  img: "lato-lipiec-tydzien-31-cwiczenie-uwaznosci-swiatlo-ktore-zostaje-obecnosc-31A.png",
  imgB: "lato-lipiec-tydzien-31-cwiczenie-uwaznosci-swiatlo-ktore-zostaje-obecnosc-31B.png",
  blog: "/pl/swiatlo-ktore-zostaje-cwiczenie-uwaznosci-o-obecnosci/"
},
      {
  id: 32,
  title: "Zmieniający się liść",
  theme: "Subtelna zmiana",
  season: "Lato",
  month: "Sierpień",
  body: "Znajdź jeden liść, który zaczyna zmieniać kolor. Przyjrzyj się miejscu, w którym zieleń przechodzi w żółć, czerwień albo brąz. Zauważ, że zmiana nie dzieje się od razu: jedna część już się zmienia, podczas gdy druga pozostaje taka sama. Zatrzymaj się przy nim na chwilę. Niech ta mała przemiana przypomni Ci, że zmiany mogą zaczynać się cicho, niemal niezauważalnie.",
  reflection: [
    "Jaka mała zmiana zaczyna się we mnie?",
    "Co chcę zabrać ze sobą, gdy pora roku zaczyna się zmieniać?"
  ],
  img: "lato-sierpien-tydzien-32-cwiczenie-uwaznosci-zmieniajacy-sie-lisc-subtelna-zmiana-32A.png",
  imgB: "lato-sierpien-tydzien-32-cwiczenie-uwaznosci-zmieniajacy-sie-lisc-subtelna-zmiana-32B.png",
  blog: "/pl/zmieniajacy-sie-lisc-cwiczenie-uwaznosci-o-subtelnej-zmianie/"
},
      {
  id: 33,
  title: "Dojrzały czas",
  theme: "Obfitość",
  season: "Lato",
  month: "Sierpień",
  releaseAt: "2026-09-18T00:00:00+02:00",
  body: "Wybierz coś sezonowego do jedzenia. Zwróć uwagę na kolor, zapach i smak. Zatrzymaj się na chwilę przy tym, co daje ta pora roku. Niech przypomni Ci, że niektóre rzeczy potrzebują czasu, zanim dojrzeją.",
  reflection: [
    "Co w moim życiu jest już gotowe, by się tym cieszyć?",
    "Co dojrzało dzięki czasowi i trosce?"
  ],
  img: "lato-sierpien-tydzien-33-cwiczenie-uwaznosci-dojrzaly-czas-obfitosc-33A.png",
  imgB: "lato-sierpien-tydzien-33-cwiczenie-uwaznosci-dojrzaly-czas-obfitosc-33B.png",
  blog: "/pl/dojrzaly-czas-cwiczenie-uwaznosci-o-obfitosci/"
},
      {
  id: 34,
  title: "Trzeszcząca ścieżka",
  theme: "Uważność",
  season: "Lato",
  month: "Sierpień",
  releaseAt: "2026-09-19T00:00:00+02:00",
  body: "Podczas spaceru wsłuchaj się w dźwięki pod stopami. Suche liście, żwir, chodnik, trawa, kałuża, spokojny rytm własnych kroków. Zauważ, jak zmienia się podłoże i jak każde z nich odpowiada innym dźwiękiem. Niech odgłos kroków przywróci Cię do chwili obecnej.",
  reflection: [
    "Jak brzmi dziś ruch?",
    "Co zmienia się, kiedy zwracam uwagę na drogę pod stopami?"
  ],
  img: "lato-sierpien-tydzien-34-cwiczenie-uwaznosci-trzeszczaca-sciezka-uwaznosc-34A.png",
  imgB: "lato-sierpien-tydzien-34-cwiczenie-uwaznosci-trzeszczaca-sciezka-uwaznosc-34B.png",
  blog: "/pl/trzeszczaca-sciezka-cwiczenie-uwaznosci-podczas-spaceru/"
},
      {
  id: 35,
  title: "Gęstniejący cień",
  theme: "Granice",
  season: "Lato",
  month: "Sierpień",
  releaseAt: "2026-09-21T00:00:00+02:00",
  body: "Znajdź miejsce, w którym słońce spotyka się z cieniem. Usiądź blisko tej granicy i zauważ różnicę: ciepło po jednej stronie, chłód po drugiej. Niech ta granica przypomni Ci, że ograniczenia nie zawsze coś odbierają. Czasem tworzą przestrzeń, w której możemy odpocząć, odetchnąć i po prostu być.",
  reflection: [
    "Jakie granice wspierają mnie teraz?",
    "Gdzie odrobina większej przestrzeni pomogłaby mi poczuć się swobodniej?"
  ],
  img: "lato-sierpien-tydzien-35-cwiczenie-uwaznosci-gestniejacy-cien-granice-35A.png",
  imgB: "lato-sierpien-tydzien-35-cwiczenie-uwaznosci-gestniejacy-cien-granice-35B.png",
  blog: "/pl/gestniejacy-cien-cwiczenie-uwaznosci-o-granicach/"
},
      {
  id: 36,
  title: "Gałąź z historią",
  theme: "Wytrwałość",
  season: "Lato",
  month: "Wrzesień",
  releaseAt: "2026-09-22T00:00:00+02:00",
  body: "Znajdź gałąź, pień albo kawałek drewna i połóż na nim dłoń. Zwróć uwagę na nierówności, pęknięcia, gładkie miejsca i ślady czasu. Poczuj, jak doświadczenia powoli kształtują powierzchnię, nie odbierając jej siły. Niech ta faktura przypomni Ci, że bycie kształtowanym przez doświadczenie nie znaczy, że stajemy się słabsi.",
  reflection: [
    "Co ukształtowało mnie z biegiem czasu?",
    "Co pomagało mi zachować stabilność mimo zmian?"
  ],
  img: "lato-wrzesien-tydzien-36-cwiczenie-uwaznosci-galaz-z-historia-wytrwalosc-36A.png",
  imgB: "lato-wrzesien-tydzien-36-cwiczenie-uwaznosci-galaz-z-historia-wytrwalosc-36B.png",
  blog: "/pl/galaz-z-historia-cwiczenie-uwaznosci-o-wytrwalosci/"
},
      {
  id: 37,
  title: "Łagodna zmiana",
  theme: "Adaptacja",
  season: "Lato",
  month: "Wrzesień",
  releaseAt: "2026-09-23T00:00:00+02:00",
  body: "Zwróć uwagę na powietrze o dwóch różnych porach dnia: na przykład rano i wieczorem. Poczuj zmianę temperatury, światła, ruchu albo zapachu. Zauważ, jak naturalnie reaguje na nią Twoje ciało. Nie każda zmiana wymaga wysiłku. Czasem wystarczy drobne dostosowanie — dodatkowa warstwa, wolniejsze tempo, inny rytm.",
  reflection: [
    "Jak dostosowuję się do zmian w ciągu dnia?",
    "Jaka mała zmiana mogłaby dziś przynieść mi więcej komfortu?"
  ],
  img: "lato-wrzesien-tydzien-37-cwiczenie-uwaznosci-lagodna-zmiana-adaptacja-37A.png",
  imgB: "lato-wrzesien-tydzien-37-cwiczenie-uwaznosci-lagodna-zmiana-adaptacja-37B.png",
  blog: "/pl/lagodna-zmiana-cwiczenie-uwaznosci-o-adaptacji/"
},
      {
  id: 38,
  title: "Długi cień",
  theme: "Perspektywa",
  season: "Lato",
  month: "Wrzesień",
  releaseAt: "2026-09-24T00:00:00+02:00",
  body: "Znajdź długi cień rzucany przez drzewo, balustradę, latarnię, budynek albo przez Ciebie. Prześledź go wzrokiem od miejsca, w którym się zaczyna, aż po jego koniec. Zauważ, jak niskie słońce potrafi rozciągnąć coś zwyczajnego w zupełnie nowy kształt. Przez chwilę po prostu przyjrzyj się temu, jak znajome rzeczy zmieniają się, kiedy patrzymy na nie pod innym kątem.",
  reflection: [
    "Co wygląda inaczej, kiedy zmieniam perspektywę?"
  ],
  img: "lato-wrzesien-tydzien-38-cwiczenie-uwaznosci-dlugi-cien-perspektywa-38A.png",
  imgB: "lato-wrzesien-tydzien-38-cwiczenie-uwaznosci-dlugi-cien-perspektywa-38B.png",
  blog: "/pl/dlugi-cien-cwiczenie-uwaznosci-o-perspektywie/"
},
      {
  id: 39,
  title: "Smak wspomnienia",
  theme: "Smak wspomnienia",
  season: "Jesień",
  month: "Wrzesień",
  releaseAt: "2026-09-26T00:00:00+02:00",
  body: "Wybierz sezonowy owoc i weź pierwszy kęs powoli. Zwróć uwagę na smak, zapach i fakturę, a potem na to, co ze sobą przynosi. Kuchnię, ogród, osobę, miejsce, konkretną jesień. Nie szukaj wspomnienia. Pozwól, żeby smak sam je odnalazł.",
  reflection: [
    "Jakie wspomnienie wróciło wraz z tym smakiem?",
    "Jaką część mnie ten smak przywołał?"
  ],
  img: "jesien-wrzesien-tydzien-39-cwiczenie-uwaznosci-smak-wspomnienia-39A.png",
  imgB: "jesien-wrzesien-tydzien-39-cwiczenie-uwaznosci-smak-wspomnienia-39B.png",
  blog: "/pl/smak-wspomnienia-cwiczenie-uwaznosci-o-pamieci/"
},
      {
  id: 40,
  title: "Między porami roku",
  theme: "Przejście",
  season: "Jesień",
  month: "Wrzesień",
  releaseAt: "2026-09-29T00:00:00+02:00",
  body: "Poszukaj miejsca, w którym lato i jesień zdają się istnieć jednocześnie. Zielony liść obok żółtego, późny kwiat pośród opadłych liści. Zauważ oba te światy, bez potrzeby wybierania, który z nich bardziej pasuje. Zmiana nie zawsze od razu zastępuje to, co było wcześniej. Czasem przez jakiś czas jedno i drugie trwa obok siebie.",
  reflection: [
    "Co zabieram ze sobą do kolejnego etapu?",
    "Na co zaczynam robić miejsce?"
  ],
  img: "jesien-wrzesien-tydzien-40-cwiczenie-uwaznosci-miedzy-porami-roku-przejscie-40A.png",
  imgB: "jesien-wrzesien-tydzien-40-cwiczenie-uwaznosci-miedzy-porami-roku-przejscie-40B.png",
  blog: "/pl/miedzy-porami-roku-cwiczenie-uwaznosci-o-przejsciu/"
},
      {
  id: 41,
  title: "Łagodne opadanie",
  theme: "Odpuszczanie",
  season: "Jesień",
  month: "Październik",
  releaseAt: "2026-10-06T00:00:00+02:00",
  body: "Obserwuj liść spadający z drzewa. Przyjrzyj się, jak odrywa się od gałęzi, kołysze na wietrze i powoli opada na ziemię. Nie spieszy się, nie walczy z ruchem powietrza. Po prostu pozwala się unieść, a potem opaść. Zatrzymaj się przy nim na chwilę. Niech ten mały ruch przypomni Ci, że nie wszystko trzeba zatrzymywać. Niektóre rzeczy można po prostu łagodnie puścić.",
  reflection: [
    "Co mogę odłożyć z łagodnością?",
    "Czego nie muszę już dłużej trzymać?"
  ],
  img: "jesien-pazdziernik-tydzien-41-cwiczenie-uwaznosci-lagodne-opadanie-odpuszczanie-41A.png",
  imgB: "jesien-pazdziernik-tydzien-41-cwiczenie-uwaznosci-lagodne-opadanie-odpuszczanie-41B.png",
  blog: "/pl/lagodne-opadanie-cwiczenie-uwaznosci-o-odpuszczaniu/"
},
      {
  id: 42,
  title: "Kolory przemijania",
  theme: "Nietrwałość",
  season: "Jesień",
  month: "Październik",
  releaseAt: "2026-10-13T00:00:00+02:00",
  body: "Przyjrzyj się kolorom wokół siebie. Zauważ, jak zieleń liści ustępuje żółci i brązom, a niebo zmienia odcienie wraz z upływem dnia. Kolory, które widzisz teraz, za chwilę będą już inne. Pomyśl o tym, że przemijanie nie zawsze oznacza stratę.",
  reflection: [
    "Co zmienia się w moim życiu, mimo że próbuję to zatrzymać?",
    "Czy potrafię dostrzec piękno w tym, co przemija?"
  ],
  img: "jesien-pazdziernik-tydzien-42-cwiczenie-uwaznosci-kolory-przemijania-nietrwalosc-42A.png",
  imgB: "jesien-pazdziernik-tydzien-42-cwiczenie-uwaznosci-kolory-przemijania-nietrwalosc-42B.png",
  blog: "/pl/kolory-przemijania-cwiczenie-uwaznosci-o-nietrwalosci/"
},
      {
  id: 43,
  title: "Pusta ścieżka",
  theme: "Odosobnienie",
  season: "Jesień",
  month: "Październik",
  releaseAt: "2026-10-20T00:00:00+02:00",
  body: "Wybierz trasę, którą rzadko chodzą ludzie – boczną uliczkę, cichy skwer, alejkę za blokiem. Gdy wokół nikogo nie ma, zauważ, co zmienia się w tobie. Może rozluźnia się twarz, a myśli zwalniają. Pozwól sobie przez chwilę pobyć tylko ze sobą.",
  reflection: [
    "Co odkrywam, gdy wokół robi się pusto?",
    "Jak czuję się we własnym towarzystwie?"
  ],
  img: "jesien-pazdziernik-tydzien-43-cwiczenie-uwaznosci-pusta-sciezka-odosobnienie-43A.png",
  imgB: "jesien-pazdziernik-tydzien-43-cwiczenie-uwaznosci-pusta-sciezka-odosobnienie-43B.png",
  blog: "/pl/pusta-sciezka-cwiczenie-uwaznosci-o-odosobnieniu/"
},
      {
  id: 44,
  title: "Nagie gałęzie",
  theme: "Prostota",
  season: "Jesień",
  month: "Październik",
  releaseAt: "2026-10-27T00:00:00+01:00",
  body: "Znajdź drzewo, które straciło już liście. Przyjrzyj się jego kształtowi: pień, konary, coraz cieńsze gałązki. Stań obok i rozłóż ręce na boki jak gałęzie. Poczuj, jak ciało rozciąga się od stóp po palce dłoni. Potem opuść ręce i postój chwilę bez ruchu, jak drzewo bez liści.",
  reflection: [
    "Co mogę uprościć w swoim życiu?",
    "Co zostaje, gdy odpada to, co zbędne?"
  ],
  img: "jesien-pazdziernik-tydzien-44-cwiczenie-uwaznosci-nagie-galezie-prostota-44A.png",
  imgB: "jesien-pazdziernik-tydzien-44-cwiczenie-uwaznosci-nagie-galezie-prostota-44B.png",
  blog: "/pl/nagie-galezie-cwiczenie-uwaznosci-o-prostocie/"
},
      {
  id: 45,
  title: "Pod szarym niebem",
  theme: "Akceptacja",
  season: "Jesień",
  month: "Listopad",
  releaseAt: "2026-11-03T00:00:00+01:00",
  body: "Wyjdź na zewnątrz, nawet jeśli pogoda nie zachęca. Nie czekaj na słońce. Poczuj chłód i wilgoć na twarzy i dłoniach. Zauważ, czy zaciskasz szczękę albo pięści, jakby ciało broniło się przed pogodą. Rozluźnij je i pozwól, by dzień był taki, jaki jest.",
  reflection: [
    "Na co czekam, zamiast przyjąć to, co jest?",
    "Co się zmienia, gdy przestaję się bronić?"
  ],
  img: "jesien-listopad-tydzien-45-cwiczenie-uwaznosci-pod-szarym-niebem-akceptacja-45A.png",
  imgB: "jesien-listopad-tydzien-45-cwiczenie-uwaznosci-pod-szarym-niebem-akceptacja-45B.png",
  blog: "/pl/pod-szarym-niebem-cwiczenie-uwaznosci-o-akceptacji/"
},
      {
  id: 46,
  title: "Wczesny zmrok",
  theme: "Ciemność",
  season: "Jesień",
  month: "Listopad",
  releaseAt: "2026-11-10T00:00:00+01:00",
  body: "Wyjdź na krótki spacer po zmroku. Zauważ, jak latarnie i mokry chodnik zmieniają miasto. Potem stań w bezpiecznym miejscu, z dala od ruchu, i oprzyj dłoń o barierkę lub ścianę. Zamknij na chwilę oczy i poczuj, jak ciało samo utrzymuje równowagę.",
  reflection: [
    "Co dostrzegam, gdy jest mniej światła?",
    "Na czym mogę polegać, gdy nie wszystko widzę?"
  ],
  img: "jesien-listopad-tydzien-46-cwiczenie-uwaznosci-wczesny-zmrok-ciemnosc-46A.png",
  imgB: "jesien-listopad-tydzien-46-cwiczenie-uwaznosci-wczesny-zmrok-ciemnosc-46B.png",
  blog: "/pl/wczesny-zmrok-cwiczenie-uwaznosci-o-ciemnosci/"
},
      {
  id: 47,
  title: "Światła w oknach",
  theme: "Bliskość",
  season: "Jesień",
  month: "Listopad",
  releaseAt: "2026-11-17T00:00:00+01:00",
  body: "Wieczorem przejdź ulicą, przy której stoją domy lub bloki. Zauważ zapalone okna: ciepłe światło, roślinę na parapecie, czyjś cień w kuchni. Nie zaglądaj do środka – patrz z daleka, na całą ulicę naraz. Za każdym oknem toczy się czyjeś życie, tak samo zwyczajne jak twoje.",
  reflection: [
    "Kto jest mi bliski, nawet gdy nie ma go obok?",
    "Komu mogę dziś dać znać, że o nim myślę?"
  ],
  img: "jesien-listopad-tydzien-47-cwiczenie-uwaznosci-swiatla-w-oknach-bliskosc-47A.png",
  imgB: "jesien-listopad-tydzien-47-cwiczenie-uwaznosci-swiatla-w-oknach-bliskosc-47B.png",
  blog: "/pl/swiatla-w-oknach-cwiczenie-uwaznosci-o-bliskosci/"
},
      {
  id: 48,
  title: "Niewidzialna troska",
  theme: "Wdzięczność",
  season: "Jesień",
  month: "Listopad",
  releaseAt: "2026-11-24T00:00:00+01:00",
  body: "Podczas spaceru zauważ ślady czyjejś troski: ławkę, latarnię, zgrabione liście, drzewo posadzone dawno temu. Ktoś o nie zadbał, choć pewnie nigdy go nie spotkasz. Zatrzymaj się przy jednym z nich i w myślach podziękuj.",
  reflection: [
    "Kto dba o mnie, choć tego nie widzę?",
    "Za co mogę dziś podziękować?"
  ],
  img: "jesien-listopad-tydzien-48-cwiczenie-uwaznosci-niewidzialna-troska-wdziecznosc-48A.png",
  imgB: "jesien-listopad-tydzien-48-cwiczenie-uwaznosci-niewidzialna-troska-wdziecznosc-48B.png",
  blog: "/pl/niewidzialna-troska-cwiczenie-uwaznosci-o-wdziecznosci/"
},
      {
  id: 49,
  title: "Pierwszy śnieg",
  theme: "Zachwyt",
  season: "Zima",
  month: "Grudzień",
  releaseAt: "2026-12-01T00:00:00+01:00",
  body: "Gdy spadnie pierwszy śnieg, wyjdź na zewnątrz albo stań przy oknie. Popatrz na płatki: każdy opada inaczej i znika, gdy dotknie ziemi. Patrz tak, jakby to był pierwszy śnieg w twoim życiu. Jeśli śniegu jeszcze nie ma, popatrz na niskie zimowe chmury.",
  reflection: [
    "Co jeszcze potrafi mnie zachwycić?",
    "Na co patrzę co dzień, nie widząc tego naprawdę?"
  ],
  img: "zima-grudzien-tydzien-49-cwiczenie-uwaznosci-pierwszy-snieg-zachwyt-49A.png",
  imgB: "zima-grudzien-tydzien-49-cwiczenie-uwaznosci-pierwszy-snieg-zachwyt-49B.png",
  blog: "/pl/pierwszy-snieg-cwiczenie-uwaznosci-o-zachwycie/"
},
      {
  id: 50,
  title: "Lód na kałuży",
  theme: "Kruchość",
  season: "Zima",
  month: "Grudzień",
  releaseAt: "2026-12-08T00:00:00+01:00",
  body: "Poszukaj kałuży pokrytej cienką warstwą lodu. Przyjrzyj się jej wzorom: liniom, pęcherzykom powietrza, uwięzionym liściom. Dotknij lodu delikatnie, opuszkiem palca, i poczuj, jak niewiele trzeba, by pękł. To, co kruche, może być jednocześnie piękne.",
  reflection: [
    "Co w moim życiu jest kruche i warte ochrony?",
    "Jak mogę łagodniej traktować własną kruchość?"
  ],
  img: "zima-grudzien-tydzien-50-cwiczenie-uwaznosci-lod-na-kaluzy-kruchosc-50A.png",
  imgB: "zima-grudzien-tydzien-50-cwiczenie-uwaznosci-lod-na-kaluzy-kruchosc-50B.png",
  blog: "/pl/lod-na-kaluzy-cwiczenie-uwaznosci-o-kruchosci/"
},
      {
  id: 51,
  title: "Najdłuższa noc",
  theme: "Nadzieja",
  season: "Zima",
  month: "Grudzień",
  releaseAt: "2026-12-15T00:00:00+01:00",
  body: "W tym tygodniu przypada najdłuższa noc w roku. Wieczorem, w domu, zwiń się w kłębek: kolana do klatki piersiowej, ramiona wokół nóg. Zostań tak przez kilka oddechów. Potem powoli się rozwiń – do siadu, potem do stania, aż do pełnej wysokości. Od teraz rok zaczyna się odwracać.",
  reflection: [
    "Na co czekam z nadzieją?",
    "Co we mnie już zaczyna się zmieniać?"
  ],
  img: "zima-grudzien-tydzien-51-cwiczenie-uwaznosci-najdluzsza-noc-nadzieja-51A.png",
  imgB: "zima-grudzien-tydzien-51-cwiczenie-uwaznosci-najdluzsza-noc-nadzieja-51B.png",
  blog: "/pl/najdluzsza-noc-cwiczenie-uwaznosci-o-nadziei/"
},
      {
  id: 52,
  title: "Krąg roku",
  theme: "Domknięcie",
  season: "Zima",
  month: "Grudzień",
  releaseAt: "2026-12-22T00:00:00+01:00",
  body: "Pod koniec roku wyjdź na krótki spacer albo stań przy oknie. Przypomnij sobie po jednej chwili z każdej pory roku – zimy, wiosny, lata i jesieni – coś, co zatrzymało twoją uwagę. Na koniec pomyśl o jednym życzeniu na nadchodzący rok i wypowiedz je w myślach.",
  reflection: [
    "Która chwila tego roku zostanie ze mną?",
    "Czego życzę sobie na kolejny rok?"
  ],
  img: "zima-grudzien-tydzien-52-cwiczenie-uwaznosci-krag-roku-domkniecie-52A.png",
  imgB: "zima-grudzien-tydzien-52-cwiczenie-uwaznosci-krag-roku-domkniecie-52B.png",
  blog: "/pl/krag-roku-cwiczenie-uwaznosci-o-domknieciu/"
}

    ],
    en: [
      { id: 1, title: "Silent Root", theme: "Stillness", season: "Winter", month: "January", body: "Enter a green space slowly. Pause often. Sit or stand still for five minutes.", reflection: ["What sounds remain when everything grows quiet?", "Where in my body do I feel stillness?"], img: "miejskie-kapiele-lesne-zima-styczen-01-cichy-korzen-A.png", imgB: "1Ben.png", blog: "/en/silent-root-a-mindfulness-exercise-in-stillness/" },
      { id: 2, title: "Hidden Strength", theme: "Endurance", season: "Winter", month: "January", body: "Look for signs of endurance — evergreen needles, moss, lichen, tightly closed buds. Touch them gently.", reflection: ["Who or what has helped me through difficult seasons?", "In what situations do I feel a sense of inner calm?"], img: "miejskie-kapiele-lesne-zima-styczen-02-ukryta-sila-A.png", imgB: "2Ben.png", blog: "/en/hidden-strength-a-mindfulness-exercise-in-endurance/" },
      { id: 3, title: "Unhurried Path", theme: "Slowness", season: "Winter", month: "January", body: "Walk at half your usual pace. Let your breath set the rhythm. With each step, fully feel the ground beneath you.", reflection: ["What do I begin to notice only when I am not rushing anywhere?", "Where in my life am I moving forward without need?"], img: "miejskie-kapiele-lesne-zima-styczen-03-niespieszna-sciezka-A.png", imgB: "3Ben.png", blog: "/en/unhurried-path-a-mindfulness-exercise-in-slowness/" },
      { id: 4, title: "Light That Reaches Us", theme: "Awakening", season: "Winter", month: "January", body: "Raise your hand toward the light. Let its warmth rest on your clothes, your skin, and gently illuminate a quiet space within you.", reflection: ["Which part of me is ready to reach for something new?", "What warms me from within?"], img: "miejskie-kapiele-lesne-zima-styczen-04-zimowe-swiatlo-A.png", imgB: "4Ben.png", blog: "/en/light-that-reaches-us-a-mindfulness-exercise-in-awakening/" },
      { id: 5, title: "Winter Breath", theme: "Rest", season: "Winter", month: "February", body: "Sit by a window or outside. Observe the softness of each breath.", reflection: ["What might it mean to rest without guilt?", "Which thoughts keep circling, and which can I let go of now?"], img: "miejskie-kapiele-lesne-zima-luty-05-zimowy-oddech-A.png", imgB: "5Ben.png", blog: "/en/winter-breath-a-mindfulness-exercise-in-rest/" },
      { id: 6, title: "Hidden Spark", theme: "Subtle Energy", season: "Winter", month: "February", body: "Look for small places where warmth gathers. It might be a ray of sunlight on a wall, or a scarf warmed by your breath.", reflection: ["What warmth do I carry within me?", "Where in my life is something beginning?"], img: "miejskie-kapiele-lesne-zima-luty-06-ukryta-iskra-A.png", imgB: "6Ben.png", blog: "/en/hidden-spark-a-mindfulness-exercise-in-subtle-energy/" },
      { id: 7, title: "Frosted Bud", theme: "Potential", season: "Winter", month: "February", body: "Find a shrub or tree and look closely at its buds — small promises waiting for the right moment.", reflection: ["What is quietly maturing within me?", "What is the smallest sign that something is beginning?"], img: "miejskie-kapiele-lesne-zima-luty-07-oszroniony-pak-A.png", imgB: "7Ben.png", blog: "/en/frosted-bud-a-mindfulness-exercise-in-potential/" },
      { id: 8, title: "First Chorus", theme: "Awakening", season: "Winter", month: "February", body: "Step outside for 2–3 minutes and listen. Notice how it was quiet for so long, and now birdsong begins to stand out. First focus on a single voice, then expand your attention to the whole chorus.", reflection: ["What do I feel when silence breaks — relief, warmth, tension, calm?", "What ‘first notes’ are returning to my life after a period of quiet?"], img: "miejskie-kapiele-lesne-zima-luty-08-pierwszy-chor-A.png", imgB: "8Ben.png", blog: "/en/first-chorus-a-mindfulness-exercise-in-awakening/" },
      { id: 9, title: "Evergreen", theme: "Steadiness", season: "Winter", month: "March", body: "Spend a moment with an evergreen tree. Breathe with it in rhythm: 4 seconds inhale, 6 seconds exhale.", reflection: ["What small things regularly calm and sustain me?"], img: "miejskie-kapiele-lesne-zima-marzec-09-zimozielony-A.png", imgB: "9Ben.png", blog: "/en/evergreen-a-mindfulness-exercise-in-steadiness/" },
      { id: 10, title: "Thaw", theme: "Softening", season: "Spring", month: "March", body: "Step outside and look for signs of thaw: small puddles, darkening bark, the quiet sheen of wet earth.", reflection: ["Where in my life can I safely soften a little?", "What changes when I allow this moment to be exactly as it is, without holding on or resisting?"], img: "miejskie-kapiele-lesne-wiosna-marzec-10-odwilz-A.png", imgB: "10Ben.png", blog: "/en/thaw-a-mindfulness-exercise-in-softening/" },
      { id: 11, title: "Earth Awakening", theme: "Renewal", season: "Spring", month: "March", body: "Step outside and pause for a moment. Listen to the quiet signals of returning life: birdsong, distant calls, gentle movement in branches. Notice what is just beginning to emerge.", reflection: ["What sounds signal renewal to me?", "What is beginning to take root in my life, slowly but surely?", "Can I allow this process to unfold at its own pace?"], img: "miejskie-kapiele-lesne-wiosna-marzec-11-przebudzenie-ziemi-A.png", imgB: "11Ben.png", blog: "/en/earth-awakening-a-mindfulness-exercise-in-renewal/" },
      { id: 12, title: "Morning Whispers", theme: "Small Wonders", season: "Spring", month: "March", body: "Spend a few minutes each morning sitting by a window or beneath a tree. Close your eyes, breathe gently, and let your attention follow the sounds of early spring — birdsong, rustling branches, the subtle pulse of awakening life. Notice which of them bring you calm, curiosity, or lightness.", reflection: ["Which small joys speak to me most right now?", "How do these subtle moments shape my mood or the way I enter the day?", "Where else during the day can I pause to hear this quiet music around me?"], img: "wiosna-marzec-tydzien-12-poranne-szepty-wiosenne-paki-niebo-12A.png", imgB: "spring-march-week-12-tiny-wonders-spring-buds-sky-12Ben.png", blog: "/en/morning-whispers-a-mindfulness-exercise-in-small-wonders/" },
      { id: 13, title: "Quiet Return", theme: "Continuity", season: "Spring", month: "March", body: "Visit a place you haven’t returned to since winter began. Pause before entering. Notice your breath. Then step in slowly, letting the place meet you as you are now.", reflection: ["What has changed?", "What has remained quietly the same?", "What in you also feels like a return?"], img: "marzec-wiosna-tydzien-13-cwiczenie-uwaznosci-powrot-do-miejsca-13A.png", imgB: "march-spring-week-13-mindfulness-exercise-returning-to-a-place-13Ben.png", blog: "/en/quiet-return-exercise-mindfulness-for-spring/" },
      { id: 14, title: "The Open Blossom", theme: "Opening", season: "Spring", month: "April", body: "Find a blossom or a leaf that is opening. Notice its shape, edges, and color. Notice what is changing.", reflection: ["Find one thing you want to be more open to. What is it?", "Think of something you’ve been holding back from. How close are you to it?", "Where might it be right to stay closed?"], img: "wiosna-kwiecien-tydzien-14-cwiczenie-uwaznosci-otwierajacy-sie-kwiat-14A.png", imgB: "spring-april-week-13-mindfulness-exercise-opening-blossom-14Ben.png", blog: "/en/opening-step-by-step-mindfulness-exercise-inspired-by-nature/" },
      { id: 15, title: "The Bright Branch", theme: "Growing", season: "Spring", month: "April", body: "Find a branch touched by light. Notice how the light moves across it: lingering on the bark, trembling on young leaves, slipping between slender twigs. Stay for a moment with this play of light and shadow. Notice what flickers, what brightens, what becomes visible only when the light falls there.", reflection: ["What in my life is beginning to grow, even if it is still delicate?", "What helps me notice the small signs of change?", "What small brightness might I have overlooked so far?"], img: "wiosna-kwiecien-tydzien-15-cwiczenie-uwaznosci-jasna-galaz-15A.png", imgB: "spring-april-week-15-mindfulness-exercise-the-bright-branch-15Ben.png", blog: "/en/the-bright-branch-a-mindfulness-exercise-on-light-and-growing/" },
      { id: 16, title: "The Soft Rain", theme: "Nourishment", season: "Spring", month: "April", body: "Pause with the rain or water for a moment. Notice how the drops gather and fall: on glass, leaves, the curve of an umbrella, or the rim of a bathtub. Listen to their rhythm. Watch the way they soften edges, deepen colors, and settle into the world. Not all nourishment arrives loudly. Some things restore us quietly: a pause, a breath, a kind word, a little shade, a little rain.", reflection: ["What nourishes me gently?", "What helps me soften and return to myself?", "What allows me to begin again without rushing?"], img: "wiosna-kwiecien-tydzien-16-miekki-deszcz-cwiczenie-uwaznosci-16A.png", imgB: "spring-april-week-16-soft-rain-mindfulness-exercise-16Ben.png", blog: "/en/the-soft-rain-a-mindfulness-exercise-on-gentle-nourishment/" },
      { id: 17, title: "The Long Morning", theme: "Awakening", season: "Spring", month: "April", body: "Spend five minutes in the morning light. Let it rest on your face, your hands, or your clothes. Notice its warmth, softness, and quiet steadiness. Stay with it for a moment before the day begins to fill. Let this light be your first meeting with the day.", reflection: ["How do I greet the day?", "What changes in me when I begin slowly?", "What kind of light do I want to carry into the hours ahead?"], img: "wiosna-kwiecien-tydzien-17-cwiczenie-uwaznosci-poranne-swiatlo-17A.png", imgB: "spring-april-week-17-mindfulness-exercise-morning-light-17Ben.png", blog: "/en/the-long-morning-a-mindfulness-exercise-in-awakening/" },
      { 
  id: 18, 
  title: "The Wandering Bee", 
  theme: "Purposeful Motion", 
  season: "Spring", 
  month: "May", 
  body: "For five minutes, watch something that moves with intention: a bee between flowers, a cyclist on a path, a branch stirred by wind, or a shadow crossing the pavement. Do not follow it to guess its destination. Notice the movement itself: pauses, turns, returns, and the small decisions along the way.", 
  reflection: [
    "Can I move slowly and still move with intention?", 
    "What helps me return to my path when I lose it?"
  ], 
  img: "wiosna-maj-tydzien-18-cwiczenie-uwaznosci-wedrujaca-pszczola-celowy-ruch-18A.png", 
  imgB: "spring-may-week-18-reflection-wandering-bee-purposeful-motion-18Ben.png",
  blog: "/en/the-wandering-bee-a-mindfulness-exercise-in-purposeful-motion/"
},
      { 
  id: 19, 
  title: "The Woven Greens", 
  theme: "Abundance", 
  season: "Spring", 
  month: "May", 
  body: "Find a place where leaves overlap: a hedge, a tree crown, grass, vines, or weeds at the edge of a path. Notice how many greens are around you: bright, fresh, deep, cool, silver, yellow, almost blue. See how one leaf rests beside another, how shapes repeat, how light passes through some surfaces. Let your gaze move slowly. You do not need to name everything or count exactly.", 
  reflection: [
    "How many greens can I notice?", 
    "What do I overlook because it feels ordinary?"
  ], 
  img: "wiosna-maj-tydzien-19-cwiczenie-uwaznosci-splot-zieleni-obfitosc-19A.png", 
  imgB: "spring-may-week-19-reflection-the-woven-greens-abundance-19B.png",
  blog: "/en/the-woven-greens-mindfulness-practice-about-abundance/"
},
      {
  id: 20,
  title: "The Clear Sky",
  theme: "Clarity",
  season: "Spring",
  month: "May",
  body: "Spend a few minutes looking at the open sky. Let your eyes rest on its space, colour, and movement. Notice clouds, light, birds, branches, or the quiet gaps between them. You do not need to search for anything. Just look upward and allow your attention to widen.",
  reflection: [
    "What clears when I look upward?",
    "What feels less urgent when I give it more space?",
    "What can I see more clearly from a little distance?"
  ],
  img: "wiosna-maj-tydzien-20-cwiczenie-uwaznosci-przejrzyste-niebo-klarownosc-20A.png",
  imgB: "spring-may-week-20-reflection-the-clear-sky-clarity-20Ben.png",
  blog: "/en/the-clear-sky-a-mindfulness-exercise-in-clarity/"
},
      {
  id: 21,
  title: "The Layers of Scent",
  theme: "Sensitivity",
  season: "Spring",
  month: "May",
  body: "Pause outdoors and notice the scents around you: flowers, wet leaves, soil, rain, or freshly cut grass. Stay long enough for the first scent to soften and for others to appear underneath it.",
  reflection: [
    "What scent reaches me first?",
    "What other scents appear when I stay a little longer?",
    "What memory, mood, or place does one of these scents bring back?"
  ],
  img: "wiosna-maj-tydzien-21-cwiczenie-uwaznosci-warstwy-zapachu-wrazliwosc-21A.png",
  imgB: "spring-may-week-21-mindfulness-exercise-the-layers-of-scent-sensitivity-21Ben.png",
  blog: "/en/the-layers-of-scent-a-mindfulness-exercise-in-sensitivity/"
},
      {
  id: 22,
  title: "The Leaning Light",
  theme: "Growth",
  season: "Spring",
  month: "May",
  body: "Pause beside a plant and notice which way it is turning. Maybe its leaves are turning toward the sun. Maybe its stem is bending slightly toward a brighter place. For a moment, observe this quiet movement toward light.",
  reflection: [
    "What do I naturally lean toward?",
    "What has been drawing my attention recently in a good, living way?",
    "Where do I feel a small movement of growth within myself?"
  ],
  img: "wiosna-maj-tydzien-22-cwiczenie-uwaznosci-swiatlo-ku-ktoremu-rosne-wzrastanie-22A.png",
  imgB: "spring-may-week-22-mindfulness-exercise-the-leaning-light-growth-22Ben.png",
  blog: "/en/the-leaning-light-a-mindfulness-exercise-in-growth/"
},
      {
  id: 23,
  title: "The Gentle Shade",
  theme: "Protection",
  season: "Spring",
  month: "June",
  body: "Sit for a moment under a tree, an awning, or the shade of a building. Notice how the air changes when you are not standing directly in the sun. Feel the coolness on your skin. Let this be a moment of rest - not hiding from the world, but finding a place where you can breathe a little more freely.",
  reflection: [
    "What gives me a sense of shelter?",
    "Where can I rest without disappearing?"
  ],
  img: "wiosna-czerwiec-tydzien-23-cwiczenie-uwaznosci-lagodny-cien-ochrona-23A.png",
  imgB: "spring-june-week-23-mindfulness-exercise-the-gentle-shade-protection-23Ben.png",
  blog: "/en/the-gentle-shade-a-mindfulness-exercise-in-protection/"
},
      {
  id: 24,
  title: "The Slow River",
  theme: "Flow",
  season: "Spring",
  month: "June",
  body: "Watch something flow: a river, a stream, rainwater in the gutter, wind moving through leaves, clouds crossing the sky, or even traffic passing by. Notice that movement does not always mean rushing. Some things find their way slowly, by following what is already possible.",
  reflection: [
    "Where can I allow myself to move more naturally?",
    "What feels easier when I stop forcing it?",
    "What path is already opening in front of me?"
  ],
  img: "wiosna-czerwiec-tydzien-24-cwiczenie-uwaznosci-powolna-rzeka-przeplyw-24A.png",
  imgB: "spring-june-week-24-mindfulness-exercise-the-slow-river-flow-24Ben.png",
  blog: "/en/the-slow-river-a-mindfulness-exercise-in-flow/"
},
      {
  id: 25,
  title: "The Golden Path",
  theme: "Radiance",
  season: "Summer",
  month: "June",
  body: "As you walk, look up and notice how the sun paints the city. Light may gather on rooflines, brighten window frames, or turn pale walls gold for a moment. Follow these small places of brightness with your eyes. Notice the city in a new way.",
  reflection: [
    "Which detail caught my attention today?",
    "How did the light change the way this place felt?",
    "What in my day brought a little warmth or brightness?"
  ],
  img: "lato-czerwiec-tydzien-25-cwiczenie-uwaznosci-zlota-sciezka-blask-25A.png",
  imgB: "summer-june-week-25-mindfulness-exercise-the-golden-path-radiance-25Ben.png",
  blog: "/en/the-golden-path-a-mindfulness-exercise-in-radiance/"
},
      {
  id: 26,
  title: "The Wide Square",
  theme: "Openness",
  season: "Summer",
  month: "June",
  body: "Find a place in the city where there is a little more space: a square, bridge, boulevard, wide pavement, or opening between buildings. Pause for a moment and look around slowly. Notice where the walls end, where the sky begins, and where the air can move through.",
  reflection: [
    "Which urban place gave me a sense of space today?",
    "What did I notice when I looked farther than usual?"
  ],
  img: "lato-czerwiec-tydzien-26-cwiczenie-uwaznosci-szeroki-plac-otwartosc-26A.png",
  imgB: "summer-june-week-26-mindfulness-exercise-the-wide-square-openness-26Ben.png",
  blog: "/en/the-wide-square-a-mindfulness-exercise-in-openness/"
},
      {
  id: 27,
  title: "The Dancing Grass",
  theme: "Play",
  season: "Summer",
  month: "July",
  body: "Find a patch of grass, a tree, or a few leaves moving in the breeze. Notice how they sway, bend, and rise again. Let your body answer their rhythm: loosen your shoulders, move your arms and hands, gently rock, or take a few light steps. For a moment, let movement have no purpose beyond the joy of it.",
  reflection: [
    "What awakened lightness in me today?",
    "What can I do without a goal, just for pleasure?"
  ],
  img: "lato-lipiec-tydzien-27-cwiczenie-uwaznosci-tanczaca-trawa-zabawa-27A.png",
  imgB: "summer-july-week-27-mindfulness-exercise-the-dancing-grass-play-27Ben.png",
  blog: "/en/the-dancing-grass-a-mindfulness-exercise-in-play/"
},
      {
  id: 28,
  title: "The Moving Tide",
  theme: "Rhythm",
  season: "Summer",
  month: "July",
  body: "Find a place where you can hear a repeating sound: a fountain, waves, wind moving through leaves, footsteps, or the hum of the city. Notice how the sound returns, shifts, and softens again. Let your breathing gradually find its pace. Simply follow the rhythm already moving around you.",
  reflection: [
    "Which rhythms support me in my daily life?",
    "Where do I need more regularity, and where do I need more freedom?"
  ],
  img: "lato-lipiec-tydzien-28-cwiczenie-uwaznosci-miejski-przyplyw-rytm-28A.png",
  imgB: "summer-july-week-28-mindfulness-exercise-the-moving-tide-rhythm-28Ben.png",
  blog: "/en/the-moving-tide-a-mindfulness-exercise-in-rhythm/"
},
      {
  id: 29,
  title: "The Warm Wind",
  theme: "Ease",
  season: "Summer",
  month: "July",
  body: "Step outside and notice the air moving across your skin. Feel the breeze on your hands, your face, or through your hair. Let your shoulders soften and your breathing become slower. You do not need to follow the wind or hold on to it. Simply allow it to move around you, carrying a little of the tension away.",
  reflection: [
    "What helps my body soften and relax?",
    "What can I let go of, just for a moment?"
  ],
  img: "lato-lipiec-tydzien-29-cwiczenie-uwaznosci-cieply-wiatr-ukojenie-29A.png",
  imgB: "summer-july-week-29-mindfulness-exercise-the-warm-wind-ease-29Ben.png",
  blog: "/en/the-warm-wind-a-mindfulness-exercise-in-ease/"
},
      {
  id: 30,
  title: "The Wide Horizon",
  theme: "Expansion",
  season: "Summer",
  month: "July",
  body: "Find a place where you can look far into the distance: across a field, from a hill, along a wide street, or toward the horizon. Let your eyes rest on what is far away instead of what is immediately in front of you. For a moment, allow your attention to stretch beyond the boundaries of the day.",
  reflection: [
    "What looks different when I step back and see the wider picture?",
    "Which concern feels smaller when I give it more space?"
  ],
  img: "lato-lipiec-tydzien-30-cwiczenie-uwaznosci-szeroki-horyzont-przestrzen-30A.png",
  imgB: "summer-july-week-30-mindfulness-exercise-the-wide-horizon-expansion-30Ben.png",
  blog: "/en/the-wide-horizon-a-mindfulness-exercise-in-expansion/"
},
      {
  id: 31,
  title: "The Light That Lingers",
  theme: "Presence",
  season: "Summer",
  month: "July",
  body: "In the evening, notice the light. Watch how slowly it leaves the windows, walls, trees, and streets, how the colours change, and how familiar places look different for a little while. Do not hurry away. Stay for another moment and simply watch the day grow quiet.",
  reflection: [
    "What moments would I like to stay in a little longer?",
    "What becomes visible when I slow down?"
  ],
  img: "lato-lipiec-tydzien-31-cwiczenie-uwaznosci-swiatlo-ktore-zostaje-obecnosc-31A.png",
  imgB: "summer-july-week-31-mindfulness-exercise-the-light-that-lingers-presence-31Ben.png",
  blog: "/en/the-light-that-lingers-a-mindfulness-exercise-in-presence/"
},
      {
  id: 32,
  title: "The Turning Leaf",
  theme: "Subtle Change",
  season: "Summer",
  month: "August",
  body: "Find one leaf beginning to change colour. Look closely at where the green gives way to yellow, red, or brown. Notice how the change does not happen all at once: one part shifts while another remains the same. Stay with it for a moment. Let this small turning remind you that change can begin quietly, almost before we notice it.",
  reflection: [
    "What small change is beginning in me?",
    "What do I want to carry with me as the season turns?"
  ],
  img: "lato-sierpien-tydzien-32-cwiczenie-uwaznosci-zmieniajacy-sie-lisc-subtelna-zmiana-32A.png",
  imgB: "summer-august-week-32-mindfulness-exercise-the-turning-leaf-subtle-change-32Ben.png",
  blog: "/en/the-turning-leaf-a-mindfulness-exercise-in-subtle-change/"
},
      {
  id: 33,
  title: "The Ripe Season",
  theme: "Abundance",
  season: "Summer",
  month: "August",
  releaseAt: "2026-09-18T00:00:00+02:00",
  body: "Choose something seasonal to eat. Notice its colour, scent, and flavour. Take a moment to enjoy what this part of the year offers. Let it remind you that some things need time before they are ready.",
  reflection: [
    "What is ready to be enjoyed in my life?",
    "What has ripened through time and care?"
  ],
  img: "lato-sierpien-tydzien-33-cwiczenie-uwaznosci-dojrzaly-czas-obfitosc-33A.png",
  imgB: "summer-august-week-33-mindfulness-exercise-the-ripe-season-abundance-33Ben.png",
  blog: "/en/the-ripe-season-a-mindfulness-exercise-in-abundance/"
},
      {
  id: 34,
  title: "The Crisp Path",
  theme: "Awareness",
  season: "Summer",
  month: "August",
  releaseAt: "2026-09-19T00:00:00+02:00",
  body: "As you walk, listen to the sounds beneath your feet. Dry leaves, gravel, pavement, grass, a puddle, the quiet rhythm of your own steps. Notice how the ground changes as you move, and how each surface answers differently. Let the sound of walking bring you back into the present moment.",
  reflection: [
    "What does movement sound like today?",
    "What changes when I pay attention to the path beneath me?"
  ],
  img: "lato-sierpien-tydzien-34-cwiczenie-uwaznosci-trzeszczaca-sciezka-uwaznosc-34A.png",
  imgB: "summer-august-week-34-mindfulness-exercise-the-crisp-path-awareness-34Ben.png",
  blog: "/en/the-crisp-path-a-mindfulness-walking-exercise/"
},
      {
  id: 35,
  title: "The Gathering Shade",
  theme: "Boundaries",
  season: "Summer",
  month: "August",
  releaseAt: "2026-09-21T00:00:00+02:00",
  body: "Find a place where sunlight meets shade. Sit close to the edge and notice the difference: warmth on one side, coolness on the other. Let this boundary remind you that limits do not always shut things out. Sometimes they create the conditions in which we can rest, breathe, and stay.",
  reflection: [
    "What boundaries are supporting me right now?",
    "Where would a little more space help me feel at ease?"
  ],
  img: "lato-sierpien-tydzien-35-cwiczenie-uwaznosci-gestniejacy-cien-granice-35A.png",
  imgB: "summer-august-week-35-mindfulness-exercise-the-gathering-shade-boundaries-35Ben.png",
  blog: "/en/the-gathering-shade-a-mindfulness-exercise-in-boundaries/"
},
      {
  id: 36,
  title: "The Weathered Branch",
  theme: "Endurance",
  season: "Summer",
  month: "September",
  releaseAt: "2026-09-22T00:00:00+02:00",
  body: "Find a branch, trunk, or piece of wood and rest your hand against it. Notice the ridges, cracks, smooth places, and scars. Feel how time has left its mark, slowly shaping the surface without taking away its strength. Let the texture remind you that being shaped by experience is not the same as being diminished.",
  reflection: [
    "What has shaped me over time?",
    "What has helped me remain steady through change?"
  ],
  img: "lato-wrzesien-tydzien-36-cwiczenie-uwaznosci-galaz-z-historia-wytrwalosc-36A.png",
  imgB: "summer-september-week-36-mindfulness-exercise-the-weathered-branch-endurance-36Ben.png",
  blog: "/en/the-weathered-branch-a-mindfulness-exercise-in-endurance/"
},
      {
  id: 37,
  title: "The Gentle Shift",
  theme: "Adaptation",
  season: "Summer",
  month: "September",
  releaseAt: "2026-09-23T00:00:00+02:00",
  body: "Notice the air at two different moments of the day, perhaps in the morning and again in the evening. Feel the change in temperature, light, movement, or scent. Let yourself notice how naturally your body responds. Some changes ask for effort. Others invite a small adjustment: a layer added, a slower pace, a different rhythm.",
  reflection: [
    "How do I adapt as the day changes?",
    "What small adjustment would make today feel easier?"
  ],
  img: "lato-wrzesien-tydzien-37-cwiczenie-uwaznosci-lagodna-zmiana-adaptacja-37A.png",
  imgB: "summer-september-week-37-mindfulness-exercise-the-gentle-shift-adaptation-37Ben.png",
  blog: "/en/the-gentle-shift-a-mindfulness-exercise-in-adaptation/"
},
      {
  id: 38,
  title: "The Long Shadow",
  theme: "Perspective",
  season: "Summer",
  month: "September",
  releaseAt: "2026-09-24T00:00:00+02:00",
  body: "Find a long shadow cast by a tree, railing, lamppost, building, or by you. Follow it with your eyes from where it begins to where it ends. Notice how the low sun stretches something ordinary into a completely different shape. For a moment, simply enjoy how familiar things can look unfamiliar from another angle.",
  reflection: [
    "What looks different when I change my perspective?"
  ],
  img: "lato-wrzesien-tydzien-38-cwiczenie-uwaznosci-dlugi-cien-perspektywa-38A.png",
  imgB: "summer-september-week-38-mindfulness-exercise-the-long-shadow-perspective-38Ben.png",
  blog: "/en/the-long-shadow-a-mindfulness-exercise-in-perspective/"
},
      {
  id: 39,
  title: "The Taste of Memory",
  theme: "Remembering",
  season: "Autumn",
  month: "September",
  releaseAt: "2026-09-26T00:00:00+02:00",
  body: "Choose a seasonal fruit and take the first bite slowly. Notice the flavour, scent, texture, and then notice what it brings with it. A kitchen, a garden, a person, a place, a particular autumn. Don’t try to search for a memory. Let the taste find one for you.",
  reflection: [
    "What memory came back with this taste?",
    "What part of myself did it bring closer?"
  ],
  img: "jesien-wrzesien-tydzien-39-cwiczenie-uwaznosci-smak-wspomnienia-39A.png",
  imgB: "autumn-september-week-39-mindfulness-exercise-the-taste-of-memory-remembering-39Ben.png",
  blog: "/en/the-taste-of-memory-a-mindfulness-exercise-in-remembering/"
},
      {
  id: 40,
  title: "Between Seasons",
  theme: "Transition",
  season: "Autumn",
  month: "September",
  releaseAt: "2026-09-29T00:00:00+02:00",
  body: "Look for a place where summer and autumn seem to exist at the same time. A green leaf beside a yellow one, a late flower among fallen leaves. Notice both without deciding which one belongs more. Change does not always replace what came before. Sometimes, for a while, both remain.",
  reflection: [
    "What am I carrying with me into the next season?",
    "What am I beginning to make room for?"
  ],
  img: "jesien-wrzesien-tydzien-40-cwiczenie-uwaznosci-miedzy-porami-roku-przejscie-40A.png",
  imgB: "autumn-september-week-40-mindfulness-exercise-between-seasons-transition-40Ben.png",
  blog: "/en/between-seasons-a-mindfulness-exercise-in-transition/"
},
      {
  id: 41,
  title: "The Soft Descent",
  theme: "Release",
  season: "Autumn",
  month: "October",
  releaseAt: "2026-10-06T00:00:00+02:00",
  body: "Watch a leaf fall from a tree. Notice how it lets go of the branch, sways in the breeze, and slowly makes its way to the ground. It does not hurry or resist the moving air. It simply allows itself to drift and settle. Stay with it for a moment. Let this small movement remind you that not everything needs to be held on to. Some things can simply be released, gently.",
  reflection: [
    "What can I put down gently?",
    "What no longer needs to be held?"
  ],
  img: "jesien-pazdziernik-tydzien-41-cwiczenie-uwaznosci-lagodne-opadanie-odpuszczanie-41A.png",
  imgB: "autumn-october-week-41-mindfulness-exercise-the-soft-descent-release-41Ben.png",
  blog: "/en/the-soft-descent-a-mindfulness-exercise-in-release/"
},
      {
  id: 42,
  title: "The Colours of Passing",
  theme: "Impermanence",
  season: "Autumn",
  month: "October",
  releaseAt: "2026-10-13T00:00:00+02:00",
  body: "Look at the colours around you. Notice how green leaves give way to yellow and brown, and how the sky changes shades as the day unfolds. The colours you see now will soon be different. Consider that impermanence does not always mean loss.",
  reflection: [
    "What is changing in my life, even as I try to hold on to it?",
    "Can I find beauty in what is passing?"
  ],
  img: "jesien-pazdziernik-tydzien-42-cwiczenie-uwaznosci-kolory-przemijania-nietrwalosc-42A.png",
  imgB: "autumn-october-week-42-mindfulness-exercise-the-colours-of-passing-impermanence-42Ben.png",
  blog: "/en/the-colours-of-passing-a-mindfulness-exercise-in-impermanence/"
},
      {
  id: 43,
  title: "The Empty Path",
  theme: "Solitude",
  season: "Autumn",
  month: "October",
  releaseAt: "2026-10-20T00:00:00+02:00",
  body: "Choose a route few people take – a side street, a quiet square, a path behind the buildings. When no one is around, notice what changes in you. Perhaps your face relaxes and your thoughts slow down. Let yourself simply be in your own company for a while.",
  reflection: [
    "What do I discover in emptiness?",
    "How do I feel in my own company?"
  ],
  img: "jesien-pazdziernik-tydzien-43-cwiczenie-uwaznosci-pusta-sciezka-odosobnienie-43A.png",
  imgB: "autumn-october-week-43-mindfulness-exercise-the-empty-path-solitude-43Ben.png",
  blog: "/en/the-empty-path-a-mindfulness-exercise-in-solitude/"
},
      {
  id: 44,
  title: "Bare Branches",
  theme: "Simplicity",
  season: "Autumn",
  month: "October",
  releaseAt: "2026-10-27T00:00:00+01:00",
  body: "Find a tree that has already lost its leaves. Look at its shape: the trunk, the limbs, the ever thinner twigs. Stand beside it and spread your arms out to the sides like branches. Feel your body stretch from your feet to your fingertips. Then lower your arms and stand still for a moment, like a tree without leaves.",
  reflection: [
    "What could I simplify in my life?",
    "What remains when the unnecessary falls away?"
  ],
  img: "jesien-pazdziernik-tydzien-44-cwiczenie-uwaznosci-nagie-galezie-prostota-44A.png",
  imgB: "autumn-october-week-44-mindfulness-exercise-bare-branches-simplicity-44Ben.png",
  blog: "/en/bare-branches-a-mindfulness-exercise-in-simplicity/"
},
      {
  id: 45,
  title: "Under a Grey Sky",
  theme: "Acceptance",
  season: "Autumn",
  month: "November",
  releaseAt: "2026-11-03T00:00:00+01:00",
  body: "Step outside, even if the weather is not inviting. Do not wait for the sun. Feel the cold and damp on your face and hands. Notice whether you are clenching your jaw or your fists, as if your body were bracing against the weather. Let them soften, and let the day be as it is.",
  reflection: [
    "What am I resisting instead of accepting?",
    "What changes when I stop bracing?"
  ],
  img: "jesien-listopad-tydzien-45-cwiczenie-uwaznosci-pod-szarym-niebem-akceptacja-45A.png",
  imgB: "autumn-november-week-45-mindfulness-exercise-under-a-grey-sky-acceptance-45Ben.png",
  blog: "/en/under-a-grey-sky-a-mindfulness-exercise-in-acceptance/"
},
      {
  id: 46,
  title: "Early Dusk",
  theme: "Darkness",
  season: "Autumn",
  month: "November",
  releaseAt: "2026-11-10T00:00:00+01:00",
  body: "Take a short walk after dark. Notice how streetlamps and wet pavement change the city. Then stand somewhere safe, away from traffic, and rest a hand on a railing or a wall. Close your eyes for a moment and feel how your body keeps its balance on its own.",
  reflection: [
    "What do I notice when there is less light?",
    "What can I rely on when I cannot see everything?"
  ],
  img: "jesien-listopad-tydzien-46-cwiczenie-uwaznosci-wczesny-zmrok-ciemnosc-46A.png",
  imgB: "autumn-november-week-46-mindfulness-exercise-early-dusk-darkness-46Ben.png",
  blog: "/en/early-dusk-a-mindfulness-exercise-in-darkness/"
},
      {
  id: 47,
  title: "Lit Windows",
  theme: "Connection",
  season: "Autumn",
  month: "November",
  releaseAt: "2026-11-17T00:00:00+01:00",
  body: "In the evening, walk along a street lined with houses or flats. Notice the lit windows: warm light, a plant on a sill, a shadow in a kitchen. Do not look inside – watch the whole street from a distance. Behind every window someone's life goes on, as ordinary as yours.",
  reflection: [
    "Who is close to me, even when far away?",
    "Who could I tell today that I think of them?"
  ],
  img: "jesien-listopad-tydzien-47-cwiczenie-uwaznosci-swiatla-w-oknach-bliskosc-47A.png",
  imgB: "autumn-november-week-47-mindfulness-exercise-lit-windows-connection-47Ben.png",
  blog: "/en/lit-windows-a-mindfulness-exercise-in-connection/"
},
      {
  id: 48,
  title: "Unseen Care",
  theme: "Gratitude",
  season: "Autumn",
  month: "November",
  releaseAt: "2026-11-24T00:00:00+01:00",
  body: "As you walk, notice the traces of someone's care: a bench, a streetlamp, raked leaves, a tree planted long ago. Someone looked after them, though you may never meet that person. Pause by one of them and say a silent thank you.",
  reflection: [
    "Who cares for me in ways I do not see?",
    "What can I be grateful for today?"
  ],
  img: "jesien-listopad-tydzien-48-cwiczenie-uwaznosci-niewidzialna-troska-wdziecznosc-48A.png",
  imgB: "autumn-november-week-48-mindfulness-exercise-unseen-care-gratitude-48Ben.png",
  blog: "/en/unseen-care-a-mindfulness-exercise-in-gratitude/"
},
      {
  id: 49,
  title: "First Snow",
  theme: "Wonder",
  season: "Winter",
  month: "December",
  releaseAt: "2026-12-01T00:00:00+01:00",
  body: "When the first snow falls, step outside or stand by a window. Watch the flakes: each one falls differently and vanishes as it touches the ground. Look as if this were the first snow of your life. If there is no snow yet, watch the low winter clouds.",
  reflection: [
    "What can still fill me with wonder?",
    "What do I see every day without really seeing?"
  ],
  img: "zima-grudzien-tydzien-49-cwiczenie-uwaznosci-pierwszy-snieg-zachwyt-49A.png",
  imgB: "winter-december-week-49-mindfulness-exercise-first-snow-wonder-49Ben.png",
  blog: "/en/first-snow-a-mindfulness-exercise-in-wonder/"
},
      {
  id: 50,
  title: "Ice on a Puddle",
  theme: "Fragility",
  season: "Winter",
  month: "December",
  releaseAt: "2026-12-08T00:00:00+01:00",
  body: "Look for a puddle covered with a thin layer of ice. Study its patterns: lines, air bubbles, leaves caught inside. Touch the ice gently with a fingertip and feel how little it would take to break it. Something fragile can also be beautiful.",
  reflection: [
    "What in my life is fragile and worth protecting?",
    "How can I be gentler with what is fragile in me?"
  ],
  img: "zima-grudzien-tydzien-50-cwiczenie-uwaznosci-lod-na-kaluzy-kruchosc-50A.png",
  imgB: "winter-december-week-50-mindfulness-exercise-ice-on-a-puddle-fragility-50Ben.png",
  blog: "/en/ice-on-a-puddle-a-mindfulness-exercise-in-fragility/"
},
      {
  id: 51,
  title: "The Longest Night",
  theme: "Hope",
  season: "Winter",
  month: "December",
  releaseAt: "2026-12-15T00:00:00+01:00",
  body: "This week brings the longest night of the year. In the evening, at home, curl up into a small ball: knees to chest, arms around your legs. Stay there for a few breaths. Then slowly unfold – to sitting, then standing, up to your full height. From now on, the year begins to turn.",
  reflection: [
    "What am I waiting for with hope?",
    "What in me is already beginning to change?"
  ],
  img: "zima-grudzien-tydzien-51-cwiczenie-uwaznosci-najdluzsza-noc-nadzieja-51A.png",
  imgB: "winter-december-week-51-mindfulness-exercise-the-longest-night-hope-51Ben.png",
  blog: "/en/the-longest-night-a-mindfulness-exercise-in-hope/"
},
      {
  id: 52,
  title: "The Full Circle",
  theme: "Closure",
  season: "Winter",
  month: "December",
  releaseAt: "2026-12-22T00:00:00+01:00",
  body: "At the end of the year, take a short walk or stand by a window. Recall one moment from each season – winter, spring, summer and autumn – something that caught your attention. Finally, think of one wish for the coming year and say it silently to yourself.",
  reflection: [
    "Which moment of this year will stay with me?",
    "What do I wish for myself in the year ahead?"
  ],
  img: "zima-grudzien-tydzien-52-cwiczenie-uwaznosci-krag-roku-domkniecie-52A.png",
  imgB: "winter-december-week-52-mindfulness-exercise-the-full-circle-closure-52Ben.png",
  blog: "/en/the-full-circle-a-mindfulness-exercise-in-closure/"
}

    ]
  };
  
  function isWeeklyCardReleased(card, now = new Date()) {
    if (!card.releaseAt) return true;

    const releaseTime = Date.parse(card.releaseAt);
    const currentTime = now instanceof Date ? now.getTime() : new Date(now).getTime();

    return Number.isFinite(releaseTime) && Number.isFinite(currentTime) && currentTime >= releaseTime;
  }

  function getWeeklyCardsForLang(lang, now = new Date()) {
    const cards = weeklyCardsData[lang] || weeklyCardsData.pl;
    return cards.filter((card) => isWeeklyCardReleased(card, now));
  }

  function getLatestWeeklyCardId(now = new Date()) {
    const sharedIds = getWeeklyCardsForLang("pl", now)
      .map((card) => card.id)
      .filter((id) => getWeeklyCardsForLang("en", now).some((card) => card.id === id));

    return sharedIds.length ? Math.max(...sharedIds) : null;
  }

  window.weeklyCardsData = weeklyCardsData;
  window.isWeeklyCardReleased = isWeeklyCardReleased;
  window.getWeeklyCardsForLang = getWeeklyCardsForLang;
  window.getLatestWeeklyCardId = getLatestWeeklyCardId;
})();
