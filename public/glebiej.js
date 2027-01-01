// „Zrozum głębiej”: rozszerzenie rozdziału. w: wzór i składowe, b: bloki [tytuł, akapity, animacja z GAN], l: powiązane rozdziały, z: [klucz SRC, strony]
// Liczby w przykładach są sprawdzone w glebiej_test.cjs
const GLEB={
'zasady-profil':{
 w:['Wzór na siłę nośną','Pz = ½ · ρ · v² · S · Cz','Wzór mówi, ile siły nośnej da skrzydło w danej chwili. Każda litera oznacza coś, co może zmienić pilot, konstruktor albo pogoda.',
  [['Pz','siła nośna, w niutonach (N)'],['ρ','gęstość powietrza, w kilogramach na metr sześcienny; przy ziemi około 1,2'],['v','prędkość względem powietrza, w metrach na sekundę'],['S','powierzchnia skrzydeł, w metrach kwadratowych'],['Cz','współczynnik siły nośnej, liczba bez jednostki; zależy od kształtu profilu i kąta natarcia']],'lot'],
 b:[
  ['Przykład z liczbami',['Weźmy przykładowy szybowiec: masa z załogą 480 kilogramów, skrzydła 16 metrów kwadratowych. W spokojnym szybowaniu siła nośna jest prawie równa ciężarowi, czyli wynosi około 4700 niutonów.','Przy 90 km/h skrzydło potrzebuje współczynnika Cz około 0,77. Przy 130 km/h wystarcza około 0,37, bo prędkość liczy się w kwadracie.','Pilot nie zmienia więc siły nośnej, gdy przyspiesza w locie prostym. Zmienia kąt natarcia: im szybciej leci, tym mniejszy kąt wystarcza.']],
  ['Dlaczego kąt natarcia ma granicę',['Przy małym kącie powietrze płynie gładko wzdłuż górnej powierzchni, a współczynnik Cz rośnie prawie równo z kątem.','Gdy kąt natarcia rośnie, powietrze za najwyższym miejscem profilu musi płynąć tam, gdzie ciśnienie jest coraz większe. Traci przy tym prędkość, jak rozpędzony rower, który wjeżdża na coraz bardziej stromą górkę.','Przy kącie krytycznym struga nie daje już rady i odrywa się od skrzydła. Dalsze ściąganie drążka tylko zmniejsza siłę nośną.'],'warstwa'],
  ['Co to znaczy w locie',['Krążysz wolno w kominie, więc lecisz z dużym kątem natarcia. Zapas do przeciągnięcia jest wtedy mały i zmniejsza go każde mocniejsze ściągnięcie drążka.','W zakręcie albo przy wyrywaniu z nurkowania skrzydło musi dać więcej siły nośnej. Kąt krytyczny osiągasz wtedy przy większej prędkości niż w locie prostym.','Na wysokości 3000 metrów powietrze jest rzadsze o około jedną czwartą. Szybowiec musi tam lecieć szybciej: zamiast 90 km/h około 105 km/h. Prędkościomierz nadal pokazuje jednak około 90, bo sam mierzy napór powietrza, a nie prawdziwą prędkość.']],
  ['Częste błędy',['„Szybowiec przeciąga się przy jednej prędkości”. Nie: przy danym ustawieniu klap przeciąga się zawsze przy tym samym kącie natarcia, a prędkość zależy jeszcze od masy i przeciążenia.','„Nos nisko, więc przeciągnięcie mi nie grozi”. Nie: przy gwałtownym ściągnięciu drążka kąt natarcia może przekroczyć granicę także w nurkowaniu.','„Siłę nośną wyjaśnia albo Newton, albo Bernoulli”. Oba opisy mówią o tym samym: jeden o odchylonym powietrzu, drugi o różnicy ciśnień.']],
  ['Granice tego opisu',['Wzór zakłada ustalony lot i jeden współczynnik dla całego skrzydła. W prawdziwym szybowcu przepływ przy kadłubie, w środku skrzydła i na końcówce jest inny.','Współczynnik Cz bierze się z pomiarów albo obliczeń dla konkretnego profilu. Liczby w tej lekcji są przykładowe. Prędkość przeciągnięcia swojego szybowca znajdziesz w instrukcji użytkowania w locie.']]],
 l:['zasady-opor','zasady-zakret','zasady-korkociag','wiedza-cisnienia'],
 z:[['GFH3','s. 3-2, 3-3 i 3-11']]},
"zasady-opor":{
 w:["Z czego składa się opór", "Cx = Cx₀ + Cz² / (π · Λ · e)", "Pierwsza część to opór, który istnieje zawsze. Druga to opór indukowany, czyli cena za siłę nośną.", [["Cx", "współczynnik oporu, liczba bez jednostki"], ["Cx₀", "współczynnik oporu szkodliwego: kształt, tarcie i zakłócenia"], ["Λ", "wydłużenie skrzydła: rozpiętość do kwadratu podzielona przez powierzchnię"], ["e", "sprawność skrzydła, zwykle trochę mniej niż 1"]], "wir"],
 b:[
  ["Przykład z liczbami", ["Szybowiec o masie 480 kilogramów i rozpiętości 18 metrów ma przy 85 km/h około 67 niutonów oporu indukowanego. Przy 170 km/h zostaje około 17 niutonów, czyli cztery razy mniej.", "Gdyby skrzydło miało 15 metrów, opór indukowany przy 85 km/h wzrósłby do około 97 niutonów. Dlatego każdy dodatkowy metr rozpiętości najbardziej pomaga w wolnym krążeniu."]],
  ["Częste błędy", ["„Winglety usuwają wiry”. Nie: winglet osłabia wir i odsuwa go od skrzydła, ale skrzydło, które daje siłę nośną, zawsze zostawia za sobą wir.", "„Cięższy szybowiec ma gorszą doskonałość”. Nie: największa doskonałość prawie się nie zmienia, tylko wypada przy większej prędkości."]],
  ["Granice tego opisu", ["Wzór dobrze opisuje spokojny lot bez przeciągnięcia. Tuż nad ziemią opór indukowany maleje, bo ziemia przeszkadza wirom, dlatego szybowiec potrafi długo płynąć nad pasem."]]],
 l:["zasady-profil", "zasady-obwiednia", "osiagi-biegunowa", "osiagi-przeskok"],
 z:[["GFH3", "s. od 3-3 do 3-7"]]},
"zasady-osie":{
 w:["Dlaczego długie skrzydło ciągnie nos", "M = F · r", "Obrót zależy nie tylko od siły, ale też od tego, jak daleko od osi ona działa. Szybowiec ma długie skrzydła, więc nawet mały opór na końcówce mocno odchyla nos.", [["M", "moment, czyli zdolność siły do obracania, w niutonometrach"], ["F", "siła, w niutonach"], ["r", "odległość siły od osi obrotu, w metrach"]], "wloczka"],
 b:[
  ["Przykład z liczbami", ["Lotka opuszczona 8 metrów od kadłuba dodaje 20 niutonów oporu. To moment 160 niutonometrów. Ta sama siła 4 metry od kadłuba dałaby tylko 80."]],
  ["Spróbuj na animacji", ["Zostaw drążek wychylony i dodaj pedał po tej samej stronie, aż włóczka się wyprostuje. Potem wychyl sam pedał i zobacz, że błąd powstaje także w drugą stronę."]],
  ["Częste błędy", ["„Szybowcem skręca się pedałami”. Nie: tor zakrzywia pochylona siła nośna, a pedał tylko ustawia kadłub wzdłuż powietrza.", "„Włóczka i kulka uciekają w tę samą stronę”. Nie: przy tym samym błędzie uciekają w przeciwne strony. Nogę dodajesz po stronie kulki albo po stronie przeciwnej do włóczki."]],
  ["Granice tego opisu", ["Animacja pokazuje samą zasadę. W prawdziwym szybowcu potrzebne wychylenie pedału zależy od prędkości: im wolniej lecisz, tym więcej nogi trzeba."]]],
 l:["zasady-zakret", "zasady-slizg", "wiedza-stery"],
 z:[["GFH3", "s. 3-13"]]},
"zasady-statecznosc":{
 w:["Zapas stateczności", "zapas = (xN − xS) / c", "Zapas mówi, jak daleko środek ciężkości leży przed punktem, w którym szybowiec przestaje wracać. Podaje się go w procentach cięciwy skrzydła.", [["xN", "położenie środka równowagi obojętnej"], ["xS", "położenie środka ciężkości"], ["c", "średnia cięciwa skrzydła"]], "kolysanie"],
 b:[
  ["Przykład z liczbami", ["Skrzydło ma średnią cięciwę 89 centymetrów, a środek ciężkości leży 9 centymetrów przed środkiem równowagi obojętnej. Zapas wynosi około 10 procent.", "Lżejszy pilot przesuwa środek ciężkości o 5 centymetrów do tyłu. Zapas spada do około 4,5 procent, więc szybowiec reaguje na drążek dużo żywiej."]],
  ["Dwa pytania o stateczność", ["Pierwsze pytanie: czy szybowiec zaczyna wracać? Jeśli tak, jest stateczny statycznie. Drugie: czy wahania maleją? Jeśli tak, jest stateczny także dynamicznie.", "Ustaw na animacji tłumienie poniżej zera. Szybowiec dalej próbuje wrócić, ale każde wahnięcie jest większe od poprzedniego."]],
  ["Częste błędy", ["„Kołysanie trzeba gonić drążkiem”. Nie: spóźnione ruchy ręki potrafią kołysanie rozbujać. Ustaw drążek łagodnie w potrzebnym położeniu i daj szybowcowi chwilę.", "„Im więcej stateczności, tym lepiej”. Nie: bardzo stateczny szybowiec trudno podnieść do lądowania, a ogon musi mocniej ciągnąć w dół, co kosztuje osiągi."]],
  ["Granice tego opisu", ["Animacja pokazuje tylko ruch nosa w górę i w dół. W prawdziwym locie zmieniają się przy tym także prędkość i wysokość. Dozwolony zakres środka ciężkości podaje zawsze instrukcja szybowca."]]],
 l:["osiagi-wywazenie", "zasady-korkociag", "wiedza-stery"],
 z:[["GFH3", "s. od 3-7 do 3-10"]]},
"zasady-zakret":{
 w:["Wzór na promień kręgu", "r = v² / (g · tan φ)", "Z tego wzoru widać, dlaczego krąży się wolno: prędkość liczy się w kwadracie, więc małe przyspieszenie mocno powiększa krąg.", [["r", "promień kręgu, w metrach"], ["v", "prędkość, w metrach na sekundę"], ["g", "przyspieszenie ziemskie, 9,81 metra na sekundę do kwadratu"], ["φ", "kąt przechylenia"]], "krag"],
 b:[
  ["Przykład z liczbami", ["Przy 90 km/h i przechyleniu 30 stopni promień wynosi około 110 metrów, a pełny krąg trwa około 28 sekund. Przy 45 stopniach promień spada do około 64 metrów."]],
  ["Co to znaczy w locie", ["Noszenie jest zwykle najsilniejsze w środku komina, a szybowiec opada tym szybciej, im bardziej jest przechylony. Najlepszy krąg to taki, w którym różnica między nimi jest największa.", "Poszukaj tego kręgu na animacji: zmieniaj przechylenie i obserwuj, kiedy wznoszenie jest największe."]],
  ["Częste błędy", ["„W zakręcie przeciągnięcie grozi przy tej samej prędkości co w locie prostym”. Nie: przy 45 stopniach przychodzi przy prędkości o około 19 procent większej.", "„Ciężki szybowiec krąży tak samo ciasno jak lekki”. Przy tej samej prędkości tak, ale ciężki musi lecieć szybciej, więc jego krąg jest większy."]],
  ["Granice tego opisu", ["Wzór dotyczy zakrętu ustalonego i skoordynowanego w spokojnym powietrzu. Komin na animacji jest okrągły i ma 3 metry na sekundę w środku. Prawdziwy bywa nierówny i pochylony przez wiatr."]]],
 l:["procedury-komin", "zasady-slizg", "zasady-obwiednia", "meteo-termika"],
 z:[["GFH3", "s. od 3-10 do 3-13"]]},
"zasady-korkociag":{
 w:["Skąd bierze się autorotacja", "Δα ≈ ω · y / v", "Gdy szybowiec się przechyla, jedno skrzydło jedzie w dół, a drugie w górę. Opadające dostaje powietrze także od spodu, więc jego kąt natarcia rośnie.", [["Δα", "zmiana kąta natarcia, w radianach; jeden radian to około 57 stopni"], ["ω", "prędkość przechylania, w radianach na sekundę"], ["y", "odległość od kadłuba, w metrach"], ["v", "prędkość lotu, w metrach na sekundę"]], "autorotacja"],
 b:[
  ["Przykład z liczbami", ["Szybowiec leci wolno, 22 metry na sekundę, i przechyla się z prędkością pół radiana na sekundę. Sześć metrów od kadłuba kąt natarcia zmienia się o prawie 8 stopni: na jednym skrzydle w górę, na drugim w dół."]],
  ["Dlaczego raz pomaga, a raz szkodzi", ["Przed przeciągnięciem większy kąt daje więcej siły nośnej. Opadające skrzydło samo się podpiera i obrót gaśnie.", "Za kątem krytycznym jest odwrotnie: większy kąt daje mniej siły nośnej. Opadające skrzydło opada jeszcze szybciej, a rosnący opór ciągnie je do tyłu."]],
  ["Częste błędy", ["„Opadające skrzydło podniosę lotką”. W przeciągnięciu to pułapka: opuszczona lotka jeszcze zwiększa kąt natarcia tego skrzydła i może przyspieszyć korkociąg.", "„Stroma spirala to też korkociąg”. Nie: w spirali skrzydło nie jest przeciągnięte, a prędkość szybko rośnie. W korkociągu prędkość pozostaje mała. Od tego zależy, jak wyprowadzić szybowiec."]],
  ["Granice tego opisu", ["Animacja pokazuje tylko początek zjawiska i samo przechylanie. Prawdziwy korkociąg to także odchylanie i pochylanie. Sposób wyprowadzenia bierz z instrukcji swojego szybowca i ćwicz go tylko z instruktorem."]]],
 l:["zasady-profil", "zasady-slizg", "osiagi-wywazenie", "procedury-ladowanie"],
 z:[["GFH3", "s. od 3-14 do 3-16"]]},
"zasady-flatter":{
 w:["Kiedy drgania gasną, a kiedy rosną", "A(t) = A₀ · eᵏᵗ", "O wszystkim decyduje znak liczby k. Gdy jest ujemna, drgania gasną. Gdy jest dodatnia, rosną same, nawet jeśli podmuch dawno minął.", [["A(t)", "wielkość drgań po czasie t"], ["A₀", "wielkość drgań na początku"], ["k", "tempo narastania, na sekundę; zależy od prędkości lotu i konstrukcji"]], "flatter"],
 b:[
  ["Przykład z liczbami", ["Weźmy k równe 2. Drganie o wielkości 1 milimetra po 2 sekundach ma już około 55 milimetrów. Dlatego przy flatterze nie ma czasu na zastanawianie się."]],
  ["Po co ciężarek w lotce", ["Lotka jest cięższa za osią obrotu niż przed nią. Gdy skrzydło rusza w górę, lotka zostaje w tyle i wychyla się tak, że pcha skrzydło dalej. Ciężarek przed osią usuwa to opóźnienie."]],
  ["Częste błędy", ["„W spokojnym powietrzu mogę trochę przekroczyć VNE”. Nie: flatter nie potrzebuje turbulencji. Wystarczy mały ruch steru.", "„Na dużej wysokości czerwona linia znaczy to samo”. Nie zawsze: w rzadkim powietrzu prawdziwa prędkość jest większa od wskazywanej. Wiele instrukcji podaje tabelę niższych wartości VNE dla dużych wysokości."]],
  ["Granice tego opisu", ["Prędkości na animacji są przykładowe, a drgania powiększone i spowolnione. Prawdziwą granicę wyznacza producent w obliczeniach i próbach. Pilot zna tylko VNE i nigdy jej nie przekracza."]]],
 l:["zasady-obwiednia", "wiedza-stery", "wiedza-przeglad"],
 z:[["GFH3", "s. 3-10"]]},
"zasady-slizg":{
 w:["Kiedy zakręt jest skoordynowany", "tan φ = v · ω / g", "Do każdego przechylenia pasuje jedna prędkość obrotu. Gdy obie się zgadzają, kulka leży w środku i nic nie ciągnie cię na bok.", [["φ", "kąt przechylenia"], ["v", "prędkość lotu, w metrach na sekundę"], ["ω", "prędkość obrotu, w radianach na sekundę"], ["g", "przyspieszenie ziemskie, 9,81 metra na sekundę do kwadratu"]], "kulka"],
 b:[
  ["Przykład z liczbami", ["Przy 90 km/h i przechyleniu 30 stopni szybowiec powinien obracać się o 13 stopni na sekundę. Ustaw to na animacji: kulka wróci na środek."]],
  ["Częste błędy", ["„Kulka uciekła w prawo, więc wciskam lewy pedał”. Odwrotnie: nogę dodajesz po tej stronie, po której jest kulka.", "„Nisko nad ziemią bezpieczniej dokręcić samą nogą niż przechylić się bardziej”. To jeden z najgroźniejszych błędów: powstaje wyślizg, a wewnętrzne skrzydło może się przeciągnąć pierwsze."]],
  ["Granice tego opisu", ["Animacja zakłada stałą prędkość 90 km/h i powiększa kąt, pod którym powietrze napływa z boku. Prawdziwy szybowiec częściowo sam ustawia się w strudze dzięki statecznikowi pionowemu."]]],
 l:["zasady-osie", "zasady-zakret", "zasady-korkociag", "procedury-ladowanie"],
 z:[["GFH3", "s. 3-13, 3-14 i 3-16"]]},
"zasady-obwiednia":{
 w:["Ile przeciążenia dodaje podmuch", "Δn = ρ · v · w · a · S · k / (2 · m · g)", "Podmuch od dołu zmienia kierunek, z którego napływa powietrze. Kąt natarcia rośnie, a razem z nim siła nośna i przeciążenie.", [["Δn", "przyrost przeciążenia"], ["w", "prędkość podmuchu w górę, w metrach na sekundę"], ["a", "przyrost współczynnika siły nośnej na radian, tu około 5,4"], ["k", "współczynnik złagodzenia, bo szybowiec zdąży się unieść; tu około 0,58"], ["m · g", "ciężar szybowca, w niutonach"]], "podmuch"],
 b:[
  ["Przykład z liczbami", ["Podmuch 7 metrów na sekundę przy 120 km/h daje przeciążenie około 2,5. Ten sam podmuch przy 200 km/h daje już około 3,5."]],
  ["Co to znaczy w locie", ["Podmuch dodaje się do tego, co robisz sterami. Dlatego w burzliwym powietrzu najpierw zwalniasz, a dopiero potem wykonujesz energiczne manewry."]],
  ["Częste błędy", ["„Do VA mogę ruszać sterami, jak chcę”. Nie: ta granica dotyczy jednego pełnego wychylenia jednego steru. Szybkie ruchy tam i z powrotem mogą uszkodzić szybowiec także poniżej VA.", "„Lekki szybowiec lepiej znosi podmuchy”. Pod względem przeciążenia jest odwrotnie: im mniejsza masa, tym większy przyrost od tego samego podmuchu."]],
  ["Granice tego opisu", ["Wzór zakłada nagły, równy podmuch i sztywne skrzydło. Prawdziwe skrzydło ugina się i łagodzi uderzenie. Liczby są przykładowe, a dopuszczalne prędkości i przeciążenia podaje instrukcja szybowca."]]],
 l:["zasady-profil", "zasady-flatter", "zasady-zakret"],
 z:[["GFH3", "s. 3-11"]]}
};
function glebiej(k,dz){const g=GLEB[k];if(!g)return'';const[t,f,o,S,lab]=g.w,gan=q=>q?`<div class="gan" data-g="${q}"></div>`:'',bl=(h,x,ot)=>`<details${ot?' open':''}><summary>${h}</summary>${x}</details>`,P=a=>a.map(x=>`<p>${x}</p>`).join('');
 return`<section class="gl"><h2>Zrozum głębiej</h2><p class="m">Ta część wykracza poza podstawy. Możesz wrócić do niej później.</p>${bl(t,`<p class="wzr">${f}</p><p>${o}</p><dl>${S.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>${gan(lab)}`,1)}${g.b.map(([h,a,r])=>bl(h,P(a)+gan(r),r)).join('')}${bl('Powiązane rozdziały',`<ul>${g.l.map(q=>`<li><a href="#przedmiot-${q}">${dz(q).t}</a></li>`).join('')}</ul>`)}${bl('Źródła tego rozdziału',`<ul>${g.z.map(([q,s])=>`<li><a href="${SRC[q][1]}" target="_blank" rel="noopener">${SRC[q][0]}</a> <span>${s}</span></li>`).join('')}</ul>`)}</section>`}

