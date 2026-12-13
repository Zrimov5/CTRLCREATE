// Osnovni podatki o klubu. Vse kontaktne informacije so na enem mestu,
// zato jih je ob spremembi treba popraviti samo tukaj.

export const JOIN_URL = 'https://studentski-klubi.si/public-forms/jui1g3swbxz';

export const site = {
  name: 'Klub mariborskih študentov',
  short: 'KMŠ',
  tagline: 'Pridruži se pune ftrgani družini.',
  description:
    'Klub mariborskih študentov (KMŠ) je skupnost mladih iz Maribora in Pesnice, ki že več kot 25 let popestri študentski vsakdan – z dogodki, predavanji, koncerti, Pisarno in priložnostmi za osebnostno rast.',
  logo: 'https://www.klub-kms.si/wp-content/uploads/2025/09/KMS%CC%8C_logo-obris-6-768x509.png',
  address: { street: 'Vetrinjska ulica 30', city: '2000 Maribor' },
  email: 'info@klub-kms.si',
  activistEmail: 'mai.stiglic@klub-kms.si',
  phone: { display: '040 985 088', href: 'tel:+38640985088', person: 'Urban Kavkler, predsednik' },
  mapUrl: 'https://www.openstreetmap.org/?mlat=46.55957&mlon=15.64804#map=18/46.55957/15.64804',
  mapEmbed:
    'https://www.openstreetmap.org/export/embed.html?bbox=15.6435%2C46.5578%2C15.6526%2C46.5614&layer=mapnik&marker=46.55957%2C15.64804',
  socials: [
    { name: 'Instagram', handle: '@klubmariborskihstudentov', href: 'https://www.instagram.com/klubmariborskihstudentov/', icon: 'Instagram' },
    { name: 'YouTube', handle: 'KMŠ kanal', href: 'https://www.youtube.com/channel/UC2d1WdMgAftMEOMJWur_iBg', icon: 'Youtube' },
  ],
  partners: [
    { name: 'Zveza ŠKIS', href: 'https://www.skis-zveza.si/' },
    { name: 'ŠOS', href: 'https://www.studentska-org.si/' },
  ],
  // Če želiš newsletter povezati z Mailchimpom ipd., sem vpiši "action" URL obrazca.
  // Dokler je prazno, obrazec deluje v demo načinu (prijava se pokaže kot uspešna).
  newsletterAction: '',
  forms: {
    studentDoc: 'https://www.klub-kms.si/wp-content/uploads/2020/10/KMS%CC%8C-pristopna-izjava-2020-s%CC%8Ctudenti.docx',
    pupilDoc: 'https://www.klub-kms.si/wp-content/uploads/2020/10/KMS%CC%8C-pristopna-izjava-2020-dijaki.docx',
  },
};

/**
 * Uradne ure KMŠ. Dnevi: 0 = nedelja ... 6 = sobota. Ure v lokalnem času (Europe/Ljubljana).
 */
export const officeHours: { label: string; days: number[]; slots: string[][] }[] = [
  { label: 'Ponedeljek – četrtek', days: [1, 2, 3, 4], slots: [['07:00', '14:00']] },
  { label: 'Petek', days: [5], slots: [['06:00', '12:00']] },
  { label: 'Sobota, nedelja', days: [0, 6], slots: [] },
];

/** Odpiralni čas Pisarne (coworking & kavarna). */
export const pisarnaHours: { label: string; days: number[]; slots: string[][] }[] = [
  { label: 'Ponedeljek – četrtek', days: [1, 2, 3, 4], slots: [['08:00', '18:00']] },
  { label: 'Petek', days: [5], slots: [['08:00', '15:00'], ['19:00', '23:00']] },
  { label: 'Sobota, nedelja', days: [0, 6], slots: [] },
];

export const nav = [
  { href: '/o-nas/', label: 'O nas' },
  { href: '/clanstvo/', label: 'Članstvo' },
  { href: '/dogodki/', label: 'Dogodki' },
  { href: '/projekti/', label: 'Projekti' },
  { href: '/novice/', label: 'Novice' },
  { href: '/pisarna/', label: 'Pisarna' },
  { href: '/sodeluj/', label: 'Sodeluj' },
  { href: '/kontakt/', label: 'Kontakt' },
];

export const values = ['Povezanost', 'Druženje in zabava', 'Znanje in izkušnje', 'Solidarnost', 'Kreativnost'];

export const photos = {
  crowd: {
    src: 'https://www.klub-kms.si/wp-content/uploads/2018/07/%C5%A0tularWatermark-142-1030x607.jpg',
    alt: 'Polna dvorana študentov z dvignjenimi rokami na koncertu KMŠ',
  },
  pisarnaRoom: {
    src: 'https://www.klub-kms.si/wp-content/uploads/2019/01/PisarnaPromo-1-1030x687.jpg',
    alt: 'Notranjost Pisarne z mizami, odrom in študenti, ki delajo',
  },
  pisarnaBar: {
    src: 'https://www.klub-kms.si/wp-content/uploads/2019/01/PisarnaPromo-21-1030x687.jpg',
    alt: 'Šank v Pisarni, kjer barist pripravlja kavo študentu z računalnikom',
  },
};
