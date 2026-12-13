// Projekti, novice in sestava organov društva.

export interface ProjectPhoto {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  id: string;
  title: string;
  icon: string;
  area: string;
  areas?: string[];
  text: string;
  bullets: string[];
  cta?: { label: string; href: string };
  photos: ProjectPhoto[];
}

export const projects: Project[] = [
  {
    id: 'kms-oder',
    title: 'KMŠ Oder',
    icon: 'Guitar',
    area: 'Kultura',
    text: 'Naš oder v sklopu Festivala Lent, kjer nastopajo mladi glasbeniki – tudi mednarodni preko programa Erasmus+.',
    bullets: ['Prvi večji oder za mlade bende', 'Mednarodni nastopajoči', 'Vsako poletje na Lentu'],
    photos: [
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2022/06/DSC_1881-scaled.jpg',
        alt: 'Mladi glasbeniki z akustično in bas kitaro ter pevko na KMŠ Odru na Festivalu Lent',
        caption: 'Mladi glasbeniki pod lučmi KMŠ Odra na Festivalu Lent',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2017/07/19467935_1949977488361179_4421542926494000845_o.jpg',
        alt: 'Večerno vzdušje pod lučkami in polno občinstvo pred KMŠ Odrom na Lentu',
        caption: 'Poletni večer na Lentu pod lučkami pred KMŠ Odrom',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2022/06/IMG_2209-2-scaled.jpg',
        alt: 'Mlada glasbena skupina z violino, bas kitaro in pevko v rdeči obleki na KMŠ Odru',
        caption: 'Nastop zasedbe z violino in vokalom na KMŠ Odru',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2022/06/IMG_2156.jpg',
        alt: 'Mlada rock skupina na poletnem KMŠ Odru',
        caption: 'Mlada rock zasedba na poletnem KMŠ Odru',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2017/03/KMSHlent_Dan9.jpg',
        alt: 'Skupinska fotografija ekipe KMŠ v majicah Pune ftrgan in nastopajočih pred KMŠ Odrom',
        caption: 'Ekipa KMŠ in nastopajoči po koncertu na Lentu',
      },
    ],
  },
  {
    id: 'pisarna-program',
    title: 'Torki in petki v Pisarni',
    icon: 'Mic',
    area: 'Kultura in znanje',
    areas: ['Kultura', 'Znanje'],
    text: 'Ob torkih predavanja in debate, ob petkih koncerti mladih glasbenikov, vmes stand-up in open mic večeri.',
    bullets: ['Torkova predavanja', 'Petkovi koncerti', 'Stand-up in open mic'],
    cta: { label: 'Spoznaj Pisarno', href: '/pisarna/' },
    photos: [
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2016/04/Koncerti-v-Pisarni.jpg',
        alt: 'Akustični nastop mladih glasbenikov s kitaro, kahonom, basom in vokalom v Pisarni',
        caption: 'Akustični petkov koncert mladih glasbenikov v Pisarni',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2018/03/29340542_224471524958300_2243268307828342784_o.jpg',
        alt: 'Polna Pisarna študentov, ki ob mizah poslušajo večerni nastop na malem odru',
        caption: 'Polna Pisarna med večernim nastopom na malem odru',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2018/03/jam-session.jpg',
        alt: 'Trije mladi glasbeniki z bas kitaro, akustično kitaro in kahonom na jam sessionu v Pisarni',
        caption: 'Petkov jam session v Pisarni na Vetrinjski 30',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2018/03/29365723_224471284958324_130436748030246912_o.jpg',
        alt: 'Nastopajoči z mikrofonom na stand-up večeru v Pisarni',
        caption: 'Stand-up večer na odru Pisarne',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2025/10/DSC_4033-scaled.jpg',
        alt: 'Študentke nazdravljajo in ustvarjajo za mizo na večernem dogodku v Pisarni',
        caption: 'Ustvarjalni večer in druženje za mizami v Pisarni',
      },
    ],
  },
  {
    id: 'kms-tech',
    title: 'KMŠ Tech',
    icon: 'Cpu',
    area: 'Znanje',
    text: 'Serija dogodkov o najnovejših tehnologijah – od umetne inteligence do orodij, ki ti olajšajo študij in delo.',
    bullets: ['Predavanja strokovnjakov', 'Praktične delavnice', 'Brezplačno za člane'],
    photos: [
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2018/12/KmsTech22-11-18-34-1.jpg',
        alt: 'Polna predavalnica študentov na dogodku KMŠ Tech ob projekciji predavanja',
        caption: 'Polna predavalnica na tehnološkem večeru KMŠ Tech',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2018/12/KMshTechAI-29.jpg',
        alt: 'Predavatelj z mikrofonom med govorom o umetni inteligenci na dogodku KMŠ Tech',
        caption: 'Predavanje strokovnjaka na dogodku KMŠ Tech o umetni inteligenci',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2018/12/KMshTechAI-6.jpg',
        alt: 'Govorec na odru KMŠ Tech pred plakatom Čuj ti, v Mariboru',
        caption: 'Pogovor o prihodnosti tehnologij na odru KMŠ Tech',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2018/12/KmsTech22-11-18-25.jpg',
        alt: 'Črno-bela fotografija zbranega občinstva študentov na predavanju KMŠ Tech',
        caption: 'Zbrano občinstvo študentov na predavanju KMŠ Tech',
      },
    ],
  },
  {
    id: 'kariera',
    title: 'Kariera po faksu',
    icon: 'Briefcase',
    area: 'Znanje',
    text: 'Dogodki, ki te pripravijo na trg dela in življenje po študiju: CV, motivacijsko pismo, LinkedIn, razgovori.',
    bullets: ['Pregled življenjepisov', 'Simulacije razgovorov', 'Srečanja z delodajalci'],
    photos: [
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2016/07/Zgodbe-o-uspehu.jpg',
        alt: 'Predavatelj ob zaslonu na dogodku Zgodbe o uspehu v Pisarni',
        caption: 'Zgodbe o uspehu – predavanje o karieri in pripovedovanju zgodb v Pisarni',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2018/03/ABC_timG-9-of-11.jpg',
        alt: 'Karierna delavnica z udeleženci za mizami v Pisarni',
        caption: 'Karierna delavnica in predstavitev priložnosti za mlade v Pisarni',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2018/03/Pisarna-GOAL_SETTING-24-of-29.jpg',
        alt: 'Predavatelj na delavnici postavljanja ciljev v Pisarni',
        caption: 'Delavnica postavljanja ciljev in osebnega razvoja v Pisarni',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2018/03/ABC_timG-2-of-11.jpg',
        alt: 'Predstavitev programov ABC Business Academy na zaslonu v Pisarni',
        caption: 'Predstavitev programov ABC Business Academy za študente',
      },
    ],
  },
  {
    id: 'solidarnost',
    title: 'KMŠ Solidarnost',
    icon: 'HandHeart',
    area: 'Solidarnost',
    text: 'Aktivisti prostovoljno pripravimo božično večerjo za brezdomne, zbiramo šolske potrebščine in dijakom nudimo brezplačne inštrukcije.',
    bullets: ['Božična večerja za brezdomne', 'Zbiranje šolskih potrebščin', 'Brezplačne inštrukcije'],
    cta: { label: 'Postani prostovoljec', href: '/sodeluj/' },
    photos: [
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2022/01/IMG_9671.jpg',
        alt: 'Praznično okrašena miza z rdečo laterno in svečkami na dobrodelnem dogodku KMŠ',
        caption: 'Praznično pripravljena miza na dobrodelnem dogodku KMŠ',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2022/03/IMG_0070-1-scaled.jpg',
        alt: 'Prostovoljki z darilnimi vrečkami pred novoletno jelko v dobrodelni akciji KMŠ',
        caption: 'Prostovoljki z darilnimi vrečkami v akciji Pisma babici in dedku',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2022/01/IMG_9569.jpg',
        alt: 'Roke udeležencev pri ročnem izdelovanju prazničnih okraskov na dobrodelni delavnici',
        caption: 'Ustvarjalna delavnica prazničnih okraskov v okviru solidarnostne akcije',
      },
    ],
  },
  {
    id: 'mednarodno',
    title: 'Svet je velik',
    icon: 'Globe',
    area: 'Mednarodno',
    text: 'Potopisna predavanja in predstavitve organizacij, ki omogočajo izmenjave tudi izven Evrope.',
    bullets: ['Potopisni večeri', 'Izmenjave izven EU', 'Erasmus+ povezovanje'],
    photos: [
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2018/03/Azijska_diagonala_pisarna-8-of-11.jpg',
        alt: 'Potopisno predavanje S kolesom okoli sveta na odru Pisarne',
        caption: 'Potopisno predavanje »S kolesom okoli sveta« na odru Pisarne',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2018/03/treking2.jpg',
        alt: 'Predavatelj kaže pot na zemljevidu Tibeta in Nepala med potopisnim večerom',
        caption: 'Potopisni večer o trekingu okoli Manasluja v Nepalu',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2021/04/Za-objavo2-1.jpg',
        alt: 'Skupinska fotografija mednarodne skupine študentov na prostem',
        caption: 'Mednarodna druščina študentov na mladinski izmenjavi',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2016/06/Izmenjave.jpg',
        alt: 'Mladi iz različnih držav na delavnici na prostem med mednarodno izmenjavo',
        caption: 'Delavnica na prostem v okviru mednarodne izmenjave Erasmus+',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2018/03/Azijska_diagonala_pisarna-10-of-11.jpg',
        alt: 'Obiskovalci pozorno poslušajo večerni potopis v Pisarni',
        caption: 'Obiskovalci na večernem potopisu v Pisarni',
      },
    ],
  },
  {
    id: 'svetovalnica',
    title: 'Študentska svetovalnica',
    icon: 'MessageCircleQuestionMark',
    area: 'Podpora',
    text: 'Vprašanja o prepisu, ponavljanju letnika, pavziranju, podaljšanju statusa ali absolventskem stažu? Skrbniki svetovalnice ti odgovorijo hitro in razumljivo.',
    bullets: ['Pravice in dolžnosti študentov', 'Napotitve na prave institucije', 'Hitri in jasni odgovori'],
    cta: { label: 'Zastavi vprašanje', href: '/kontakt/#vprasanje' },
    photos: [
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2019/01/PisarnaPromo-1-1030x687.jpg',
        alt: 'Notranjost Pisarne KMŠ na Vetrinjski 30, kjer študenti delajo in se posvetujejo',
        caption: 'Pisarna na Vetrinjski 30, kjer smo na voljo tudi za osebna vprašanja',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2017/03/Skupinska-slika-otvoritev-pisarne.jpg',
        alt: 'Skupinska fotografija ekipe aktivistov KMŠ v Pisarni',
        caption: 'Ekipa KMŠ, ki stoji za podporo in svetovanjem študentom',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2025/10/psih-svetovalnica-cover.png',
        alt: 'Ilustrirana grafika za Psihološko svetovalnico KMŠ – Biti slišan, biti razumljen',
        caption: 'Psihološka in študentska svetovalnica KMŠ',
      },
    ],
  },
  {
    id: 'ftrgatev',
    title: 'Ftrgatev',
    icon: 'PartyPopper',
    area: 'Zabava',
    text: 'Naš največji koncert leta – praznik, ko se pune ftrgana družina zbere v polni dvorani.',
    bullets: ['Vrhunski izvajalci', 'Ugodnejše vstopnice za člane', 'Vsako jesen'],
    photos: [
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2019/10/FTRGATEV-2018.jpg',
        alt: 'Vlado Kreslin na odru Ftrgatve pod napisom Klub mariborskih študentov pred polno dvorano',
        caption: 'Vlado Kreslin pred polno dvorano na koncertu Ftrgatev',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2018/10/KrambergerVecher-6.jpg',
        alt: 'Nastop skupine Tabu pod belimi reflektorji na odru Ftrgatve',
        caption: 'Nastop skupine Tabu na odru Ftrgatve',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2016/09/clani.jpg',
        alt: 'Polna dvorana obiskovalcev pod osvetljenim odrom in velikimi baloni na Ftrgatvi',
        caption: 'Polna dvorana in svetlobni šov na Ftrgatvi',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2018/12/DSC_1980.jpg',
        alt: 'Skupinska fotografija nasmejane ekipe aktivistov KMŠ pred odrom Ftrgatve',
        caption: 'Ekipa aktivistov KMŠ pred odrom Ftrgatve',
      },
      {
        src: 'https://www.klub-kms.si/wp-content/uploads/2019/10/FTRGATEV2.jpg',
        alt: 'Črno-bel pogled z zadnjega dela razprodane dvorane proti odru Ftrgatve',
        caption: 'Črno-beli utrinek razprodane dvorane na Ftrgatvi',
      },
    ],
  },
];

export interface NewsItem {
  title: string;
  date: string; // ISO
  tag: 'Uradno' | 'Volitve' | 'Klub' | 'Prostovoljstvo';
  excerpt: string;
  href: string;
}

// Uradne objave so povzete po obstoječi spletni strani klub-kms.si.
export const news: NewsItem[] = [
  {
    title: 'Razpis za volitve v organe Kluba mariborskih študentov – december 2026',
    date: '2026-12-01',
    tag: 'Volitve',
    excerpt: 'Objavljen je razpis za volitve v organe KMŠ. Preveri pogoje kandidature in roke za oddajo.',
    href: 'https://www.klub-kms.si/razpis-za-volitve-v-organe-kluba-mariborskih-studentov-december-2026/',
  },
  {
    title: 'Iščemo nove aktiviste za leto 2027',
    date: '2026-11-24',
    tag: 'Klub',
    excerpt: 'Te zanimajo organizacija dogodkov, foto, video, marketing ali PR? Pridruži se ekipi, ki ustvarja študentski utrip Maribora.',
    href: '/sodeluj/',
  },
  {
    title: 'Prostovoljci za božično večerjo – prijave odprte',
    date: '2026-11-18',
    tag: 'Prostovoljstvo',
    excerpt: 'Tudi letos pripravljamo praznično večerjo za brezdomne. Potrebujemo pomoč pri kuhanju, strežbi in pospravljanju.',
    href: '/dogodki/#bozicna-vecerja',
  },
  {
    title: 'Razpis za volitve v organe Kluba mariborskih študentov – september 2026',
    date: '2026-09-10',
    tag: 'Volitve',
    excerpt: 'Razpis za volitve v organe društva za september 2026.',
    href: 'https://www.klub-kms.si/vabilo-na-3-redno-skupscino-kluba-mariborskih-studentov-v-letu-2026-2-2-2/',
  },
  {
    title: 'Razpis za volitve svetnika Sveta ŠOLS Kluba mariborskih študentov – september 2026',
    date: '2026-09-08',
    tag: 'Volitve',
    excerpt: 'Razpis za volitve svetnika v Svet ŠOLS (Študentska organizacija lokalnih skupnosti).',
    href: 'https://www.klub-kms.si/vabilo-na-3-redno-skupscino-kluba-mariborskih-studentov-v-letu-2026-2-2/',
  },
  {
    title: 'Razpis za volitve svetnika Zveze ŠKIS Kluba mariborskih študentov – september 2026',
    date: '2026-09-08',
    tag: 'Volitve',
    excerpt: 'Razpis za volitve svetnika KMŠ v Zvezi ŠKIS.',
    href: 'https://www.klub-kms.si/vabilo-na-3-redno-skupscino-kluba-mariborskih-studentov-v-letu-2026-2/',
  },
  {
    title: 'Vabilo na 3. redno skupščino Kluba mariborskih študentov v letu 2026',
    date: '2026-09-01',
    tag: 'Uradno',
    excerpt: 'Vabilo članom na 3. redno skupščino društva v letu 2026.',
    href: 'https://www.klub-kms.si/novice/',
  },
  {
    title: 'Razpis za volitve v organe Kluba mariborskih študentov – julij 2026',
    date: '2026-07-01',
    tag: 'Volitve',
    excerpt: 'Razpis za volitve v organe društva za julij 2026.',
    href: 'https://www.klub-kms.si/novice/',
  },
  {
    title: 'Vabilo na 2. redno skupščino Kluba mariborskih študentov v letu 2026',
    date: '2026-06-15',
    tag: 'Uradno',
    excerpt: 'Vabilo članom na 2. redno skupščino društva v letu 2026.',
    href: 'https://www.klub-kms.si/novice/',
  },
];

export interface Organ {
  id: string;
  name: string;
  short: string;
  role: string;
  members: { name: string; role: string; placeholder?: boolean }[];
}

// Imena, ki niso javno objavljena na obstoječi strani, so označena kot "placeholder"
// in se v pravi postavitvi zamenjajo z dejanskimi člani organov.
export const organs: Organ[] = [
  {
    id: 'uo',
    name: 'Upravni odbor',
    short: 'UO',
    role: 'Vodi društvo med skupščinami, sprejema letni program dela in skrbi za izvedbo projektov ter finančni načrt.',
    members: [
      { name: 'Urban Kavkler', role: 'Predsednik' },
      { name: 'Ime Priimek', role: 'Podpredsednik_ca', placeholder: true },
      { name: 'Ime Priimek', role: 'Član_ica UO', placeholder: true },
      { name: 'Ime Priimek', role: 'Član_ica UO', placeholder: true },
      { name: 'Ime Priimek', role: 'Član_ica UO', placeholder: true },
    ],
  },
  {
    id: 'nk',
    name: 'Nadzorna komisija',
    short: 'NK',
    role: 'Nadzoruje finančno in materialno poslovanje društva ter zakonitost dela organov. O ugotovitvah poroča skupščini.',
    members: [
      { name: 'Ime Priimek', role: 'Predsednik_ca NK', placeholder: true },
      { name: 'Ime Priimek', role: 'Član_ica NK', placeholder: true },
      { name: 'Ime Priimek', role: 'Član_ica NK', placeholder: true },
    ],
  },
  {
    id: 'cr',
    name: 'Častno razsodišče',
    short: 'ČR',
    role: 'Odloča o kršitvah statuta in pravil društva ter skrbi, da v klubu veljajo pravila poštene igre za vse.',
    members: [
      { name: 'Ime Priimek', role: 'Predsednik_ca ČR', placeholder: true },
      { name: 'Ime Priimek', role: 'Član_ica ČR', placeholder: true },
      { name: 'Ime Priimek', role: 'Član_ica ČR', placeholder: true },
    ],
  },
];

export const benefits = [
  { icon: 'Ticket', title: 'Popusti in brezplačni vstopi', text: 'Ugodnejše vstopnice za koncerte, zabave in izlete – marsikateri dogodek je za člane celo brezplačen.' },
  { icon: 'GraduationCap', title: 'Predavanja in delavnice', text: 'KMŠ Tech, kariernih delavnic in torkovih predavanj se lahko udeležiš brez stroškov.' },
  { icon: 'Coffee', title: 'Pisarna kot tvoj prostor', text: 'Coworking v centru mesta za učenje, delo na projektih ali kavo s prijatelji.' },
  { icon: 'Bus', title: 'Izleti in ekskurzije', text: 'Zimski in poletni izleti, obiski festivalov in ekskurzije po ugodnih cenah.' },
  { icon: 'LifeBuoy', title: 'Študentska svetovalnica', text: 'Odgovori na vprašanja o statusu, izpitih, prepisih in pravicah študentov.' },
  { icon: 'Sparkles', title: 'Prostor za tvoje ideje', text: 'Imaš idejo za dogodek? Kot član jo lahko predlagaš in z našo pomočjo izpelješ.' },
];

export const faq = [
  {
    q: 'Kdo se lahko včlani v KMŠ?',
    a: 'Študenti in dijaki s stalnim prebivališčem na območju upravnih enot Maribor ali Pesnica, ki imajo veljavno potrdilo o vpisu.',
  },
  {
    q: 'Koliko časa traja včlanitev?',
    a: 'Le nekaj minut. Izpolniš spletno prijavnico, priložiš potrdilo o vpisu in po potrditvi si del kluba.',
  },
  {
    q: 'Katere občine spadajo pod UE Maribor in UE Pesnica?',
    a: 'UE Maribor: Maribor, Duplek, Hoče - Slivnica, Lovrenc na Pohorju, Miklavž na Dravskem polju, Rače - Fram, Ruše, Selnica ob Dravi in Starše. UE Pesnica: Pesnica, Kungota in Šentilj.',
  },
  {
    q: 'Lahko postanem član, če sem dijak?',
    a: 'Seveda. KMŠ skrbi tako za študente kot za dijake – potrebuješ le potrdilo o vpisu v srednjo šolo.',
  },
  {
    q: 'Ali se lahko včlanim tudi v živo?',
    a: 'Lahko. Natisni pristopno izjavo in jo skupaj s potrdilom o vpisu prinesi v Pisarno na Vetrinjski ulici 30.',
  },
  {
    q: 'Kakšna je razlika med članom in aktivistom?',
    a: 'Član uživa ugodnosti in obiskuje dogodke. Aktivist pa dogodke tudi soustvarja – organizira, fotografira, snema, oblikuje ali skrbi za promocijo.',
  },
];
