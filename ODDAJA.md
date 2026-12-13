# CTRL+CREATE – oddaja

**Prototip:** https://zrimov5.github.io/CTRLCREATE/ *(povezava deluje, ko je repozitorij objavljen na GitHub Pages – glej README)*
Za ogled ni potrebna nobena prijava.

## Opis ideje

Obstoječa stran KMŠ ima dobro vsebino, a jo je težko najti: števci in napovednik dogodkov se ne naložijo, ugodnosti in sestava društva so prazni, povezava za včlanitev pa je skrita na podstrani. Želela sva stran, ki mlademu obiskovalcu v petih sekundah pove, kaj je KMŠ, kaj mu ponuja in kako se pridruži.

Nova podoba gradi na obstoječi identiteti – rdeči barvi, logotipu in srčku nad črko Š – ter na izrazu »pune ftrgana družina«. Debele obrobe, nalepke in sproščen ton nagovarjajo študente in dijake, jasna struktura pa ostaja pregledna tudi za uradne objave, kot so razpisi za volitve.

Včlanitev je dostopna z vsake strani: gumb v glavi, plavajoči gumb na telefonu in rdeči pasovi med vsebino. Na strani Članstvo lahko obiskovalec z dvema klikoma preveri, ali izpolnjuje pogoje (UE Maribor ali Pesnica, potrdilo o vpisu), in takoj odpre uradno prijavnico.

Stran ponuja še:
- **napovednik dogodkov** s filtri, iskanjem, podrobnostmi in gumbom »Dodaj v koledar« (.ics),
- **predstavitev kluba** z vrednotami, zgodovino in zavihki za Upravni odbor, Nadzorno komisijo in Častno razsodišče,
- **projekte, novice in Pisarno** z oznako »Odprto zdaj« v živo,
- **stran Sodeluj** za aktiviste, prostovoljce in obrazec za predlaganje idej,
- **kontakt** z zemljevidom, uradnimi urami in vprašanji za Študentsko svetovalnico,
- **prijavo na newsletter** v nogi vsake strani,
- **hitro iskanje Ctrl+K** – mali pomežik natečaju CTRL+CREATE.

Stran je prilagojena telefonom, dostopna (navigacija s tipkovnico, opisi slik, upoštevanje nastavitve za zmanjšano gibanje) in hitra, saj je statična.

## Uporabljena orodja

- **Claude Code (Anthropic)** – AI pomočnik za načrtovanje, pisanje kode, besedil in testiranje v brskalniku
- **Astro** – generator statičnih strani
- **HTML, CSS, TypeScript** – brez dodatnih ogrodij
- **Lucide** – ikone
- **Bricolage Grotesque in Inter** (Fontsource) – pisave
- **OpenStreetMap** – zemljevid
- **GitHub Pages** – brezplačno gostovanje prototipa
- Vsebina in fotografije: obstoječa stran [klub-kms.si](https://www.klub-kms.si/)

## Opombe za komisijo

- Dogodki ter nekatere novice in ugodnosti so **ilustrativni** in prikazujejo delovanje strani. Uradne objave (razpisi, skupščine) so povzete po obstoječi strani.
- Imena članov organov, ki niso javno objavljena, so označena kot »Ime Priimek« in jih je mogoče urediti na enem mestu (`src/data/content.ts`).
- Obrazci za ideje in kontakt odprejo e-poštni program s pripravljenim sporočilom, zato strežnik ni potreben. Newsletter je v demo načinu in ga je mogoče povezati z Mailchimpom ali drugim ponudnikom (`src/data/site.ts`).
- Več slik je lahko dodanih v primeru da se spletna stran določi za uporabo, saj je dostop do vsake slike preko obstoječe strani zamuden za delovanje spletne strani.
