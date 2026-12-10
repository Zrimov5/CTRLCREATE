# KMŠ – prenovljena spletna stran (CTRL+CREATE)

Prototip prenove spletne strani [Kluba mariborskih študentov](https://www.klub-kms.si/) za natečaj **CTRL+CREATE**.
Opis ideje in seznam orodij za oddajo sta v [ODDAJA.md](ODDAJA.md).

## Strani

| Pot | Vsebina |
| --- | --- |
| `/` | Domača stran: kaj je KMŠ, ponudba, napovednik, projekti, Pisarna, novice, sodelovanje |
| `/o-nas/` | Poslanstvo, vrednote, zgodovina, organi društva (UO, NK, ČR), partnerji |
| `/clanstvo/` | Preverjanje pogojev, ugodnosti, postopek včlanitve, član ali aktivist, pogosta vprašanja |
| `/dogodki/` | Napovednik s filtri in iskanjem, podrobnosti dogodka, izvoz v koledar (.ics), vrhunci leta |
| `/projekti/` | Stalni projekti kluba |
| `/novice/` | Uradne objave in novice s filtrom |
| `/pisarna/` | Coworking in kavarna, tedenski ritem, odpiralni čas z oznako »Odprto zdaj« |
| `/sodeluj/` | Aktivisti, priložnosti, obrazec za predlaganje idej |
| `/kontakt/` | Kontakt, uradne ure, zemljevid, vprašanje za Študentsko svetovalnico |

Na vseh straneh so še prijava na newsletter, gumb za včlanitev in hitro iskanje (**Ctrl+K** ali **/**).

## Zagon na računalniku

Potrebuješ [Node.js](https://nodejs.org/) 20 ali novejši.

```powershell
npm install
```

```powershell
npm run dev
```

Stran se odpre na `http://localhost:4321/CTRLCREATE/`.

## Objava (GitHub Pages)

Repozitorij vsebuje GitHub Actions workflow (`.github/workflows/deploy.yml`), ki ob vsakem pushu na `main` zgradi in objavi stran.

1. Pushaj kodo na GitHub (`main`).
2. Na GitHubu odpri **Settings → Pages** in pod **Source** izberi **GitHub Actions**.
3. Po nekaj minutah je stran dostopna na `https://zrimov5.github.io/CTRLCREATE/`.

Če se repozitorij imenuje drugače, popravi privzeto vrednost `base` v `astro.config.mjs`.
Za Netlify ali Vercel nastavi okoljsko spremenljivko `BASE_PATH=/`.

## Urejanje vsebine

Vsa vsebina je v mapi `src/data/`, zato za spremembe ni treba spreminjati postavitve:

- `site.ts` – kontakt, uradne ure, odpiralni čas Pisarne, povezave, navigacija, newsletter
- `events.ts` – dogodki in vrhunci leta
- `content.ts` – projekti, novice, organi društva, ugodnosti, pogosta vprašanja

## Tehnologija

[Astro](https://astro.build/) (statična stran), HTML, CSS in TypeScript brez dodatnih ogrodij, ikone [Lucide](https://lucide.dev/), pisave Bricolage Grotesque in Inter (Fontsource).
Logotip in fotografije se nalagajo z obstoječe strani klub-kms.si.
