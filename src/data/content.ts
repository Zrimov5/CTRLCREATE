// Projekti, novice in sestava organov društva.

export interface Project {
  id: string;
  title: string;
  icon: string;
  area: string;
  areas?: string[];
  text: string;
  bullets: string[];
  cta?: { label: string; href: string };
}

export const projects: Project[] = [
  {
    id: 'kms-oder',
    title: 'KMŠ Oder',
    icon: 'Guitar',
    area: 'Kultura',
    text: 'Naš oder v sklopu Festivala Lent, kjer nastopajo mladi glasbeniki – tudi mednarodni preko programa Erasmus+.',
    bullets: ['Prvi večji oder za mlade bende', 'Mednarodni nastopajoči', 'Vsako poletje na Lentu'],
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
  },
  {
    id: 'kms-tech',
    title: 'KMŠ Tech',
    icon: 'Cpu',
    area: 'Znanje',
    text: 'Serija dogodkov o najnovejših tehnologijah – od umetne inteligence do orodij, ki ti olajšajo študij in delo.',
    bullets: ['Predavanja strokovnjakov', 'Praktične delavnice', 'Brezplačno za člane'],
  },
  {
    id: 'kariera',
    title: 'Kariera po faksu',
    icon: 'Briefcase',
    area: 'Znanje',
    text: 'Dogodki, ki te pripravijo na trg dela in življenje po študiju: CV, motivacijsko pismo, LinkedIn, razgovori.',
    bullets: ['Pregled življenjepisov', 'Simulacije razgovorov', 'Srečanja z delodajalci'],
  },
  {
    id: 'solidarnost',
    title: 'KMŠ Solidarnost',
    icon: 'HandHeart',
    area: 'Solidarnost',
    text: 'Aktivisti prostovoljno pripravimo božično večerjo za brezdomne, zbiramo šolske potrebščine in dijakom nudimo brezplačne inštrukcije.',
    bullets: ['Božična večerja za brezdomne', 'Zbiranje šolskih potrebščin', 'Brezplačne inštrukcije'],
    cta: { label: 'Postani prostovoljec', href: '/sodeluj/' },
  },
  {
    id: 'mednarodno',
    title: 'Svet je velik',
    icon: 'Globe',
    area: 'Mednarodno',
    text: 'Potopisna predavanja in predstavitve organizacij, ki omogočajo izmenjave tudi izven Evrope.',
    bullets: ['Potopisni večeri', 'Izmenjave izven EU', 'Erasmus+ povezovanje'],
  },
  {
    id: 'svetovalnica',
    title: 'Študentska svetovalnica',
    icon: 'MessageCircleQuestionMark',
    area: 'Podpora',
    text: 'Vprašanja o prepisu, ponavljanju letnika, pavziranju, podaljšanju statusa ali absolventskem stažu? Skrbniki svetovalnice ti odgovorijo hitro in razumljivo.',
    bullets: ['Pravice in dolžnosti študentov', 'Napotitve na prave institucije', 'Hitri in jasni odgovori'],
    cta: { label: 'Zastavi vprašanje', href: '/kontakt/#vprasanje' },
  },
  {
    id: 'ftrgatev',
    title: 'Ftrgatev',
    icon: 'PartyPopper',
    area: 'Zabava',
    text: 'Naš največji koncert leta – praznik, ko se pune ftrgana družina zbere v polni dvorani.',
    bullets: ['Vrhunski izvajalci', 'Ugodnejše vstopnice za člane', 'Vsako jesen'],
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
