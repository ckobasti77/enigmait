# Enigma IT — novi copy za ceo sajt

Verzija 2 · 29.08.2026
Kupac kome se obraćamo: **vlasnik firme, ne tehničko lice.**
Ime brenda: **Enigma IT.**
Brojke: **samo ono što se može proveriti.**

---

## 0. Pravila glasa (za sve buduće tekstove)

Sajt već ima jednu stranicu napisanu tačnim glasom — `/projects`. Njen komentar u kodu kaže:
*"nema metrika: nemamo pristup analitici tih sajtova, pa bi procenat ovde bio broj koji niko ne
može da proveri."* To je standard. Ceo sajt se povlači na njega.

**1. Nula neprevedenog žargona u tekstu koji čita klijent.**
Reči koje se brišu sa sajta: observability, composable, backlog grooming, GTM, OKR, DX,
zero-trust, latency-sensitive, touchpoint, enablement, stakeholder, rollout, asset, deliverable,
engagement, always-on, brand-safe, escalation path, governance.
Tehnički nazivi (Next.js, React, Figma, Meta Ads) smeju **samo u traci sa alatima** — tamo su
signal ozbiljnosti, u rečenici su prepreka.

**2. Piše se šta klijent DOBIJA, ne šta mi radimo.**
Ne: "Composable CMS temelji koji growth timovima omogućavaju objavljivanje bez trenja."
Nego: "Cene, slike i tekstove menjate sami. Bez zvanja nas."

**3. Rečenice kratke. Prva reč nosi.**
Ako rečenica ima više od 20 reči — seče se na dve.

**4. Nijedna brojka bez izvora.** Obećanje sa rokom je dozvoljeno (to je obaveza koja se može
prekršiti, pa je poštena). Procenat koji niko ne može da proveri nije.

**5. Ono što je nezgodno — kaže se prvo.** Cena, rok, šta ne radimo. To gradi poverenje brže
od bilo koje tvrdnje o kvalitetu.

---

## 1. Globalne izmene (sve stranice)

| Šta | Sada | Novo |
|---|---|---|
| Ime u metadata, footeru, JSON-LD | Enigma Digital | **Enigma IT** |
| Telefon | +44 20 4577 1943 | **srpski broj** — UK broj na sajtu srpske firme je prvi signal da nešto nije kako izgleda |
| Adresa | nema | **bar grad** u footeru i JSON-LD (`addressLocality`) |
| Godina | nema | **"Radimo od 20XX."** u footeru — reci mi godinu |
| `/about` | prazan folder | **napisana stranica** — vidi §8 |

---

## 2. POČETNA

### 2.1 Hero

**Sada:**
> One line. Everything connected.
> Product, engineering and design as one continuous system — not three vendors.

Problem: ne kaže se šta firma radi. Klijent koji prvi put dođe ne zna da li prodajete sajtove,
konsalting ili softver. Kul je, ali ne prodaje.

**Novo — glavni predlog:**

> ## Sajt koji vam dovodi posao.
> Ne samo da izgleda dobro — nego znate koliko vam je upita doneo.
> Web, aplikacije, dizajn i marketing radi jedan tim. Vi imate jedan broj telefona.
>
> `[Zatražite plan]` `[Pogledajte radove]`

**Alternativa A — ako želiš da zadržiš efekat jedne linije u 3D logotipu:**
> ## Jedna linija. Sve povezano.
> Sajt, dizajn, aplikacija i oglašavanje iz jednog tima — i jedan izveštaj koji pokazuje šta od
> toga donosi upite.

**Alternativa B — najdirektnija:**
> ## Pravimo sajtove i aplikacije za firme u Srbiji.
> I posle lansiranja ostajemo — da vidite šta radi, a šta ne.

Preporučujem glavni predlog. Alternativa A čuva vezu sa 3D kockom koja crta jednu liniju,
pa ako ti je ta vizuelna ideja važna — uzmi nju.

### 2.2 Sekcija „Šest disciplina. Jedan tim."

**Kicker:** Odaberite gde vam najviše treba
**Naslov:** Šest usluga. Jedan tim.
**Lede:** Svaka je zaokružena — strategija, dizajn i izrada u istoj sobi. Možete uzeti jednu ili sve.

### 2.3 Četiri koraka (sekcija „Product discovery / Dizajn / Inženjering / Skaliranje")

**Sada** su naslovi na engleskom-u-srpskom i opisi puni žargona. Novo:

| Sada | Novo naslov | Novo telo |
|---|---|---|
| Product discovery i strategija | **Razumemo posao** | Pre nego što bilo šta crtamo, pitamo kako zarađujete, ko su vam mušterije i šta vas trenutno koči. Iz toga izlazi plan. |
| Dizajn iskustva i interfejsa | **Crtamo pre nego što gradimo** | Vidite kako sve izgleda i radi dok je još u fajlu. Menjanje tada je besplatno — kasnije nije. |
| Inženjering i integracije | **Gradimo da izdrži** | Sajt koji radi brzo, ne pada i može da se dograđuje. Kod ostaje vaš. |
| Skaliranje i kontinuirano unapređenje | **Ostajemo posle lansiranja** | Merimo šta donosi upite i popravljamo ono što ih ne donosi. |

### 2.4 Sekcija „Izazovi"

Trenutni tekst je opšte mesto („Korisnici očekuju besprekorna, personalizovana i brza digitalna
iskustva"). Ništa ne znači nikome. Novo — pravi problemi tvog kupca:

| Naslov | Telo |
|---|---|
| **Sajt koji niko ne otvara** | Postoji, plaćen je, i stoji. Nema ga na Google-u, ne vodi nikuda i niko preko njega ne javlja. |
| **Ne znate odakle vam mušterije** | Objavljujete, plaćate oglase, nešto se dešava — ali ne znate šta od toga radi, pa ne znate šta da povećate. |
| **Firma vas drži kao taoca** | Nemate pristup sopstvenom sajtu, nalozima ili domenu. Svaka sitna izmena ide preko nekoga i čeka se. |
| **Konkurent izgleda ozbiljnije nego što jeste** | Isti posao, isti kvalitet — ali on ima sajt kome se veruje, a vi Instagram profil. |
| **Sve radi neko drugi, a niko ne odgovara** | Sajt jedan, mreže drugi, oglasi treći. Kad nešto ne valja, svako pokazuje na onog drugog. |

Poslednja stavka je direktan uvod u tvoju ponudu — jedan tim za sve. Zato ide poslednja.

### 2.5 Pet faza procesa

Naslovi ostaju (to je srž). Opisi se skraćuju i konkretizuju:

| Faza | Sada | Novo |
|---|---|---|
| 01 IDEJA & ANALIZA | Razumemo vaš biznis, ciljeve i korisnike... | **Sednemo i pitamo.** Kako zarađujete, ko vam je mušterija, šta vas koči. Izlazi plan sa rokom i cenom. |
| 02 PLANIRANJE & DIZAJN | Kreiramo strategiju, strukturu i dizajn... | **Vidite pre nego što se gradi.** Nacrt svake stranice, na telefonu i na kompjuteru. Menjamo dok ne bude kako treba. |
| 03 RAZVOJ & IMPLEMENTACIJA | Gradimo brzo, sigurno i skalabilno rešenje... | **Gradimo.** Svake nedelje vidite dokle smo stigli na živoj adresi. Bez iznenađenja na kraju. |
| 04 TESTIRANJE & OPTIMIZACIJA | Temeljno testiramo svaki detalj... | **Proveravamo sve.** Na svakom telefonu, u svakom pregledaču, na sporom internetu. I merimo koliko se brzo otvara. |
| 05 LAUNCH & PODRŠKA | Pokrećemo projekat i ostajemo uz vas... | **Puštamo i ostajemo.** Sajt ide uživo, vi dobijate pristup svemu, a mi izveštaj svakog meseca. |

---

## 3. /services — pregled usluga

**Eyebrow:** Šest usluga
**Naslov:** Uzmite jednu. Ili sve.
**Opis:** Većina firmi nam dođe zbog jedne stvari — najčešće sajta. Onda se ispostavi da fali i
ono što ide uz njega: da se pojavi na Google-u, da mreže rade isto, da sve izgleda kao ista firma.
Možete uzeti samo ono što vam treba sada, a dodati ostalo kad zatreba. Ne menjate tim.

**Traka sa brojkama — sada:** `30+ isporučenih lansiranja` · `8 wks prosečna isporuka` · `98% zadržavanje klijenata`
**Novo:** `6 sajtova uživo` · `Svaka adresa se može otvoriti` · `Sve ostaje na vaše ime`

> Zašto ovako: „30+ lansiranja" i „98% zadržavanje" ne mogu da se provere, a portfolio pokazuje
> šest projekata — pa broj sam sebi protivreči na istom sajtu. Šest koje čovek može da klikne
> vredi više od trideset koje ne može.

**Fusnota — sada:** „Treba vam nešto posebno? Kombinujemo timove oko vaše mape puta, zatim
predajemo rešenje uz dokumentaciju i enablement."
**Novo:** Niste sigurni šta vam tačno treba? Napišite šta vas muči — mi ćemo reći šta bi rešilo,
i šta ne treba da plaćate.

**CTA:** `[Zatražite plan]` · `[Pogledajte radove]`

---

## 4. IZRADA WEB SAJTOVA — `/services/web-development`

### Hero
- **Eyebrow:** Web sajtovi i prodavnice
- **Naslov:** Sajt koji radi posao, a ne stoji
- **Lede:** Pravimo sajtove koji se brzo otvaraju, dobro izgledaju na telefonu i vode posetioca do
  jedne stvari — da vas pozove, napiše ili poruči. Ako prodajete online, radimo i prodavnicu sa
  naplatom.
- **CTA:** `[Zatražite plan]` · `[Pogledajte radove]`

### Traka sa brojkama
`6 sajtova uživo` · `2 prodavnice sa naplatom` · `Plan za 48 sati` · `Kod ostaje vaš`

> Sve četiri se mogu proveriti. Stare (`<2s`, `99.9% SLO`, `4 ned.`, `+40%`) ne mogu.

### Šta radimo — 6 stavki
**Kicker:** Šta ulazi u posao
**Naslov:** Sajt, a ne samo stranica
**Lede:** Šest stvari koje sajt mora da ima da bi vam donosio posao, a ne samo postojao.

| Naslov | Telo |
|---|---|
| **Sajt koji sami menjate** | Cene, slike, tekstove i nove stranice menjate sami, iz jednostavnog panela. Bez zvanja nas i bez čekanja. |
| **Prodavnica sa naplatom** | Katalog, korpa, plaćanje karticom ili pouzećem, praćenje zaliha. Radi na telefonu jednako dobro kao na kompjuteru. |
| **Brzo otvaranje** | Sporo otvaranje je najčešći razlog zašto ljudi odustanu pre nego što išta vide. Merimo to i optimizujemo dok ne bude brzo. |
| **Forme koje stvarno stižu** | Upit sa sajta pada vam u mejl i vidite odakle je čovek došao. Ne u spam, ne u prazno. |
| **Povezivanje sa onim što već koristite** | Zakazivanje termina, magacin, fiskalni račun, mejl lista — sajt priča sa tim, ne postoji odvojeno. |
| **Sigurnost i održavanje** | Rezervne kopije, sertifikat, ažuriranja. Ako nešto padne, mi to vidimo pre vas. |

### Proces — 5 koraka
**Kicker:** Kako ide
**Naslov:** Pet koraka, i uvek znate gde smo
**Lede:** Nema faze u kojoj se ne javljamo dve nedelje.

| Korak | Telo | Šta dobijate |
|---|---|---|
| **1. Razgovor i plan** | Pitamo kako posao funkcioniše, ko vam je mušterija i šta hoćete da se dogodi kada neko otvori sajt. | Plan sa stranicama, rokom i cenom |
| **2. Nacrt** | Nacrtamo svaku stranicu, na telefonu i na kompjuteru. Vi kažete šta menjamo. | Nacrt koji možete da kliknete |
| **3. Izrada** | Gradimo. Svake nedelje sajt stoji na privremenoj adresi i možete ga otvoriti. | Živa adresa od prve nedelje |
| **4. Provera** | Testiramo na telefonima, tabletima i sporom internetu. Merimo brzinu i popravljamo. | Izveštaj o brzini i ispravkama |
| **5. Lansiranje i predaja** | Sajt ide uživo. Dobijate sve lozinke, uputstvo i snimak kako se menja sadržaj. | Pristupi, uputstvo i snimak obuke |

### Zašto mi — 4 stavke
**Kicker:** Zašto mi
**Naslov:** Razlika se vidi šest meseci kasnije
**Lede:** Na dan lansiranja svaki sajt izgleda dobro. Pitanje je šta se dešava posle.

| Naslov | Telo |
|---|---|
| **Sve ostaje na vaše ime** | Domen, hosting, nalozi, kod — sve je vaše i vi imate pristup. Ako sutra odete kod nekog drugog, ništa ne ostaje kod nas. |
| **Merimo, pa tvrdimo** | Postavljamo merenje na svaki sajt koji napravimo. Ne da bismo imali lepe grafikone, nego da bismo znali koja stranica donosi upite. |
| **Jedan sagovornik** | Ne dobijate menadžera koji prenosi poruke. Pišete čoveku koji radi na vašem sajtu. |
| **Ne prodajemo ono što vam ne treba** | Ako vam je dovoljna jedna stranica, reći ćemo da vam je dovoljna jedna stranica. |

### Šta dobijate posle lansiranja
**Kicker:** Posle lansiranja
**Naslov:** Ne prestaje kad sajt ode uživo

- Mesečni izveštaj: koliko ljudi je došlo, odakle i šta su radili na sajtu.
- Rezervna kopija svakog dana i vraćanje na prethodnu verziju ako nešto pođe naopako.
- Ažuriranja i bezbednosne zakrpe — bez da vi to pratite.
- Izmene sadržaja koje ne stižete sami da uradite.
- Praćenje brzine i popravke kad počne da usporava.
- Uputstvo i obuka za vas ili nekog iz vašeg tima.

**Traka sa alatima:** Next.js · React · TypeScript · Tailwind · Node.js · PostgreSQL · Vercel

### Česta pitanja

**Koliko traje izrada sajta?**
Prezentacioni sajt od pet do osam stranica: tri do pet nedelja. Prodavnica: šest do deset. Tačan
rok dobijate u planu, pre nego što bilo šta platite.

**Koliko košta?**
Zavisi od broja stranica i da li ima prodaja. Cena je u planu koji šaljemo u roku od 48 sati od
vašeg upita, i ne menja se u toku posla osim ako vi ne tražite nešto novo.

**Mogu li sam da menjam sadržaj?**
Da. To je podrazumevano, ne doplata. Dobijate panel u kome menjate tekstove, slike i cene, plus
snimak od desetak minuta kako se to radi.

**Šta ako već imam sajt?**
Pogledamo ga i kažemo pošteno: da li se isplati popraviti postojeći ili napraviti novi. Nekad je
jeftinije popraviti, i onda to i kažemo.

**Da li se sajt vidi na Google-u?**
Sajt pravimo tako da Google može da ga pročita — to je uključeno. Ali pojavljivanje pri vrhu za
tražene pojmove je zaseban, duži posao; to je usluga SEO i GEO.

**Ko je vlasnik sajta kad završimo?**
Vi. Domen, hosting nalog, kod i sav sadržaj. Predajemo sve lozinke pri lansiranju.

**Šta ako nešto pukne posle predaje?**
Trideset dana posle lansiranja popravljamo besplatno sve što je naša greška. Posle toga ide
kroz održavanje ili se plaća po satu — kako vam odgovara.

**Radite li sa firmama van Srbije?**
Radimo, ali sajt je uvek na jeziku vaše mušterije. Ako prodajete u Srbiji, sve je na srpskom.

### Završni CTA
**Naslov:** Recite šta pravite
**Telo:** Napišite u dve rečenice čime se bavite i šta hoćete od sajta. Vraćamo plan sa rokom i
cenom u roku od 48 sati. Bez obaveze.
**CTA:** `[Zatražite plan]` · `[Pogledajte radove]`

### SEO
- **Title:** Izrada web sajtova i online prodavnica — Enigma IT
- **Description:** Pravimo sajtove i prodavnice za firme u Srbiji. Brzo se otvaraju, rade na telefonu
  i sadržaj menjate sami. Plan sa cenom i rokom u roku od 48 sati.

---

## 5. UI / UX DIZAJN — `/services/ui-ux-design`

### Hero
- **Eyebrow:** Dizajn i korisničko iskustvo
- **Naslov:** Da posetilac odmah zna gde da klikne
- **Lede:** Dizajniramo tako da čovek koji prvi put dođe za pet sekundi shvati čime se bavite i
  šta treba da uradi. Sve nacrtamo i pokažemo pre nego što se napiše prva linija koda.
- **CTA:** `[Zakažite razgovor]` · `[Pogledajte radove]`

### Traka sa brojkama
`Nacrt pre koda` · `Radi na svakom telefonu` · `Figma fajl je vaš` · `Bez gotovih šablona`

> Stare (`+30% vreme na zadatku`, `-25% grešaka`, `+18 NPS`) nemaju izvor. Ni jedna od njih nije
> merena na tvom projektu.

### Šta radimo — 6 stavki
**Kicker:** Šta ulazi u posao
**Naslov:** Od pitanja do gotovog nacrta

| Naslov | Telo |
|---|---|
| **Razumemo ko dolazi na sajt** | Pitamo vas i, gde je moguće, vaše mušterije. Dizajn koji ne zna kome se obraća je ukras. |
| **Raspored pre lepote** | Prvo rešimo šta ide gde i kojim redom, pa onda kako izgleda. Obrnuto se uvek vraća na početak. |
| **Izgleda kao ista firma svuda** | Boje, slova i dugmad definišemo jednom, pa sve buduće stranice izlaze usklađene same od sebe. |
| **Nacrt koji možete da kliknete** | Ne slika — nego nešto kroz šta se prolazi kao kroz pravi sajt. Vidite gde zapinje pre nego što se gradi. |
| **Radi i za one kojima je teže** | Dovoljan kontrast, čitljiva slova, sve dostupno i sa tastature. Deo posla, ne doplata. |
| **Pokret koji pomaže, ne smeta** | Animacija ima svrhu: da pokaže da se nešto desilo. Ako usporava — izbacujemo je. |

### Proces — 5 koraka
**Kicker:** Kako ide
**Naslov:** Pet koraka do nacrta koji se može graditi

| Korak | Telo | Šta dobijate |
|---|---|---|
| **1. Razgovor i uvid** | Ko dolazi, šta traži, gde se trenutno gubi. | Sažetak nalaza i mapa puta korisnika |
| **2. Skica** | Rasporedimo sadržaj bez boja i slika — samo šta ide gde. | Skice svih ključnih stranica |
| **3. Dizajn** | Boje, slova, slike, dugmad. Prvo telefon, pa kompjuter. | Gotov dizajn svih stranica |
| **4. Nacrt koji radi** | Povezujemo ekrane da možete da prođete kroz sajt kao pravi posetilac. | Klikabilan nacrt |
| **5. Provera i dorada** | Pustimo 5-7 ljudi da ga koriste i gledamo gde zastaju. | Spisak ispravki po prioritetu |

### Zašto mi — 4 stavke
**Kicker:** Zašto mi
**Naslov:** Lep izgled je posledica, ne cilj
**Lede:** Cilj je da čovek uradi ono zbog čega je došao. Lepota dolazi uz to.

| Naslov | Telo |
|---|---|
| **Crtamo za vašu mušteriju, ne za portfolio** | Ono što dobija nagrade i ono što dovodi upite često nije isto. Biramo drugo. |
| **Ne krećemo od šablona** | Kupljeni šablon se prepozna, i vaša firma onda liči na još deset. Krećemo od praznog lista. |
| **Vidite sve pre koda** | Izmena u nacrtu traje sat vremena. Ista izmena posle izrade traje nedelju dana i plaća se. |
| **Radionica, ne prezentacija** | Ne dolazimo da vam pokažemo gotovo. Crtamo zajedno sa vama, pa nema iznenađenja na kraju. |

### Šta dobijate
**Kicker:** Šta ostaje kod vas
**Naslov:** Predaja bez nagađanja

- Svi dizajn fajlovi na vaše ime — otvorite ih i kod nekog drugog ako ikad zatreba.
- Spisak boja, slova i razmaka koji se koriste, da sve buduće stranice budu usklađene.
- Slike i ikone u svim formatima i veličinama koje su vam potrebne.
- Beleške za onoga ko gradi — šta se dešava na klik, šta na telefonu, šta kad nema podataka.
- Kako izgleda kad nešto pođe naopako: prazna korpa, greška u formi, nema rezultata pretrage.
- Kratka obuka da neko iz vašeg tima može sam da napravi novu stranicu u istom stilu.

**Traka sa alatima:** Figma · FigJam · Framer · Storybook · Maze · Lottie

### Česta pitanja

**Koliko traje dizajn?**
Za sajt od pet do osam stranica: dve do tri nedelje od prvog razgovora do gotovog nacrta.

**Moram li da imam gotov tekst pre dizajna?**
Ne morate, ali pomaže. Ako nemate, dizajniramo sa privremenim tekstom i pišemo pravi u hodu —
to je uključeno.

**Šta ako mi se ne dopadne?**
U drugom koraku vidite skice pre nego što se uloži vreme u boje i slike. Tu je najjeftinije reći
„ne, ovo nije to". Zato taj korak i postoji.

**Radite li dizajn i ako sajt gradi neko drugi?**
Da. Predajemo fajlove i beleške u obliku koji svaki developer razume, i ostajemo na raspolaganju
dok gradi.

**Da li dizajnirate po postojećem brendu?**
Da. Ako imate boje, logo i slova — poštujemo ih. Ako vidimo da nešto ne radi, reći ćemo, ali
odluka je vaša.

**Može li se popraviti postojeći sajt bez potpune izrade iznova?**
Često može. Pogledamo gde se ljudi gube i predložimo najmanju izmenu koja to rešava. Ponekad je
to jedno dugme i jedan naslov.

### Završni CTA
**Naslov:** Da vidimo gde vam sajt gubi ljude
**Telo:** Pošaljite adresu sajta. Prođemo kroz njega kao vaša mušterija i javimo tri stvari koje
bismo prvo promenili. Besplatno, bez obaveze.
**CTA:** `[Zakažite razgovor]` · `[Pogledajte radove]`

### SEO
- **Title:** UI/UX dizajn sajtova i aplikacija — Enigma IT
- **Description:** Dizajniramo sajtove i aplikacije tako da posetilac odmah zna šta da uradi.
  Sve vidite kao klikabilan nacrt pre izrade. Fajlovi ostaju vaši.

---

## 6. IZRADA MOBILNIH APLIKACIJA — `/services/mobile-app-development`

### Hero
- **Eyebrow:** Mobilne aplikacije
- **Naslov:** Aplikacija koju ljudi zaista otvore drugi put
- **Lede:** Pravimo aplikacije za iPhone i Android — od ideje do objavljivanja u prodavnicama.
  Vodimo i predaju Apple-u i Google-u, što je deo koji najčešće zapinje.
- **CTA:** `[Isplanirajmo aplikaciju]` · `[Pogledajte radove]`

### Traka sa brojkama
`iPhone i Android` · `Objavljivanje vodimo mi` · `Nalozi na vaše ime` · `Plan za 48 sati`

> Stare (`8 ned.`, `60 fps`, `99.5%`, `4.8 ocena`) nisu merene ni na jednom vašem projektu.

### Šta radimo — 6 stavki
**Kicker:** Šta ulazi u posao
**Naslov:** Od ideje do prodavnice

| Naslov | Telo |
|---|---|
| **Šta ulazi u prvu verziju** | Najveća greška je praviti sve odjednom. Zajedno odlučimo šta ide u prvu verziju, a šta čeka. |
| **Jedna izrada, oba telefona** | Pravimo tako da radi i na iPhone-u i na Android-u, bez da se plaća dvaput. |
| **Koristi ono što telefon ima** | Kamera, lokacija, obaveštenja, otisak prsta — kada je potrebno i kada ima smisla. |
| **Povezivanje sa vašim sistemom** | Ako već imate magacin, bazu ili sajt, aplikacija radi sa tim, a ne pored toga. |
| **Testiranje na pravim telefonima** | Ne samo na najnovijem modelu. Na starijim i sporijim, jer ih vaše mušterije imaju. |
| **Objavljivanje i sve oko njega** | Opis, slike, pravila o privatnosti, odgovori na primedbe recenzenata. Sve to vodimo mi. |

### Proces — 5 koraka
**Kicker:** Kako ide
**Naslov:** Od razgovora do prodavnice

| Korak | Telo | Šta dobijate |
|---|---|---|
| **1. Razgovor i opseg** | Šta aplikacija treba da radi i šta ne mora u prvoj verziji. | Plan prve verzije sa rokom i cenom |
| **2. Nacrt ekrana** | Nacrtamo svaki ekran i povežemo ih da možete da prođete kroz aplikaciju. | Klikabilan nacrt |
| **3. Izrada i testiranje** | Gradimo. Instaliramo vam probnu verziju na telefon da pratite. | Probna verzija na vašem telefonu |
| **4. Objavljivanje** | Pripremamo sve za Apple i Google i vodimo postupak odobrenja. | Aplikacija u obe prodavnice |
| **5. Posle objavljivanja** | Pratimo pada li negde, šta korisnici rade i šta traže. | Mesečni izveštaj i plan izmena |

### Zašto mi — 4 stavke
**Kicker:** Zašto mi
**Naslov:** Objavljivanje je pola posla
**Lede:** Aplikacija koja je gotova a nije prošla odobrenje ne postoji.

| Naslov | Telo |
|---|---|
| **Vodimo postupak odobrenja** | Apple i Google odbijaju iz sitnica. Znamo ih, pripremimo unapred i odgovaramo na primedbe. |
| **Nalozi glase na vas** | Apple i Google nalog otvaramo na vaše ime i vi ste vlasnik. Aplikacija ne visi o nama. |
| **Prvo najmanja verzija koja ima smisla** | Radije puštamo manje pa dograđujemo, nego da čekate šest meseci na nešto što niko nije probao. |
| **Kažemo i kad vam ne treba aplikacija** | Za dosta poslova dobar sajt na telefonu radi isto, a košta višestruko manje. To ćemo reći. |

### Šta dobijate posle objavljivanja
**Kicker:** Posle objavljivanja
**Naslov:** Aplikacija koja ostaje živa

- Prilagođavanje novim verzijama iPhone-a i Android-a — inače prestane da radi.
- Obaveštenje čim negde počne da puca, i popravka pre nego što vam se korisnici jave.
- Puštanje novih funkcija postepeno, prvo manjem broju korisnika.
- Odgovaranje na recenzije i doterivanje opisa u prodavnici.
- Izveštaj: koliko ljudi otvori aplikaciju drugi put, gde odustaju, šta koriste najviše.
- Sve lozinke i pristupi kod vas, od prvog dana.

**Traka sa alatima:** React Native · Flutter · Swift · Kotlin · Expo · Firebase

### Česta pitanja

**Koliko traje izrada aplikacije?**
Prva upotrebljiva verzija: osam do dvanaest nedelja. Zavisi koliko toga ima. Tačan rok stoji u planu.

**Da li treba da pravim i za iPhone i za Android?**
Ne obavezno. Pogledamo šta vaše mušterije koriste i, ako je jedna strana ubedljivo veća, krećemo od nje.

**Šta ako mi Apple ili Google odbije aplikaciju?**
To se dešava i normalan je deo posla. Mi odgovaramo na primedbe i ponovo predajemo — bez doplate.

**Može li aplikacija da radi bez interneta?**
Za delove koji to traže — može. Reći ćemo šta ima smisla čuvati na telefonu, a šta ne.

**Ko plaća naloge u prodavnicama?**
Vi, jer glase na vas. Apple naplaćuje godišnju članarinu, Google jednokratno. Kažemo tačne iznose
pre nego što počnemo.

**Šta ako mi zapravo ne treba aplikacija?**
Onda ćemo tako i reći. Ako sajt prilagođen telefonu rešava isto, to je jeftinije i brže — i nemamo
interes da vam prodamo skuplje.

### Završni CTA
**Naslov:** Recite šta aplikacija treba da radi
**Telo:** Napišite u par rečenica čemu služi i kome. Vraćamo plan prve verzije, rok i cenu u roku
od 48 sati — i pošteno mišljenje da li vam aplikacija uopšte treba.
**CTA:** `[Isplanirajmo aplikaciju]` · `[Pogledajte radove]`

### SEO
- **Title:** Izrada mobilnih aplikacija za iPhone i Android — Enigma IT
- **Description:** Pravimo aplikacije od ideje do objavljivanja u App Store i Google Play.
  Vodimo postupak odobrenja, nalozi glase na vas. Plan i cena u roku od 48 sati.

---

## 7. SEO I GEO — `/services/seo-geo`

### Hero
- **Eyebrow:** Vidljivost na Google-u i u AI pretragama
- **Naslov:** Da vas nađu kad kucaju ono što prodajete
- **Lede:** Radimo da se pojavite kada neko u vašem gradu ukuca uslugu koju nudite — i na Google-u
  i u ChatGPT-u, Gemini-ju i drugim AI pretragama, gde ljudi sve češće traže preporuku.
- **CTA:** `[Zatražite pregled sajta]` · `[Pogledajte radove]`

### Traka sa brojkama
`Google i AI pretrage` · `Plan za 90 dana` · `Izveštaj svakog meseca` · `Pristupi ostaju vaši`

> Stare (`30% rast saobraćaja`, `50+ optimizovanih strana`, `12 tržišta`) su obećanja rezultata
> koji ne zavise samo od nas. To se ne stavlja na sajt.

### Šta radimo — 6 stavki
**Kicker:** Šta ulazi u posao
**Naslov:** Vidljivost se gradi, ne kupuje

| Naslov | Telo |
|---|---|
| **Pregled sajta** | Prvo nađemo šta koči: sporo otvaranje, stranice koje Google ne vidi, naslovi koji ništa ne govore. |
| **Šta ljudi zaista kucaju** | Ne ono što mi mislimo da kucaju. Izvučemo prave pojmove i koliko ih se traži u Srbiji. |
| **Stranica po usluzi i po gradu** | Ako radite u tri grada, treba vam stranica za svaki. Jedna opšta stranica ne rangira nigde. |
| **Google profil firme** | Mapa, radno vreme, slike, recenzije. Za lokalne usluge ovo često donosi više poziva nego sam sajt. |
| **Da vas AI pretrage citiraju** | ChatGPT i slični vuku odgovore sa sajtova koji su jasno strukturirani. Sajt pišemo tako da bude jedan od njih. |
| **Izveštaj koji se razume** | Ne 40 strana grafikona. Za koje pojmove ste se popeli, koliko je ljudi došlo i koliko se javilo. |

### Proces — 5 koraka
**Kicker:** Kako ide
**Naslov:** Kvartalni plan, mesečni izveštaj

| Korak | Telo | Šta dobijate |
|---|---|---|
| **1. Pregled i merenje** | Gde ste sada, za šta se već pojavljujete i šta tehnički koči. | Pregled sajta i početno stanje |
| **2. Plan** | Koje pojmove ciljamo prvo — one gde ima najviše šanse za najmanje truda. | Plan za 90 dana sa prioritetima |
| **3. Popravke** | Radimo tehničke izmene i prepravljamo naslove i tekstove ključnih stranica. | Spisak urađenog, stranicu po stranicu |
| **4. Nove stranice** | Pravimo stranice po uslugama i gradovima i sređujemo Google profil. | Nove stranice uživo |
| **5. Merenje i nastavak** | Vidimo šta je proradilo, radimo više toga i menjamo ono što nije. | Mesečni izveštaj i ažuriran plan |

### Zašto mi — 4 stavke
**Kicker:** Zašto mi
**Naslov:** Radimo izmene, ne samo preporuke
**Lede:** Većina izveštaja završi u fascikli jer nema ko da ih sprovede. Mi ih sprovodimo.

| Naslov | Telo |
|---|---|
| **Mi i pišemo i menjamo** | Ne šaljemo spisak zadataka vašem programeru. Uđemo u sajt i uradimo. |
| **Lokalno pre globalnog** | Prvo da vas nađu u vašem gradu za vašu uslugu. To donosi pozive najbrže. |
| **Pripremamo i za AI pretrage** | Sve više ljudi pita ChatGPT umesto Google-a. To menja kako sajt mora da bude napisan. |
| **Kažemo koliko traje** | Prve pomake obično vidite za šest do dvanaest nedelja. Ko obećava prvo mesto za mesec dana — ne govori istinu. |

### Šta dobijate
**Kicker:** Svakog meseca
**Naslov:** Rast koji se skuplja

- Izveštaj: za koje pojmove ste se popeli, koliko ljudi je došlo i koliko se javilo.
- Nove i prepravljene stranice po dogovorenom planu.
- Održavanje Google profila firme — objave, slike, odgovori na recenzije.
- Tehničke popravke kako se sajt menja i raste.
- Praćenje šta rade konkurenti koji su iznad vas.
- Svi nalozi i pristupi glase na vas.

**Traka sa alatima:** Google Search Console · Google Analytics · Google Business Profile · Ahrefs · Screaming Frog

### Česta pitanja

**Za koliko se vide rezultati?**
Prvi pomaci obično za šest do dvanaest nedelja, ozbiljnije za četiri do šest meseci. Kraće od
toga ne obećavamo jer nije istina.

**Da li garantujete prvo mesto na Google-u?**
Ne. Niko to ne može, jer Google ne prodaje pozicije u organskoj pretrazi. Garantujemo šta radimo
i koliko često izveštavamo.

**Šta je GEO?**
Priprema sajta da ga citiraju AI pretrage — ChatGPT, Gemini, Perplexity. Ljudi sve češće tamo
traže preporuku, a ti alati vuku odgovore sa sajtova koji su jasno napisani i označeni.

**Pišete li vi tekstove?**
Pišemo. Vi kažete šta je tačno o vašem poslu, mi napišemo tako da i čovek i Google razumeju.

**Radite li Google profil firme?**
Radimo — postavljanje, slike, objave i odgovaranje na recenzije. Za lokalne usluge to je često
najbrži izvor poziva.

**Da li radite sa mojim programerom?**
Radimo. Ako vam je sajt kod nekog drugog, šaljemo mu tačne izmene i proveravamo da su izvedene
kako treba.

**Kako izgleda saradnja?**
Mesečno, sa planom na 90 dana. Prvi mesec je pregled i najveće popravke. Nema ugovora na godinu.

### Završni CTA
**Naslov:** Da vidimo gde ste sada
**Telo:** Pošaljite adresu sajta. Vraćamo pregled: za šta se pojavljujete, šta vas koči i tri
stvari koje bismo prve uradili. Besplatno.
**CTA:** `[Zatražite pregled sajta]` · `[Pogledajte radove]`

### SEO
- **Title:** SEO optimizacija i vidljivost u AI pretragama — Enigma IT
- **Description:** Da vas nađu na Google-u i u AI pretragama kada traže vašu uslugu. Pregled sajta,
  plan za 90 dana, izveštaj svakog meseca. Bez obećanja prvog mesta.

---

## 8. BRENDING — `/services/branding`

### Hero
- **Eyebrow:** Ime, logo i kako firma izgleda
- **Naslov:** Da vas zapamte posle prvog puta
- **Lede:** Pravimo logo, boje, slova i način na koji firma govori — i sve to spakujemo tako da
  svako ko sutra pravi vaš oglas, tablu ili objavu zna tačno kako treba.
- **CTA:** `[Pokrenimo brend]` · `[Pogledajte radove]`

### Traka sa brojkama
`2-3 pravca za logo` · `Fajlovi u svim formatima` · `Prava su vaša` · `Knjiga standarda`

> Stare (`95% usklađenost stakeholder-a`, `3x rast prepoznatljivosti`) ne znače ništa i ne mere se.

### Šta radimo — 6 stavki
**Kicker:** Šta ulazi u posao
**Naslov:** Više od logotipa

| Naslov | Telo |
|---|---|
| **Šta vas izdvaja** | Pre logotipa: po čemu ste drugačiji od tri najbliža konkurenta. Ako nema odgovora, ni logo neće pomoći. |
| **Logo i sve njegove verzije** | Za tablu, za Instagram, za pečat, za majicu, za svetlu i tamnu podlogu. Jedan fajl nije dovoljan. |
| **Boje i slova** | Izabrana tako da rade i na ekranu i u štampi, i da ih možete koristiti bez nas. |
| **Kako firma govori** | Da li se obraćate sa „vi" ili „ti", šta nikad ne obećavate, kojim rečima opisujete ono što radite. |
| **Ime i nazivi usluga** | Ako tek krećete ili uvodite novu uslugu — pomažemo da se zove nešto što se pamti i može da se registruje. |
| **Materijali za početak** | Vizit karte, potpis u mejlu, šabloni za objave, naslovne slike. Da odmah možete da koristite. |

### Proces — 5 koraka
**Kicker:** Kako ide
**Naslov:** Pet koraka do brenda koji izdrži

| Korak | Telo | Šta dobijate |
|---|---|---|
| **1. Razgovor i pregled** | Ko ste, kome prodajete i kako izgledaju oni sa kojima se takmičite. | Pregled konkurencije i nalazi |
| **2. Pozicija** | U jednoj rečenici: šta radite, za koga i po čemu ste drugačiji. | Rečenica koju ceo tim koristi |
| **3. Vizuelni pravci** | Dva do tri različita pravca. Vi birate jedan, mi ga doteramo. | Pravci za logo, boje i slova |
| **4. Izrada svega** | Sve verzije logotipa, šabloni i materijali koji vam trebaju. | Kompletan paket fajlova |
| **5. Predaja i uputstvo** | Objasnimo kako se koristi, da ne bude šarenilo za tri meseca. | Knjiga standarda i obuka |

### Zašto mi — 4 stavke
**Kicker:** Zašto mi
**Naslov:** Logo je fajl. Brend je sistem.
**Lede:** Razlika se vidi kad vam treba nešto novo, a nas nema u blizini.

| Naslov | Telo |
|---|---|
| **Dobijate sve fajlove i sva prava** | U svim formatima, i pisano da su vaši. Bez plaćanja za svaku sitnu izmenu kasnije. |
| **Pravimo da vaš tim može sam** | Šabloni za objave i dokumente, pa neko iz firme napravi novo bez da zove dizajnera. |
| **Brend koji se poklapa sa poslom** | Ako prodajete pouzdanost, ne pravimo logo koji viče. Izgled prati ono što stvarno nudite. |
| **Ne krećemo od trendova** | Trend prođe za dve godine i onda plaćate ponovo. Krećemo od toga šta vaša mušterija traži. |

### Šta dobijate
**Kicker:** Šta ostaje kod vas
**Naslov:** Kompletan paket, bez zavisnosti

- Logo u svim formatima: za web, za štampu, za veliku tablu, u boji i crno-belo.
- Tačni kodovi boja za ekran, za štampu i za farbu.
- Slova sa licencom, ili besplatna zamena koja izgleda isto.
- Šabloni: objava za mreže, vizit karta, potpis u mejlu, ponuda, faktura.
- Knjiga standarda u PDF-u — šta sme, šta ne sme, sa primerima.
- Izvorni fajlovi, na vaše ime.

**Traka sa alatima:** Figma · Illustrator · After Effects

### Česta pitanja

**Koliko traje?**
Četiri do šest nedelja. Najviše zavisi od toga koliko brzo dobijemo odgovore i odluku o pravcu.

**Koliko predloga logotipa dobijam?**
Dva do tri različita pravca, ne dvadeset varijanti. Kad izaberete jedan, doterujemo ga do kraja.

**Mogu li da zadržim postojeći logo?**
Možete. Često je bolje osvežiti nego menjati — ljudi vas već po nečemu prepoznaju i to se ne baca.

**Da li smišljate ime?**
Smišljamo, i proveravamo da li je slobodno kao domen i u registru. Registraciju žiga ne radimo,
ali kažemo kome da se obratite.

**Šta ako mi se ne dopadne nijedan pravac?**
Vraćamo se korak nazad, na pozicioniranje — jer je tu obično greška, ne u crtežu. Jedan krug
dodatnih pravaca je uključen.

**Ko je vlasnik logotipa?**
Vi, pisano. Dobijate izvorne fajlove, ne samo slike.

### Završni CTA
**Naslov:** Da vidimo šta vas izdvaja
**Telo:** Recite čime se bavite i ko su vam tri najbliža konkurenta. Vraćamo prvo mišljenje o
tome gde je vaše mesto — i predlog opsega, u roku od 48 sati.
**CTA:** `[Pokrenimo brend]` · `[Pogledajte radove]`

### SEO
- **Title:** Izrada logotipa i vizuelnog identiteta — Enigma IT
- **Description:** Logo, boje, slova i knjiga standarda za firme u Srbiji. Svi fajlovi i prava
  ostaju vaši. Predlog opsega u roku od 48 sati.

---

## 9. DRUŠTVENE MREŽE — `/services/social-media`

> **Ovo je stranica sa najvećom neiskorišćenom prednošću.** Vi imate sopstveni sistem koji spaja
> komentar → poruku → posetu sajtu → upit, i pokazuje to na jednom ekranu. To nema skoro nijedna
> agencija u regionu, a na sajtu se ne pominje nijednom. Ovaj tekst to stavlja u centar.

### Hero
- **Eyebrow:** Društvene mreže i sadržaj
- **Naslov:** Da znate koja objava vam je dovela mušteriju
- **Lede:** Vodimo vaše mreže — snimamo, pišemo, objavljujemo i odgovaramo na poruke. Razlika je
  što na kraju meseca tačno vidite koja objava je dovela koga do upita, a ne samo koliko je bilo
  lajkova.
- **CTA:** `[Pokrenimo mreže]` · `[Pogledajte radove]`

### Traka sa brojkama
`Vidite izvor svakog upita` · `Kalendar 30 dana unapred` · `Vi odobravate pre objave` · `Nalozi ostaju vaši`

> Stare (`5x rast angažovanja`, `2x rast pratilaca`, `12 kampanja`) obećavaju rezultat koji zavisi
> od proizvoda, cene i tržišta — ne samo od nas.

### Šta radimo — 6 stavki
**Kicker:** Šta ulazi u posao
**Naslov:** Ceo posao, ne samo objavljivanje

| Naslov | Telo |
|---|---|
| **Plan sadržaja unapred** | Vidite šta se objavljuje narednih mesec dana i odobravate pre nego što izađe. Bez iznenađenja. |
| **Snimanje i izrada** | Snimci, fotografije, montaža, tekst. Dolazimo kod vas ili radimo od materijala koji nam pošaljete. |
| **Odgovaranje na poruke i komentare** | Najveći broj upita stiže u poruku, ne u formu na sajtu. Ako niko ne odgovori za sat vremena — čovek ode kod drugog. |
| **Automatski odgovor na komentar** | Ko napiše dogovorenu reč ispod objave, dobija poruku sa linkom u nekoliko sekundi. Radi i noću. |
| **Oglašavanje kad ima smisla** | Kad nešto proradi samo od sebe, iza toga stavimo budžet. Ne obrnuto. |
| **Izveštaj koji povezuje objavu i upit** | Ne samo doseg i lajkovi. Koja objava je dovela čoveka na sajt i da li se javio. |

### Proces — 5 koraka
**Kicker:** Kako ide
**Naslov:** Ritam koji drži mreže žive

| Korak | Telo | Šta dobijate |
|---|---|---|
| **1. Pregled i dogovor o tonu** | Šta ste do sada objavljivali, šta je radilo, kako hoćete da zvučite. | Pregled naloga i pravila tona |
| **2. Plan** | Kalendar za 30 dana, vezan za ono što se dešava u firmi — akcije, sezona, novosti. | Kalendar sa temama i datumima |
| **3. Snimanje i priprema** | Napravimo materijal za ceo mesec u jednom ili dva termina. | Gotove objave, poslate na odobrenje |
| **4. Objavljivanje i poruke** | Objavljujemo po planu i odgovaramo na komentare i poruke. | Objave uživo, poruke odgovorene |
| **5. Izveštaj i izmena plana** | Vidimo šta je donelo upite i sledeći mesec radimo više toga. | Mesečni izveštaj i novi kalendar |

### Zašto mi — 4 stavke
**Kicker:** Zašto mi
**Naslov:** Merimo do upita, ne do lajka
**Lede:** Lajk se ne može uplatiti na račun.

| Naslov | Telo |
|---|---|
| **Vidite ceo put** | Od komentara, preko poruke i klika, do posete sajtu i upita. Sve na jednom ekranu, u realnom vremenu. |
| **Odgovaramo brzo** | Ko prvi odgovori, taj najčešće i dobije posao. Poruke ne stoje do sutradan. |
| **Vi odobravate pre objave** | Ništa ne izlazi u ime vaše firme bez da ste videli. |
| **Nalozi su i ostaju vaši** | Mi dobijamo pristup, ne vlasništvo. Ako prekinemo saradnju, vi ništa ne gubite. |

### Šta dobijate
**Kicker:** Svakog meseca
**Naslov:** Sistem koji ostaje i kad mi odemo

- Kalendar za naredni mesec, na odobrenje.
- Dogovoreni broj objava i priča — tačan broj stoji u ponudi, ne „po potrebi".
- Odgovaranje na komentare i poruke u radno vreme.
- Izveštaj: šta je objavljeno, šta je donelo posete i koliko je upita stiglo odatle.
- Sav materijal koji snimimo ostaje vama, i onaj koji nije objavljen.
- Pristup ekranu gde i sami možete da vidite brojke, kad god poželite.

**Traka sa alatima:** Instagram · Facebook · TikTok · LinkedIn · YouTube · Threads · Meta Ads

### Česta pitanja

**Koliko objava mesečno?**
Zavisi od paketa i broja mreža. Tačan broj piše u ponudi — nikad „po potrebi", jer to niko ne
može da proveri.

**Ko snima materijal?**
Mi, kod vas, obično jednom mesečno u jednom terminu. Ako imate svoj materijal, koristimo ga i to
je jeftinije.

**Da li odgovarate na poruke i komentare?**
Da, u radno vreme. Postavljamo i automatski odgovor za najčešća pitanja, koji radi i van radnog vremena.

**Koliko brzo se vide rezultati?**
Prvi upiti obično u prvih mesec do dva. Ozbiljna razlika u dosegu — tri do šest meseci. Ko obeća
brže, prodaje vam pratioce, ne mušterije.

**Da li kupujete pratioce?**
Ne, nikad. Kupljeni pratioci ubiju doseg naloga jer platforma posle prikazuje objave ljudima koje
to ne zanima. Naloge se posle toga teško vraćaju.

**Šta ako prekinemo saradnju?**
Nalozi su vaši, ostaju vam sa svim objavama. Predajemo i kalendar i materijal koji nije objavljen.

**Radite li i oglase?**
Radimo. Ali prvo gledamo koja objava je sama proradila, pa iza nje stavljamo budžet.

### Završni CTA
**Naslov:** Da vidimo šta vam mreže sada donose
**Telo:** Dajte nam pristup nalozima na sedam dana. Vraćamo pregled: šta je do sada radilo, gde se
gube upiti i šta bismo prvo promenili. Ako ne nastavite — pregled ostaje vama.
**CTA:** `[Pokrenimo mreže]` · `[Pogledajte radove]`

### SEO
- **Title:** Vođenje društvenih mreža za firme — Enigma IT
- **Description:** Vodimo Instagram, Facebook i TikTok za firme u Srbiji. Plan unapred, odgovaranje
  na poruke i izveštaj koji pokazuje koja objava je donela upit.

---

## 10. PROJEKTI — `/projects`

Tekstovi pojedinačnih projekata su **dobri i ostaju kakvi jesu.** Menja se samo uvod, da bi se
odluka o „nema izmišljenih procenata" pretvorila iz nedostatka u prednost.

**Sada:** „Radovi otvoreni za proveru"

**Novo:**
> ## Šest sajtova. Sve adrese rade.
> Nećete ovde naći „+40% konverzija". Nemamo pristup analitici tuđih sajtova, pa bi svaki procenat
> bio broj koji ne možete da proverite. Ono što možete: kliknuti svaku adresu i videti šta smo
> uradili.

**Traka:** `6 projekata uživo` · `2 prodavnice sa naplatom` · `Svaka adresa se otvara`

**Tri koraka ispod (ostaju):** Razgovor i plan → Dizajn i izrada → Lansiranje i podrška

---

## 11. O NAMA — `/about` (stranica ne postoji, treba je napraviti)

> Prazna About stranica je najveća rupa na sajtu. Za kupca u Srbiji koji treba da uplati novac
> firmi koju ne poznaje, ovo je prva stranica koju traži posle početne.

**Naslov:** Mali tim. Vi razgovarate s onim ko radi.

**Uvod:**
> Enigma IT je mali tim iz [GRAD]. Radimo sajtove, aplikacije, dizajn i marketing za firme koje
> nemaju svoje IT ljude — i kojima treba neko ko će posao odraditi do kraja, a ne poslati ponudu
> pa nestati.
>
> Nismo velika agencija i to je namerno. Kad nam pišete, odgovara vam čovek koji radi na vašem
> projektu. Nema menadžera koji prenosi poruke ni tima koji se menja u toku posla.

**Sekcija „Kako radimo" — tri stavke:**
- **Kažemo cenu unapred.** Plan sa cenom i rokom stiže pre nego što bilo šta platite. Cena se ne
  menja u toku posla osim ako vi ne tražite nešto novo.
- **Sve ostaje na vaše ime.** Domen, hosting, nalozi, kod, dizajn fajlovi. Ne držimo ništa kao
  osiguranje.
- **Kažemo i kad vam nešto ne treba.** Ako mislimo da manje rešenje radi isto — reći ćemo, iako
  je za nas manje novca.

**Sekcija „Ko smo":** [fotografije tima, ime i šta ko radi — ovo mi pošalji]

**Sekcija „Odakle smo krenuli":** [dve-tri rečenice, prava priča — kad je firma počela i zašto]

**CTA:** `[Zatražite plan]`

**SEO title:** O nama — Enigma IT
**SEO description:** Mali tim iz [GRAD] koji pravi sajtove, aplikacije i vodi marketing za firme
u Srbiji. Cena unapred, sve ostaje na vaše ime.

> **Treba mi od tebe:** grad, godina osnivanja, imena i uloge ljudi u timu. Bez toga stranica ostaje
> polovična, a to je stranica koja najviše gradi poverenje.

---

## 12. KONTAKT — `/contact`

**Naslov — sada:** „Pošaljite brief. Mi dovodimo tim."
Reč „brief" mali preduzetnik ne koristi. I „dovodimo tim" zvuči kao da ga tek onda tražite.

**Novo:**
> ## Napišite šta vam treba. Javljamo se isti dan.
> Ne morate da znate tačno šta tražite. Napišite čime se bavite i šta vas muči — mi ćemo reći šta
> bi to rešilo i koliko košta.

**Tri obećanja (ostaju, malo prepravljena):**
- Odgovor u roku od 12 sati
- Besplatan razgovor od 30 minuta
- Plan sa cenom i rokom u roku od 48 sati

**Ispod forme dodati jednu rečenicu:**
> Nećemo vas zvati deset puta. Jedan poziv, pa plan — pa vi odlučujete.

**Podaci za kontakt:**
- Email: office@enigmait.rs
- Telefon: **[srpski broj]** — UK broj hitno zameniti
- Grad: **[dodati]**

**SEO title:** Kontakt — Enigma IT
**SEO description:** Napišite šta vam treba. Odgovor u roku od 12 sati, plan sa cenom i rokom u
roku od 48. Email office@enigmait.rs.

---

## 13. NAVIGACIJA — podnaslovi u meniju

| Usluga | Sada | Novo |
|---|---|---|
| Izrada web sajtova | Razvijaj. Dominiraj. Skaliraj. | **Sajt koji dovodi upite** |
| UI \| UX dizajn | Intuitivna iskustva, lepi interfejsi. | **Da znaju gde da kliknu** |
| Izrada mobilnih aplikacija | Od ideje do App Store-a. | **Od ideje do prodavnice** |
| SEO i GEO | Budite pri vrhu na Google-u i u AI pretragama. | **Da vas nađu na Google-u i u AI** |
| Brending | Odmah prepoznatljivo. Lako pamtljivo. | **Da vas zapamte** |
| Društvene mreže | Pretvaramo pratioce u obožavaoce. | **Da znate koja objava donosi posao** |

> „Razvijaj. Dominiraj. Skaliraj." je jedini podnaslov u imperativu i jedini koji ne kaže šta kupac
> dobija. Nova verzija sve svodi na isti obrazac: šta kupac dobija, u tri do pet reči.

---

# DEO B — Šta van tekstova da promeniš

Rangirano po tome koliko donosi u odnosu na to koliko traje. Srž sajta ostaje ista — nijedna
stavka ne traži novi dizajn ni novu strukturu.

## Prvo (najveći efekat, najmanje posla)

**1. Rečenica klijenta ispod svakog projekta.** ⏱ jedan dan
Šest projekata, šest poziva. Pitanje koje daje najbolji odgovor nije „jeste li zadovoljni" nego:
**„Šta je bilo najgore pre nego što smo počeli?"** i **„Šta je konkretno drugačije sada?"**
Dve rečenice po klijentu, sa imenom i firmom. To je najjači sadržaj koji možeš da napraviš ove
nedelje, i konkurencija ga ne može kopirati.

**2. Prava lica na sajtu.** ⏱ pola dana
Sajt je trenutno 3D kocka, apstraktne animacije i nijedan čovek. Kupac koji treba da uplati novac
maloj firmi želi da vidi kome ga daje. Jedna dobra fotografija tima na `/about` i jedna manja u
podnožju rade više od bilo koje animacije.

**3. Snimak ekrana komandnog centra na stranici Društvene mreže.** ⏱ dva sata
Kratak snimak (30-60 sekundi) gde se vidi ceo lanac: komentar → poruka → klik → poseta sajtu →
upit. Bez naracije, samo ekran i par natpisa. To je jedina stvar na celom sajtu koju konkurencija
ne može ni da kopira ni da odglumi — a sada je nema nigde.

**4. Cenovni prag: „od X EUR".** ⏱ jedan sat
Bez cene svaki poziv troši prvih deset minuta na to da se otkrije da čovek ima 300 evra za sajt
od 3.000. Prag ne mora biti tačna cena — dovoljno je „projekti kreću od X". Filtrira umesto tebe,
besplatno, dvadeset četiri sata dnevno.

**5. Srpski broj telefona i grad u podnožju.** ⏱ pola sata
UK broj (+44) na sajtu srpske firme je prvi signal koji budi sumnju kod domaćeg kupca. Uz to:
grad, matični broj i PIB u podnožju. Kod nas se to čita kao „ovo je prava firma".

## Drugo (vredi, traje malo duže)

**6. Video od 90 sekundi na početnoj.** ⏱ jedan dan
Ti, ispred kamere, bez scenarija naučenog napamet: čime se bavite, kome, i šta klijent dobija.
Ne mora biti savršeno — sirovije je bolje. Ovo radi dve stvari odjednom: pokazuje da iza firme
stoji čovek, i daje ti materijal koji se seče u desetak objava.

**7. Jedna prava studija slučaja.** ⏱ pola dana
Uzmi jedan projekat i napiši ga po redu: **šta je bilo pre → šta smo uradili → šta je drugačije
sada.** Bez procenata koje ne možeš da dokažeš — opisno je sasvim dovoljno: „upiti su ranije
stizali samo kroz Instagram poruke, sada stižu i formom sa sajta, sa imenom i brojem telefona."
To je istina, proverljivo je, i jače od bilo kog izmišljenog broja.

**8. Google profil firme i recenzije.** ⏱ pola dana, pa čeka
Postavi profil ako nije postavljen i traži recenziju od svih šest klijenata. Za lokalne usluge to
je često izvor poziva broj jedan. Napomena: pristup Google API-ju za profil ne možeš da tražiš dok
profil ne napuni 60 dana — što je još jedan razlog da se postavi danas, a ne za tri meseca.

**9. Izmeni jedno polje u kontakt formi.** ⏱ jedan sat
Polje „način odgovora" ne koristi ni tebi ni klijentu. Zameni ga rasponom budžeta (tri-četiri
opcije, poslednja „nisam siguran"). Isti broj upita, ali odmah znaš koga zoveš prvog.

**10. Rečenica „za koga ovo nije".** ⏱ pola sata
Na `/services` ili u podnožju: *„Ne radimo sajtove za 300 evra i ne radimo bez plana. Ako tražite
najjeftinije — nismo pravi izbor."* Zvuči kao da odbijaš posao, a zapravo privlači one koji
ozbiljno kupuju i odbija one koji troše vreme.

## Treće (proveriti, pa odlučiti)

**11. Izmeri koliko 3D usporava sajt na telefonu.** ⏱ dva sata
Sajt vodi 3D kocku na početnoj, 3D scenu na uslugama i 3D uređaje na projektima. To je lep dokaz
sposobnosti — ali tvoja mušterija ga otvara na telefonu i mobilnom internetu. Pusti PageSpeed
Insights na mobilnom i pogledaj koliko traje do prvog prikaza. Ako je preko tri sekunde, napravi
laganu verziju za telefon (slika umesto 3D scene) i zadrži 3D na kompjuteru. **Ne izbacuj 3D —**
on je tvoj vizuelni potpis. Samo ga nemoj naplatiti brzinom na telefonu.

**12. Treća tema („mood" prekidač).** ⏱ odluka
Svetla, tamna i treća tema plus prekidač jezika je četiri kombinacije za održavanje i testiranje.
Za vlasnika salona koji dolazi da vidi cenu — treća tema ne znači ništa. Predlog: sakrij je, meri
mesec dana, i ako je niko ne koristi — obriši. Ako je zadržiš, neka bude uskršnje jaje, ne
element u zaglavlju.

**13. Engleska verzija sajta.** ⏱ odluka
Prevod trenutno radi tako što se zamenjuju tekstovi u već prikazanoj stranici, što je krhko i
nevidljivo Google-u (engleske stranice se ne indeksiraju kao zasebne). Ako je tržište Srbija —
ostavi ga kao pogodnost i ne ulaži više. Ako ozbiljno ciljaš i inostranstvo, treba pravi
dvojezični sajt sa `/en/` adresama, i to je zaseban posao.

**14. Video zapisi projekata umesto statičnih slika.** ⏱ već imaš
Već imaš snimke u `showcase/` — koristi ih i u traci na početnoj, ne samo na `/projects`.
Pokretan prikaz pravog sajta prodaje bolje od bilo kakvog apstraktnog vizuala.

---

# Redosled izvođenja

**Ove nedelje:** srpski broj, grad i PIB u podnožju · cenovni prag · napisan `/about` ·
zameni tekstove na početnoj i na jednoj servisnoj stranici (predlog: web development, ima najviše
poseta).

**Sledeće nedelje:** ostalih pet servisnih stranica · pozovi šest klijenata za rečenicu ·
snimi video od 90 sekundi.

**Za dve nedelje:** snimak komandnog centra · jedna studija slučaja · Google profil i recenzije ·
merenje brzine na telefonu.

---

# Šta mi treba od tebe da bih zaključao tekstove

1. **Grad** (za podnožje, `/about` i Google profil)
2. **Srpski broj telefona**
3. **Godina osnivanja**
4. **Imena i uloge ljudi u timu** (za `/about`)
5. **Cenovni prag** — od koliko kreću projekti po usluzi
6. **Matični broj i PIB** (za podnožje)
7. Da li stoji tvrdnja **„30 dana besplatnih ispravki posle lansiranja"** — stavio sam je u FAQ
   web developmenta jer je uobičajena i poštena, ali mora da bude tačna

Bez 1-4 stranica `/about` ostaje polovična, a to je stranica koja najviše gradi poverenje kod
domaćeg kupca.
