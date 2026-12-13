/** Doda base path (npr. /CTRLCREATE) notranjim povezavam. Zunanje pusti pri miru. */
export function url(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

export function isExternal(href: string): boolean {
  return /^https?:/.test(href);
}

/** Varno serializira JSON za vdelavo v <script type="application/json"> (prepreči </script> preboj). */
export function safeJson(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}

const dateFmt = new Intl.DateTimeFormat('sl-SI', { day: 'numeric', month: 'long', year: 'numeric' });
const timeFmt = new Intl.DateTimeFormat('sl-SI', { hour: '2-digit', minute: '2-digit' });
const dayFmt = new Intl.DateTimeFormat('sl-SI', { weekday: 'long' });
const monShortFmt = new Intl.DateTimeFormat('sl-SI', { month: 'short' });

export const fmt = {
  date: (iso: string) => dateFmt.format(new Date(iso)),
  time: (iso: string) => timeFmt.format(new Date(iso)),
  weekday: (iso: string) => dayFmt.format(new Date(iso)),
  day: (iso: string) => String(new Date(iso).getDate()),
  monthShort: (iso: string) => monShortFmt.format(new Date(iso)).replace('.', ''),
};
