// Prawo na świecie: [region, [kraj...]]. Każdy fakt ma źródło w "z"; "b" to rzeczy, których nie udało się potwierdzić w przepisie. Sprawdzone 31.12.2026.
const SWIAT=[
['Europa',[
 {k:'ue',n:'Unia Europejska',r:[
  ['Kto stanowi przepisy','Rozporządzenia wydaje Komisja Europejska, a przygotowuje je EASA. Licencję wydaje urząd krajowy, w Polsce Prezes ULC.'],
  ['Dokument pilota','Licencja SPL. Jest jedna dla wszystkich państw należących do systemu EASA, także dla Szwajcarii i Norwegii.'],
  ['Wiek','Samodzielny lot od 14 lat, licencja od 16 lat.'],
  ['Praktyka','Co najmniej 15 godzin szkolenia, w tym 10 z instruktorem i 2 samodzielnie pod nadzorem, oraz 45 startów i lądowań.'],
  ['Zdrowie','Orzeczenie LAPL albo klasy 2.'],
  ['Na co uważać','Te przepisy opisują pozostałe rozdziały tego modułu. Poszczególne państwa mogą mieć własne zasady, na przykład dla przestrzeni powietrznej, dlatego przed lotem za granicą czytasz AIP danego państwa.']],
  z:[['EASA, przepisy szybowcowe (Part-SFCL i Part-SAO)',SB],['EASA, przepisy ruchu SERA',SE]]},
 {k:'gb',n:'Wielka Brytania',r:[
  ['Kto stanowi przepisy','Urząd CAA. Szkolenie prowadzą kluby zrzeszone w British Gliding Association (BGA).'],
  ['Dokument pilota','Brytyjska licencja SPL. Od 30 września 2025 roku jest obowiązkowa w szybowcach, które podlegają przepisom Part 21.'],
  ['Wiek','Licencja od 16 lat.'],
  ['Praktyka','Zasady szkolenia wywodzą się z unijnego Part-SFCL, ale po wyjściu z Unii zmienia je już samo państwo.'],
  ['Zdrowie','Wystarcza oświadczenie pilota o stanie zdrowia, Pilot Medical Declaration. Może je zastąpić orzeczenie LAPL albo klasy 2.'],
  ['Na co uważać','Kto nie ma SPL, jest traktowany jak uczeń. Licencja brytyjska i licencja unijna to dziś dwa osobne dokumenty.']],
  b:'Zasady latania w Wielkiej Brytanii z licencją wydaną w Unii.',
  z:[['CAA, wymagania dla SPL','https://www.caa.co.uk/general-aviation/pilot-licences/sailplanes/sailplane-licence-requirements/'],['CAA, komunikat SW2025/266','https://skywise.caa.co.uk/alerts/reminder-sailplane-licenses-and-ratings-conversion-2/'],['BGA, licencja SPL','https://members.gliding.co.uk/pilot-licence-conversion/']]},
 {k:'tr',n:'Turcja',r:[
  ['Kto stanowi przepisy','Turecki urząd lotnictwa cywilnego SHGM.'],
  ['Dokument pilota','Licencja pilota szybowcowego SPL wydawana przez SHGM.'],
  ['Wiek','Licencja od 17 lat. Potrzebne jest też wykształcenie średnie.'],
  ['Praktyka','Co najmniej 24 godziny lotu w ośrodku uznanym przez SHGM.'],
  ['Zdrowie','Orzeczenie klasy 1 albo 2.'],
  ['Na co uważać','Turcja nie należy do systemu EASA, więc licencja unijna nie działa tam automatycznie.']],
  b:'Liczba startów i lotów samodzielnych oraz zasady uznawania licencji zagranicznych.',
  z:[['SHGM, licencja szybowcowa','https://web.shgm.gov.tr/en/preview/2100-glider-pilot-license-gpl-processes']]}]],
['Ameryka Północna',[
 {k:'us',n:'USA',r:[
  ['Kto stanowi przepisy','Federalny urząd lotnictwa FAA. Zasady dla pilotów są w części 61 zbioru przepisów 14 CFR, a zasady lotu w części 91.'],
  ['Dokument pilota','Najczęściej private pilot certificate z uprawnieniem glider. Osobnej licencji szybowcowej nie ma: szybowiec to jedna z kategorii, które wpisuje się do licencji.'],
  ['Wiek','Samodzielny lot od 14 lat, licencja od 16 lat.'],
  ['Praktyka','Co najmniej 10 godzin i 20 lotów na szybowcach, w tym 2 godziny samodzielnie z 10 startami i lądowaniami. Pilot, który ma już 40 godzin na statkach cięższych od powietrza, potrzebuje 3 godzin i 10 lotów samodzielnych. W obu przypadkach dochodzą 3 loty z instruktorem tuż przed egzaminem.'],
  ['Zdrowie','Do lotów szybowcem orzeczenie lekarskie nie jest wymagane. Pilot sam ocenia, czy jest zdolny do lotu, i nie lata, gdy choruje.'],
  ['Na co uważać','Wysokość podaje się w stopach, a ciśnienie w calach słupa rtęci. Trzeba też znać angielski w mowie i piśmie.']],
  z:[['14 CFR 61.103, wymagania ogólne','https://www.ecfr.gov/current/title-14/chapter-I/subchapter-D/part-61/subpart-E/section-61.103'],['14 CFR 61.109, praktyka','https://www.ecfr.gov/current/title-14/chapter-I/subchapter-D/part-61/subpart-E/section-61.109'],['14 CFR 61.23, badania','https://www.ecfr.gov/current/title-14/chapter-I/subchapter-D/part-61/subpart-A/section-61.23'],['FAA, Glider Flying Handbook, 2024, rozdz. 1','https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/glider_handbook']]},
 {k:'ca',n:'Kanada',r:[
  ['Kto stanowi przepisy','Transport Canada. Wymagania dla szybowników zawiera norma 421.24 przepisów CARs.'],
  ['Dokument pilota','Pilot licence – glider.'],
  ['Wiek','Pozwolenie ucznia od 14 lat, licencja od 16 lat.'],
  ['Praktyka','Co najmniej 6 godzin szkolenia w ciągu 24 miesięcy przed złożeniem wniosku, w tym godzina z instruktorem i 2 godziny samodzielnie z 20 startami i lądowaniami. Do tego 15 godzin teorii i egzamin z progiem 60 procent.'],
  ['Zdrowie','Orzeczenie kategorii 4. Przy dobrym stanie zdrowia wystarcza podpisane oświadczenie.'],
  ['Na co uważać','Licencja pozwala latać w dzień z widocznością. Egzamin zdaje się po angielsku albo po francusku.']],
  z:[['Transport Canada, norma 421','https://tc.canada.ca/en/corporate-services/acts-regulations/list-regulations/canadian-aviation-regulations-sor-96-433/standards/standard-421-flight-crew-permits-licences-ratings-canadian-aviation-regulations-cars'],['Canadian Aviation Regulations, 401.24','https://laws.justice.gc.ca/eng/regulations/SOR-96-433/section-401.24-20251217.html'],['Transport Canada, poradnik TP 876','https://tc.canada.ca/en/aviation/publications/study-reference-guide-glider-pilot-licence-tp-876']]}]],
['Ameryka Południowa',[
 {k:'br',n:'Brazylia',r:[
  ['Kto stanowi przepisy','Brazylijski urząd ANAC. Licencję szybowcową opisuje podczęść H przepisu RBAC 61.'],
  ['Dokument pilota','Licença de piloto de planador. Pozwala dowodzić każdym szybowcem, jeśli pilot ma praktykę w danym sposobie startu.'],
  ['Wiek','Licencja od 16 lat. Przed ukończeniem 18 lat nie wolno latać nad gęsto zaludnionym terenem.'],
  ['Praktyka','Szkolenie w stowarzyszeniu albo ośrodku uznanym przez ANAC, egzamin teoretyczny i praktyczny. Kurs teorii nie jest obowiązkowy.'],
  ['Zdrowie','Orzeczenie co najmniej klasy 4.'],
  ['Na co uważać','Dokumenty i egzamin są po portugalsku.']],
  b:'Wymagana liczba godzin i lotów. Podaje ją punkt 61.161 przepisu RBAC 61.',
  z:[['Rząd Brazylii, licencja pilota szybowcowego','https://www.gov.br/pt-br/servicos/obter-licenca-e-habilitacao-para-piloto-de-planador']]},
 {k:'ar',n:'Argentyna',r:[
  ['Kto stanowi przepisy','Argentyński urząd ANAC. Licencję szybowcową opisuje rozdział H przepisu RAAC 61 w wydaniu ze stycznia 2026 roku.'],
  ['Dokument pilota','Licencia de piloto de planeador.'],
  ['Wiek','Licencja od 16 lat.'],
  ['Praktyka','Co najmniej 6 godzin szkolenia, w tym 2 godziny samodzielnie, oraz 20 startów i lądowań. Kto ma licencję samolotową albo śmigłowcową, może skrócić szkolenie najwyżej o połowę.'],
  ['Zdrowie','Orzeczenie według przepisu RAAC 67. Licencja jest ważna tak długo jak orzeczenie.'],
  ['Na co uważać','Pasażera wolno zabrać po 10 godzinach lotu na szybowcach. Do przedłużenia uprawnień potrzeba 6 lotów w ciągu roku, każdy po co najmniej 15 minut, w tym 3 w ostatnim półroczu.']],
  b:'Klasa orzeczenia lekarskiego dla szybowników w nowym wydaniu przepisu.',
  z:[['RAAC, część 61, wydanie VI','https://servicios.infoleg.gob.ar/infolegInternet/anexos/420000-424999/422623/res65.pdf']]},
 {k:'cl',n:'Chile',r:[
  ['Kto stanowi przepisy','Chilijski urząd DGAC. Licencje pilotów opisuje norma DAN 61, zmieniana w 2025 i 2026 roku.'],
  ['Dokument pilota','Licencia de piloto de planeador.'],
  ['Na co uważać','Latanie w pobliżu Andów oznacza silną falę, turbulencję i duże wysokości. Przed takim lotem potrzebujesz wprowadzenia przez miejscowego instruktora.']],
  b:'Wiek, liczba godzin i klasa orzeczenia. Sprawdź je w aktualnym tekście normy DAN 61.',
  z:[['DGAC, zmiana normy DAN 61 z 2025 roku','https://www.diariooficial.interior.gob.cl/publicaciones/2025/07/22/44204/01/2671392.pdf'],['ChileAtiende, licencje lotnicze','https://www.chileatiende.gob.cl/fichas/4476-licencias-y-habilitaciones-aeronauticas-solicitud-y-revalidacion']]}]],
['Azja',[
 {k:'jp',n:'Japonia',r:[
  ['Kto stanowi przepisy','Biuro lotnictwa cywilnego JCAB w ministerstwie MLIT.'],
  ['Dokument pilota','Licencja pilota prywatnego w kategorii szybowców. Dzieli się na klasy: szybowce wyczynowe bez silnika i dwa rodzaje motoszybowców.'],
  ['Wiek','Licencja od 16 lat.'],
  ['Praktyka','W klasie szybowców wyczynowych co najmniej 3 godziny samodzielnego lotu, 30 lotów na holu i ćwiczenie wyprowadzania z przeciągnięcia. Motoszybowce wymagają dodatkowo lotów z pracującym silnikiem.'],
  ['Na co uważać','Egzaminy państwowe i materiały do nauki są po japońsku. MLIT publikuje przykładowe pytania.']],
  b:'Rodzaj badań lekarskich i zasady uznawania licencji zagranicznych.',
  z:[['MLIT, wytyczne do licencji lotniczych, 2026','https://safetyp.cab.mlit.go.jp/wp-content/uploads/2026/07/航空従事者技能証明等に関する事務処理要領（2.7）.pdf'],['MLIT, przykładowe pytania egzaminacyjne','https://www.mlit.go.jp/koku/content/002005355.pdf'],['Obunsha, warunki przystąpienia do egzaminu','https://passnavi.obunsha.co.jp/shinro/license-job/sharyo-0523/']]},
 {k:'in',n:'Indie',r:[
  ['Kto stanowi przepisy','Rząd Indii, a nadzór prowadzi urząd DGCA. W 2026 roku nowy zbiór Bharatiya Vayuyan Niyam zastąpił przepisy z 1937 roku.'],
  ['Dokument pilota','Pilot’s Licence dla szybowców, wydawana przez DGCA.'],
  ['Na co uważać','Starsze poradniki powołują się na uchylone przepisy Aircraft Rules. Zanim z nich skorzystasz, sprawdź datę wydania.']],
  b:'Wiek, liczba godzin i badania według nowych przepisów.',
  z:[['Rząd Indii, Bharatiya Vayuyan Niyam 2026','https://pib.gov.in/FactsheetDetails.aspx?Id=151161'],['DGCA, akty i przepisy','https://www.dgca.gov.in/digigov-portal/jsp/dgca/topHeader/aZIndex/AtoZindex.jsp']]}]],
['Australia i Oceania',[
 {k:'au',n:'Australia',r:[
  ['Kto stanowi przepisy','Urząd CASA. Szybownictwo prowadzi na jego podstawie organizacja Gliding Australia, która działa według części 149 przepisów CASR.'],
  ['Dokument pilota','Glider Pilot Certificate (GPC) wydawany przez Gliding Australia. Licencja GPL z CASA służy głównie do uznania kwalifikacji za granicą.'],
  ['Praktyka','Szkolenie według programu Gliding Australia, zakończone oceną szefa wyszkolenia w klubie.'],
  ['Zdrowie','Wymagania określa Gliding Australia. Piloci z zagranicy w większości przypadków składają oświadczenie o stanie zdrowia.'],
  ['Na co uważać','Certyfikat GPC jest ważny tylko razem z członkostwem w Gliding Australia. Członkiem musi być także gość z zagranicy.']],
  b:'Najniższy wiek i minimalna liczba lotów do certyfikatu GPC.',
  z:[['CASA, organizacje sportów lotniczych','https://www.casa.gov.au/aircraft/sport-aviation/sport-aviation-self-administering-organisations'],['Gliding Australia, licencja GPL','https://glidingaustralia.org/casa-gpc/'],['Gliding Australia, piloci z zagranicy','https://glidingaustralia.org/foreignpilots/']]},
 {k:'nz',n:'Nowa Zelandia',r:[
  ['Kto stanowi przepisy','Urząd CAA. Szybowce mają własną część przepisów, Part 104. Jedyną uznaną organizacją szybowcową jest Gliding New Zealand.'],
  ['Dokument pilota','Certyfikat pilota szybowcowego z Gliding New Zealand albo licencja prywatna z kategorią szybowców.'],
  ['Wiek','Od 16 lat. Młodszy pilot potrzebuje zgody instruktora kategorii A albo B na każdy lot.'],
  ['Na co uważać','Loty za pieniądze wymagają licencji zawodowej, ukończonych 18 lat i orzeczenia klasy 1.']],
  b:'Liczba lotów i wymagania zdrowotne do certyfikatu Gliding New Zealand.',
  z:[['CAA, Part 104, przepisy szybowcowe','https://www.aviation.govt.nz/assets/rules/consolidations/Part_104_Consolidation.pdf'],['Gliding New Zealand, licencja zawodowa','https://gliding.co.nz/wp-content/uploads/2023/11/CPL-Application-Procedure.pdf']]}]],
['Afryka',[
 {k:'za',n:'Republika Południowej Afryki',r:[
  ['Kto stanowi przepisy','Urząd SACAA. Licencję szybowcową opisuje część 68 przepisów Civil Aviation Regulations.'],
  ['Dokument pilota','Glider pilot licence. Potrzebne jest też świadectwo radiotelefonisty.'],
  ['Wiek','Uczeń od 14 lat, licencja od 16 lat.'],
  ['Praktyka','Co najmniej 40 lotów na szybowcach, w tym co najmniej 6 godzin samodzielnie, oraz co najmniej 10 lotów w każdym sposobie startu.'],
  ['Zdrowie','Orzeczenie klasy 4.'],
  ['Na co uważać','Kandydat musi należeć do uznanej organizacji lotnictwa rekreacyjnego.']],
  b:'Rozkład lotów na szkolne i samodzielne. Dostępny w sieci tekst przepisu jest niepełny.',
  z:[['Civil Aviation Regulations, 68.03.1','https://www.acts.co.za/civil-aviation-act-2009/nr425_68_03_1_requirement.php'],['Civil Aviation Regulations, 68.03.2','https://www.acts.co.za/civil-aviation-act-2009/nr425_68_03_2_experience.php']]}]]];
function prawoSwiat(el,k,tyt){const i=Math.max(0,SWIAT.findIndex(r=>r[1].some(c=>c.k==k))),R=SWIAT[i][1],c=R.find(c=>c.k==k)||R[0],h=q=>'#przedmiot-prawo-swiat-'+q,fl=q=>`<img class="fla" src="flagi/${q}.svg" width="28" height="21" alt="">`,a=(q,t,on,f='')=>`<a href="${h(q)}"${on?' aria-current="true"':''}>${f}${t}</a>`;
 el.innerHTML=`<div id="lh"><a class="bk" href="#przedmiot-prawo">${tyt}</a><h1>Prawo na świecie</h1><p class="wst">W każdym państwie szybowiec lata tak samo, ale przepisy bywają różne. Wybierz region i kraj, a zobaczysz, kto wydaje przepisy, jakiego dokumentu potrzebujesz i na co uważać.</p></div>
<div class="kr"><nav class="tabs" aria-label="Region">${SWIAT.map(([n,L],j)=>a(L[0].k,n,j==i)).join('')}</nav><nav class="krs" aria-label="Kraj">${R.map(q=>a(q.k,q.n,q==c,fl(q.k))).join('')}</nav>
<article class="pl krk"><div class="krt">${fl(c.k)}<h2 tabindex="-1">${c.n}</h2></div><dl>${c.r.map(([t,x])=>`<div><dt>${t}</dt><dd>${x}</dd></div>`).join('')}</dl>${c.b?`<p class="krb"><b>Do sprawdzenia:</b> <span>${c.b}</span></p>`:''}<div class="zro"><h3>Źródła</h3><ul>${c.z.map(([t,u])=>`<li><a href="${encodeURI(u)}" target="_blank" rel="noopener">${t}</a></li>`).join('')}</ul></div></article>
<aside class="krp"><h3>Zanim polecisz za granicą</h3><ol><li>Zapytaj miejscowy klub i urząd, czy uznają Twoją licencję i orzeczenie.</li><li>Przeczytaj AIP tego państwa: klasy przestrzeni, strefy i częstotliwości.</li><li>Sprawdź, czy ubezpieczenie szybowca obejmuje to państwo.</li><li>Zrób lot wprowadzający z instruktorem, który zna okolicę.</li></ol><p class="uw">To skrót do nauki, a nie porada prawna. Przepisy zmieniają się często, dlatego przed lotem zawsze sprawdź oryginał. Stan na 31 grudnia 2026 roku.</p></aside></div>`;
 // zmiana kraju nie przewija strony do góry; czytnik ekranu dostaje nowy nagłówek
 if(prawoSwiat.y!=null){const y=prawoSwiat.y;prawoSwiat.y=null;setTimeout(()=>{scrollTo(0,y);el.querySelector('h2').focus({preventScroll:true})})}
 const t=el.querySelector('.tabs'),o=t.querySelector('[aria-current]');t.scrollLeft=o.offsetLeft-t.offsetLeft-20; // na telefonie wybrany region od razu widać
 el.querySelectorAll('.kr nav a').forEach(q=>q.onclick=()=>prawoSwiat.y=scrollY)}
