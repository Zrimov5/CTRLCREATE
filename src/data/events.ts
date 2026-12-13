// Dogodki za prototip. Vsebina je ilustrativna (zgrajena na tipičnih
// dejavnostih KMŠ) in se v pravi postavitvi nadomesti z dejanskim programom.

export type Category = 'kultura' | 'izobrazevanje' | 'zabava' | 'solidarnost' | 'sport' | 'mednarodno';

export const categories: Record<Category, { label: string; color: string }> = {
  kultura: { label: 'Kultura', color: 'var(--c-kultura)' },
  izobrazevanje: { label: 'Znanje', color: 'var(--c-znanje)' },
  zabava: { label: 'Zabava', color: 'var(--c-zabava)' },
  solidarnost: { label: 'Solidarnost', color: 'var(--c-solidarnost)' },
  sport: { label: 'Šport', color: 'var(--c-sport)' },
  mednarodno: { label: 'Mednarodno', color: 'var(--c-mednarodno)' },
};

export interface KmsEvent {
  id: string;
  title: string;
  category: Category;
  start: string; // ISO, lokalni čas
  end: string;
  location: string;
  price: string;
  membersOnly?: boolean;
  signup?: string; // opis prijave
  signupUrl?: string; // povezava ali mailto za prijavo
  excerpt: string;
  description: string;
}

export const events: KmsEvent[] = [
  {
    id: 'petkov-koncert-dec',
    title: 'Petkov koncert v Pisarni: mladi mariborski bendi',
    category: 'kultura',
    start: '2026-12-11T20:00',
    end: '2026-12-11T23:00',
    location: 'Pisarna, Vetrinjska ulica 30',
    price: 'Vstop prost',
    excerpt: 'Akustični večer z mladimi glasbeniki, ki šele osvajajo prve odre.',
    description:
      'Petki v Pisarni so rezervirani za mlade glasbenike. Tokrat na oder stopita dva mariborska benda, ki šele osvajata prve odre. Pridi zgodaj, ker se prostor hitro napolni – in vzemi prijatelje.',
  },
  {
    id: 'cv-delavnica',
    title: 'Torkovo predavanje: CV in LinkedIn, ki ju opazijo',
    category: 'izobrazevanje',
    start: '2026-12-15T18:00',
    end: '2026-12-15T19:30',
    location: 'Pisarna, Vetrinjska ulica 30',
    price: 'Brezplačno za člane',
    membersOnly: true,
    signup: 'Prijava ni obvezna, mest je 30.',
    excerpt: 'Kadrovska strokovnjakinja pokaže, kako izstopiti iz kupa prijav za študentsko delo ali prvo službo.',
    description:
      'Praktično predavanje o pisanju življenjepisa, motivacijskega pisma in urejanju LinkedIn profila. Prinesi svoj CV – zadnjih 30 minut je namenjenih hitrim pregledom in nasvetom.',
  },
  {
    id: 'bozicna-vecerja',
    title: 'Božična večerja za brezdomne',
    category: 'solidarnost',
    start: '2026-12-19T15:00',
    end: '2026-12-19T19:00',
    location: 'Maribor (lokacija sporočena prostovoljcem)',
    price: 'Prostovoljska akcija',
    signup: 'Prijava prostovoljcev na info@klub-kms.si',
    signupUrl: 'mailto:info@klub-kms.si?subject=Prijava%20prostovoljca%20%E2%80%93%20Bo%C5%BEi%C4%8Dna%20ve%C4%8Derja',
    excerpt: 'Aktivisti KMŠ že tradicionalno pripravimo praznično večerjo. Potrebujemo tvoje roke!',
    description:
      'Vsako leto aktivisti KMŠ prostovoljno pripravimo in postrežemo božično večerjo za brezdomne. Iščemo prostovoljce za kuhanje, strežbo in pospravljanje. Vsaka ura pomaga.',
  },
  {
    id: 'kms-tech-ai',
    title: 'KMŠ Tech: AI orodja, ki ti prihranijo semester',
    category: 'izobrazevanje',
    start: '2027-01-12T18:00',
    end: '2027-01-12T19:30',
    location: 'Pisarna, Vetrinjska ulica 30',
    price: 'Vstop prost',
    excerpt: 'Kako pametno uporabljati AI za učenje, raziskovanje in projekte – brez bližnjic, ki se maščujejo.',
    description:
      'V seriji KMŠ Tech predstavljamo najnovejše tehnologije. Tokrat pogledamo, kako AI orodja uporabiti za učenje, povzemanje literature in prototipiranje idej – in kje so meje.',
  },
  {
    id: 'open-mic',
    title: 'Open mic večer',
    category: 'kultura',
    start: '2027-01-15T20:00',
    end: '2027-01-15T23:00',
    location: 'Pisarna, Vetrinjska ulica 30',
    price: 'Vstop prost',
    signup: 'Nastopajoči se prijavijo na kraju samem.',
    excerpt: 'Poezija, kitara, stand-up ali kaj čisto tvojega – oder je odprt za vse.',
    description:
      'Odprt oder za vse, ki imajo kaj pokazati: glasba, poezija, kratke zgodbe ali komedija. Vsak nastopajoči ima do 10 minut. Publika je prijazna, obljubimo.',
  },
  {
    id: 'brezplacne-instrukcije',
    title: 'Brezplačne inštrukcije za dijake',
    category: 'solidarnost',
    start: '2027-01-20T16:00',
    end: '2027-01-20T18:00',
    location: 'Pisarna, Vetrinjska ulica 30',
    price: 'Brezplačno',
    signup: 'Prijava dijakov na info@klub-kms.si',
    signupUrl: 'mailto:info@klub-kms.si?subject=Prijava%20na%20brezpla%C4%8Dne%20in%C5%A1trukcije',
    excerpt: 'Matematika, fizika, angleščina – študenti pomagajo dijakom pred koncem ocenjevalnega obdobja.',
    description:
      'Študenti prostovoljci dijakom pomagajo pri matematiki, fiziki, kemiji in jezikih. Če si študent in bi želel_a inštruirati, se nam pridruži kot prostovoljec.',
  },
  {
    id: 'potopis',
    title: 'Potopisno predavanje: izmenjava izven Evrope',
    category: 'mednarodno',
    start: '2027-01-26T18:30',
    end: '2027-01-26T20:00',
    location: 'Pisarna, Vetrinjska ulica 30',
    price: 'Vstop prost',
    excerpt: 'Študenti, ki so semester preživeli v Aziji in Južni Ameriki, delijo izkušnje in praktične nasvete.',
    description:
      'Kako najti izmenjavo izven Erasmus programa, koliko stane in na kaj paziti pri prijavi? Večer zgodb, fotografij in konkretnih nasvetov.',
  },
  {
    id: 'stand-up',
    title: 'Stand-up večer v Pisarni',
    category: 'zabava',
    start: '2027-02-05T20:30',
    end: '2027-02-05T22:30',
    location: 'Pisarna, Vetrinjska ulica 30',
    price: '3 € / člani brezplačno',
    membersOnly: true,
    excerpt: 'Mladi komiki preizkušajo nov material. Smeh zagotovljen (skoraj).',
    description:
      'Večer stand-up komedije z mladimi slovenskimi komiki. Člani KMŠ imajo vstop brezplačen – izkaznico pokaži na vhodu.',
  },
  {
    id: 'sankanje',
    title: 'Zimski izlet na Pohorje',
    category: 'sport',
    start: '2027-02-13T09:00',
    end: '2027-02-13T16:00',
    location: 'Zbor pred Pisarno',
    price: '10 € za člane',
    membersOnly: true,
    signup: 'Prijava obvezna, število mest omejeno.',
    signupUrl: 'mailto:info@klub-kms.si?subject=Prijava%20%E2%80%93%20Zimski%20izlet%20na%20Pohorje',
    excerpt: 'Sankanje, pohod in topel čaj – dan na snegu z družbo KMŠ.',
    description:
      'Organiziran prevoz na Pohorje, sankanje in krajši pohod, na koncu pa topel obrok. Cena vključuje prevoz in kosilo.',
  },
];

// Pretekli vrhunci – za občutek, kaj vse KMŠ počne skozi leto.
export const highlights = [
  { title: 'Ftrgatev', when: 'jesen', text: 'Velik študentski koncert ob začetku študijskega leta – polna dvorana, dobra glasba, še boljša družba.' },
  { title: 'KMŠ Oder na Festivalu Lent', when: 'poletje', text: 'Mladi glasbeniki – tudi mednarodni Erasmus+ – na odru največjega mariborskega festivala.' },
  { title: 'Zbiranje šolskih potrebščin', when: 'avgust', text: 'Pred začetkom šolskega leta zbiramo potrebščine za otroke, ki jih najbolj potrebujejo.' },
];
